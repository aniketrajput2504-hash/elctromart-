import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, LogIn, ShoppingBag, Store } from 'lucide-react';
import useAuth from '../../hooks/useAuth';
import { useToast } from '../../context/ToastContext';

export default function Login() {
  const { login } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const performLogin = async (email, password) => {
    setError('');
    setBusy(true);
    try {
      const user = await login(email, password);
      toast(`Welcome back, ${user.name}!`, 'success');
      navigate(`/${user.role}`);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    } finally {
      setBusy(false);
    }
  };

  const submit = (e) => {
    e.preventDefault();
    performLogin(form.email, form.password);
  };

  return (
    <div className="container narrow">
      <div className="page-head" style={{ marginBottom: '1rem' }}>
        <div>
          <h1>Welcome back</h1>
          <p>Sign in to manage requests, quotes, or seller inventory.</p>
        </div>
      </div>

      <form className="form card" onSubmit={submit}>
        {error && <div className="banner banner-err" role="alert">{error}</div>}

        <label className="field">
          Email address
          <input
            type="email"
            required
            placeholder="you@example.com"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
        </label>

        <label className="field">
          Password
          <div className="input-group">
            <input
              type={showPw ? 'text' : 'password'}
              required
              placeholder="Enter your password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
            <button
              type="button"
              className="input-action"
              onClick={() => setShowPw((v) => !v)}
              aria-label={showPw ? 'Hide password' : 'Show password'}
            >
              {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </label>

        <button className="btn btn-primary" disabled={busy}>
          <LogIn size={16} /> {busy ? 'Logging in…' : 'Log in'}
        </button>

        <div style={{ borderTop: '1px solid var(--border)', paddingTop: '0.9rem' }}>
          <div className="text-xs muted mb-2" style={{ fontWeight: 600 }}>
            QUICK DEMO ACCESS (NO SIGNUP NEEDED)
          </div>
          <div className="two-col">
            <button
              type="button"
              className="btn btn-soft btn-sm"
              disabled={busy}
              onClick={() => performLogin('buyer@demo.com', 'demo123')}
            >
              <ShoppingBag size={14} /> Demo Buyer
            </button>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              disabled={busy}
              onClick={() => performLogin('seller@demo.com', 'demo123')}
            >
              <Store size={14} /> Demo Seller
            </button>
          </div>
        </div>

        <p className="text-sm muted">
          New to ElectroMart? <Link to="/register">Create a free account</Link>
        </p>
      </form>
    </div>
  );
}
