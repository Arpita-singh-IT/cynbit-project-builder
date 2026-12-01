const assert = require('node:assert/strict');
const http = require('node:http');
const path = require('node:path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });

process.env.NODE_ENV = 'test';
process.env.USE_EMBEDDED_MONGO = 'true';

const createApp = require('../src/app');
const { connectDB, disconnectDB } = require('../src/config/db');
const Enquiry = require('../src/models/Enquiry');

function requestJson(baseUrl, method, route, body = null, token = '') {
  return new Promise((resolve, reject) => {
    const url = new URL(route, baseUrl);
    const data = body ? JSON.stringify(body) : null;
    const headers = {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(data ? { 'Content-Length': Buffer.byteLength(data) } : {}),
    };

    const req = http.request(
      url,
      { method, headers },
      (res) => {
        let raw = '';
        res.on('data', (chunk) => {
          raw += chunk;
        });
        res.on('end', () => {
          let parsed = null;
          try {
            parsed = raw ? JSON.parse(raw) : null;
          } catch {
            parsed = raw;
          }
          resolve({ status: res.statusCode, body: parsed });
        });
      }
    );

    req.on('error', reject);
    if (data) req.write(data);
    req.end();
  });
}

async function runTests() {
  const app = createApp();
  const server = await new Promise((resolve) => {
    const s = app.listen(0, () => resolve(s));
  });

  const { port } = server.address();
  const baseUrl = `http://127.0.0.1:${port}`;

  try {
    // 1. Database disconnected check (simulates DB outage)
    const healthDown = await requestJson(baseUrl, 'GET', '/api/health');
    assert.equal(healthDown.status, 503);
    assert.equal(healthDown.body.database, 'disconnected');

    const postDown = await requestJson(baseUrl, 'POST', '/api/enquiries', {});
    assert.equal(postDown.status, 503);
    console.log('✓ Database connection failure returns 503 gracefully');

    // 2. Connect database
    const dbResult = await connectDB();
    assert.equal(dbResult.connected, true, 'Database should connect');

    const healthUp = await requestJson(baseUrl, 'GET', '/api/health');
    assert.equal(healthUp.status, 200);
    assert.equal(healthUp.body.database, 'connected');
    console.log('✓ Health check reports connected after DB startup');

    // 3. Empty form submission & invalid fields
    const emptyRes = await requestJson(baseUrl, 'POST', '/api/enquiries', {});
    assert.equal(emptyRes.status, 400);
    assert.equal(emptyRes.body.success, false);
    assert.ok(emptyRes.body.errors.projectName);
    assert.ok(emptyRes.body.errors.email);
    console.log('✓ Empty submission rejected with 400 and field errors');

    const invalidEmailRes = await requestJson(baseUrl, 'POST', '/api/enquiries', {
      projectCategory: 'SaaS Product',
      projectName: 'Test SaaS',
      projectDescription: 'A complete multi-tenant SaaS workflow tool.',
      problemStatement: 'Manual spreadsheets cause errors across teams.',
      requiredFeatures: ['Multi-tenant auth'],
      recommendTechnologies: true,
      budget: '₹50,000–₹1,00,000',
      timeline: '1 month',
      clientName: 'Test User',
      email: 'not-an-email',
      phone: '+91 9876543210',
    });
    assert.equal(invalidEmailRes.status, 400);
    assert.ok(invalidEmailRes.body.errors.email);
    console.log('✓ Invalid email rejected with 400');

    // 4. Valid submission
    const validPayload = {
      projectCategory: 'AI Automation',
      projectName: 'Cynbit Automated Triage Agent',
      projectDescription:
        'An AI-assisted project scoping and support triage platform for B2B clients.',
      problemStatement:
        'Unstructured client enquiries slow down technical estimation.',
      requiredFeatures: ['Multi-step builder', 'Admin analytics', 'Email alerts'],
      frontendTechnologies: ['React', 'Next.js'],
      backendTechnologies: ['Node.js', 'FastAPI'],
      databasePreferences: ['MongoDB'],
      recommendTechnologies: false,
      budget: '₹50,000–₹1,00,000',
      timeline: '1 month',
      clientName: 'Aarav Mehta',
      email: 'aarav.test@example.com',
      phone: '+91 98765 43210',
      companyName: 'Mehta Systems',
    };

    const createRes = await requestJson(
      baseUrl,
      'POST',
      '/api/enquiries',
      validPayload
    );
    assert.equal(createRes.status, 201);
    assert.equal(createRes.body.success, true);
    assert.equal(createRes.body.data.status, 'New');
    assert.ok(createRes.body.data._id);
    const createdId = createRes.body.data._id;
    console.log('✓ Valid enquiry created with status "New"');

    // 5. Protected admin endpoints reject unauthenticated requests
    const unauthList = await requestJson(baseUrl, 'GET', '/api/enquiries');
    assert.equal(unauthList.status, 401);
    console.log('✓ Protected admin route rejects unauthenticated access (401)');

    // 6. Admin login (wrong & right credentials)
    const badLogin = await requestJson(baseUrl, 'POST', '/api/admin/login', {
      email: process.env.ADMIN_EMAIL,
      password: 'wrong-password',
    });
    assert.equal(badLogin.status, 401);

    const loginRes = await requestJson(baseUrl, 'POST', '/api/admin/login', {
      email: process.env.ADMIN_EMAIL,
      password: process.env.ADMIN_PASSWORD,
    });
    assert.equal(loginRes.status, 200);
    const token = loginRes.body.data.token;
    assert.ok(token);
    console.log('✓ Admin login issues JWT token');

    // 7. Retrieve enquiries & single enquiry
    const listRes = await requestJson(
      baseUrl,
      'GET',
      '/api/enquiries?search=Aarav',
      null,
      token
    );
    assert.equal(listRes.status, 200);
    assert.ok(listRes.body.data.some((item) => item._id === createdId));

    const singleRes = await requestJson(
      baseUrl,
      'GET',
      `/api/enquiries/${createdId}`,
      null,
      token
    );
    assert.equal(singleRes.status, 200);
    assert.equal(singleRes.body.data.projectName, validPayload.projectName);
    console.log('✓ Admin can list, search, and view enquiry details');

    // 8. Update status
    const badStatusRes = await requestJson(
      baseUrl,
      'PATCH',
      `/api/enquiries/${createdId}/status`,
      { status: 'InvalidStatus' },
      token
    );
    assert.equal(badStatusRes.status, 400);

    const patchRes = await requestJson(
      baseUrl,
      'PATCH',
      `/api/enquiries/${createdId}/status`,
      { status: 'Under Review' },
      token
    );
    assert.equal(patchRes.status, 200);
    assert.equal(patchRes.body.data.status, 'Under Review');
    console.log('✓ Admin status update persisted ("Under Review")');

    // 9. Delete enquiry
    const deleteRes = await requestJson(
      baseUrl,
      'DELETE',
      `/api/enquiries/${createdId}`,
      null,
      token
    );
    assert.equal(deleteRes.status, 200);

    const afterDeleteRes = await requestJson(
      baseUrl,
      'GET',
      `/api/enquiries/${createdId}`,
      null,
      token
    );
    assert.equal(afterDeleteRes.status, 404);
    console.log('✓ Admin delete removes record from MongoDB');

    // Ensure test record is cleaned up
    await Enquiry.deleteMany({ email: 'aarav.test@example.com' });
    console.log('\nALL BACKEND INTEGRATION TESTS PASSED!');
  } finally {
    await disconnectDB();
    await new Promise((resolve) => server.close(resolve));
  }
}

runTests().catch((err) => {
  console.error('Test failed:', err);
  process.exit(1);
});
