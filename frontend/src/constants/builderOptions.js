export const PROJECT_CATEGORIES = [
  {
    id: 'Website Development',
    title: 'Website Development',
    description: 'High-converting corporate sites, landing pages, and brand portals.',
    icon: 'Globe',
    suggestedFeatures: [
      'Responsive Multi-Device Layout',
      'CMS Content Management',
      'Technical SEO & Analytics',
      'Lead Capture Forms',
    ],
  },
  {
    id: 'Web Application',
    title: 'Web Application',
    description: 'Interactive portals, internal dashboards, and workflow web apps.',
    icon: 'LayoutDashboard',
    suggestedFeatures: [
      'Role-Based Access Control',
      'Interactive Analytics Dashboard',
      'REST API Integrations',
      'Real-Time Notifications',
    ],
  },
  {
    id: 'Mobile Application',
    title: 'Mobile Application',
    description: 'Cross-platform iOS and Android apps built for speed and retention.',
    icon: 'Smartphone',
    suggestedFeatures: [
      'Push Notifications',
      'Offline Data Sync',
      'Biometric / OTP Login',
      'In-App Payments',
    ],
  },
  {
    id: 'AI Automation',
    title: 'AI Automation',
    description: 'Autonomous AI agents, LLM workflows, and intelligent process ops.',
    icon: 'Bot',
    suggestedFeatures: [
      'LLM Agent Workflow',
      'Document / Knowledge RAG',
      'Automated Email & CRM Sync',
      'Human-in-the-Loop Approval',
    ],
  },
  {
    id: 'SaaS Product',
    title: 'SaaS Product',
    description: 'Multi-tenant cloud platforms with subscriptions and billing.',
    icon: 'Layers',
    suggestedFeatures: [
      'Multi-Tenant Architecture',
      'Subscription & Billing',
      'Team Invites & Permissions',
      'Usage Metrics & Audit Logs',
    ],
  },
  {
    id: 'E-commerce Platform',
    title: 'E-commerce Platform',
    description: 'Custom storefronts, inventory pipelines, and checkout systems.',
    icon: 'ShoppingBag',
    suggestedFeatures: [
      'Product Catalog & Filters',
      'Razorpay / Stripe Checkout',
      'Order & Inventory Tracking',
      'Customer Wishlist & Reviews',
    ],
  },
  {
    id: 'Custom Software',
    title: 'Custom Software',
    description: 'Tailored ERP, CRM, or domain-specific enterprise infrastructure.',
    icon: 'Cpu',
    suggestedFeatures: [
      'Legacy Data Migration',
      'Automated Reporting Exports',
      'Custom Workflow Engine',
      'SSO & Security Hardening',
    ],
  },
  {
    id: 'Other',
    title: 'Other',
    description: 'Unique digital architecture, R&D prototypes, or hybrid builds.',
    icon: 'Sparkles',
    suggestedFeatures: [
      'Technical Discovery Audit',
      'Proof of Concept Prototype',
      'Third-Party API Bridge',
      'Cloud Deployment Pipeline',
    ],
  },
];

export const TECHNOLOGY_GROUPS = {
  frontend: {
    label: 'Frontend',
    key: 'frontendTechnologies',
    options: ['React', 'Next.js', 'HTML/CSS/JavaScript'],
  },
  backend: {
    label: 'Backend',
    key: 'backendTechnologies',
    options: ['Node.js', 'Python', 'FastAPI', 'Django'],
  },
  database: {
    label: 'Database',
    key: 'databasePreferences',
    options: ['MongoDB', 'PostgreSQL', 'MySQL'],
  },
};

export const BUDGET_OPTIONS = [
  { value: 'Below ₹25,000', hint: 'Starter / MVP scope' },
  { value: '₹25,000–₹50,000', hint: 'Focused business build' },
  { value: '₹50,000–₹1,00,000', hint: 'Full-featured product' },
  { value: 'Above ₹1,00,000', hint: 'Enterprise / scalable SaaS' },
  { value: 'Not decided', hint: 'Need Cynbit estimation' },
];

export const TIMELINE_OPTIONS = [
  { value: '1–2 weeks', hint: 'Rapid sprint delivery' },
  { value: '1 month', hint: 'Standard launch cadence' },
  { value: '2–3 months', hint: 'Comprehensive architecture' },
  { value: 'Flexible', hint: 'Milestone-driven pace' },
];

export const BUILDER_STEPS = [
  { number: 1, title: 'Category', shortTitle: 'Category' },
  { number: 2, title: 'Requirements', shortTitle: 'Requirements' },
  { number: 3, title: 'Tech Stack', shortTitle: 'Tech Stack' },
  { number: 4, title: 'Budget & Timeline', shortTitle: 'Scope' },
  { number: 5, title: 'Contact Details', shortTitle: 'Contact' },
  { number: 6, title: 'Summary', shortTitle: 'Review' },
];

export const ENQUIRY_STATUSES = ['New', 'Under Review', 'Completed'];

export const STATUS_BADGE_STYLES = {
  New: 'bg-secondary-fixed text-secondary border-secondary/20',
  'Under Review': 'bg-tertiary-fixed text-tertiary border-tertiary/20',
  Completed: 'bg-primary-fixed text-on-primary-fixed border-primary/20',
};
