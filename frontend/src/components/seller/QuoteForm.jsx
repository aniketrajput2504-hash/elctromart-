import { useState } from 'react';
import { Send } from 'lucide-react';

export default function QuoteForm({ onSubmit, saving, quantity = 1 }) {
  const [form, setForm] = useState({ price: '', deliveryDays: '2', message: '' });
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const unitPrice = Number(form.price) || 0;
  const total = unitPrice * quantity;

  const submit = (e) => {
    e.preventDefault();
    onSubmit({
      price: Number(form.price),
      deliveryDays: Number(form.deliveryDays),
      message: form.message,
    });
  };

  return (
    <form className="form card" onSubmit={submit}>
      <div className="two-col">
        <label className="field">
          Price per unit (₹)
          <input required type="number" min="0" step="0.01" value={form.price} onChange={set('price')} placeholder="e.g. 145" />
        </label>
        <label className="field">
          Estimated delivery (days)
          <input required type="number" min="1" value={form.deliveryDays} onChange={set('deliveryDays')} />
        </label>
      </div>

      {unitPrice > 0 && (
        <div className="banner banner-info text-sm">
          <span>
            Order subtotal for <strong>{quantity}</strong> unit(s):{' '}
            <strong>₹{total.toLocaleString()}</strong>
          </span>
        </div>
      )}

      <label className="field">
        Message to buyer
        <textarea
          rows="3"
          value={form.message}
          onChange={set('message')}
          placeholder="Brand, condition, warranty, datasheet link, or bulk discount…"
        />
      </label>

      <button className="btn btn-primary" disabled={saving}>
        <Send size={15} /> {saving ? 'Sending quote…' : 'Send quote to buyer'}
      </button>
    </form>
  );
}
