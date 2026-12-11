import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Store, UserPlus } from 'lucide-react';
import useAuth from '../../hooks/useAuth';
import { useToast } from '../../context/ToastContext';

export default function Register() {
  const { register } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'buyer' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      const user = await register(form);
      toast(`Account created! Welcome to ElectroMart, ${user.name}.`, 'success');
      navigate(`/${user.role}`);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="container narrow">
      <div className="page-head" style={{ marginBottom: '1rem' }}>
        <div>
          <h1>Create your account</h1>
          <p>Join ElectroMart as a component buyer or verified shop seller.</p>
        </div>
      </div>

      <form className="form card" onSubmit={submit}>
        {error && <div className="banner banner-err" role="alert">{error}</div>}

        <div className="field">
          <span>I want to</span>
          <div className="role-grid">
            <label className={`role-card ${form.role === 'buyer' ? 'selected' : ''}`}>
              <input type="radio" name="role" value="buyer" checked={form.role === 'buyer'} onChange={set('role')} />
              <strong><ShoppingBag size={15} /> Buy components</strong>
              <span>Identify parts, browse stock &amp; request seller quotes</span>
            </label>
            <label className={`role-card ${form.role === 'seller' ? 'selected' : ''}`}>
              <input type="radio" name="role" value="seller" checked={form.role === 'seller'} onChange={set('role')} />
              <strong><Store size={15} /> Sell components</strong>
              <span>Manage inventory &amp; send quotes to buyers</span>
            </label>
          </div>
        </div>

        <label className="field">
          {form.role === 'seller' ? 'Shop or Seller Name' : 'Full Name'}
          <input
            required
            placeholder={form.role === 'seller' ? 'e.g. Pune Robotics & Parts' : 'e.g. Aniket Patil'}
            value={form.name}
            onChange={set('name')}
          />
        </label>

        <label className="field">
          Email address
          <input type="email" required placeholder="you@example.com" value={form.email} onChange={set('email')} />
        </label>

        <label className="field">
          Password <span className="field-hint">(minimum 6 characters)</span>
          <input type="password" required minLength="6" placeholder="Create a password" value={form.password} onChange={set('password')} />
        </label>

        <button className="btn btn-primary" disabled={busy}>
          <UserPlus size={16} /> {busy ? 'Creating account…' : 'Create account'}
        </button>

        <p className="text-sm muted">
          Already have an account? <Link to="/login">Log in here</Link>
        </p>
      </form>
    </div>
  );
}
