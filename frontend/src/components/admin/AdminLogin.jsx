import { useState } from 'react';
import { ShieldCheck, Loader2, Lock, AlertCircle } from 'lucide-react';
import { adminAuthApi, setAdminToken } from '../../services/api';

export default function AdminLogin({ onSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    if (!email.trim() || !password) {
      setError('Please enter both admin email and password.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await adminAuthApi.login({
        email: email.trim(),
        password,
      });
      setAdminToken(response.data.token);
      onSuccess(response.data.admin);
    } catch (err) {
      setError(err.message || 'Authentication failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto py-12 px-4">
      <div className="cynbit-card p-8 sm:p-10 space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary mx-auto flex items-center justify-center">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <span className="inline-block text-[10px] font-extrabold uppercase tracking-[0.2em] text-primary">
            Protected Operations Portal
          </span>
          <h1 className="text-2xl font-extrabold text-on-surface">
            Cynbit Admin Sign In
          </h1>
          <p className="text-xs text-on-surface-variant">
            Sign in with your configured administrator credentials to triage
            project enquiries.
          </p>
        </div>

        {error && (
          <div
            role="alert"
            className="flex items-start gap-2.5 bg-error/10 border border-error/25 text-error rounded-2xl p-3.5 text-xs font-semibold"
          >
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="adminEmail" className="cynbit-label">
              Admin Email
            </label>
            <input
              id="adminEmail"
              type="email"
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@cynbit.in"
              className="cynbit-input"
            />
          </div>

          <div>
            <label htmlFor="adminPassword" className="cynbit-label">
              Password
            </label>
            <input
              id="adminPassword"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter admin password"
              className="cynbit-input"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover disabled:opacity-60 text-white text-xs font-extrabold uppercase tracking-[0.18em] py-4 rounded-full shadow-md transition-all"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Verifying...
              </>
            ) : (
              <>
                <Lock className="w-4 h-4" />
                Sign In to Dashboard
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
