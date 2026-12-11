import { useState } from 'react';
import { Minus, Plus, Trash2 } from 'lucide-react';

export default function InventoryTable({ products, onStockChange, onDelete }) {
  const [drafts, setDrafts] = useState({});

  if (products.length === 0) {
    return (
      <div className="empty">
        <p>No components match this view yet.</p>
      </div>
    );
  }

  const getValue = (p) => (drafts[p.id] !== undefined ? drafts[p.id] : p.stock);

  const commitStock = (p, next) => {
    const clamped = Math.max(0, Number(next) || 0);
    setDrafts((prev) => ({ ...prev, [p.id]: clamped }));
    if (clamped !== p.stock) onStockChange(p.id, clamped);
  };

  return (
    <div className="table-wrap">
      <table className="table">
        <thead>
          <tr>
            <th>Component</th>
            <th>Category</th>
            <th>Price</th>
            <th>Status</th>
            <th>Stock</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {products.map((p) => {
            const val = getValue(p);
            const statusClass = p.stock === 0 ? 'warn' : p.stock <= 5 ? 'amber' : 'ok';
            const statusText = p.stock === 0 ? 'Out of stock' : p.stock <= 5 ? 'Low stock' : 'In stock';

            return (
              <tr key={p.id}>
                <td>
                  <strong>{p.name}</strong>
                  {p.specs && <div className="text-xs muted mono">{p.specs}</div>}
                </td>
                <td><span className="badge blue">{p.category}</span></td>
                <td><strong>₹{p.price}</strong></td>
                <td><span className={`badge ${statusClass}`}>{statusText}</span></td>
                <td>
                  <div className="stock-control">
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      aria-label={`Decrease stock for ${p.name}`}
                      onClick={() => commitStock(p, val - 1)}
                    >
                      <Minus size={13} />
                    </button>
                    <input
                      className="stock-input"
                      type="number"
                      min="0"
                      value={val}
                      aria-label={`Stock for ${p.name}`}
                      onChange={(e) => setDrafts((prev) => ({ ...prev, [p.id]: e.target.value }))}
                      onBlur={() => commitStock(p, val)}
                    />
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      aria-label={`Increase stock for ${p.name}`}
                      onClick={() => commitStock(p, val + 1)}
                    >
                      <Plus size={13} />
                    </button>
                  </div>
                </td>
                <td>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm danger"
                    onClick={() => onDelete(p.id)}
                    aria-label={`Delete ${p.name}`}
                  >
                    <Trash2 size={14} /> Delete
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
