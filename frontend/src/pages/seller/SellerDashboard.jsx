import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, Inbox, Package, PlusCircle } from 'lucide-react';
import Loader from '../../components/common/Loader';
import useAuth from '../../hooks/useAuth';
import * as productService from '../../services/productService';
import * as requestService from '../../services/requestService';

export default function SellerDashboard() {
  const { user } = useAuth();
  const [data, setData] = useState(null);

  useEffect(() => {
    Promise.all([productService.getBySeller(user.id), requestService.getIncoming()]).then(
      ([products, requests]) => setData({ products, requests })
    );
  }, [user.id]);

  if (!data) return <Loader label="Loading seller workspace" />;

  const waiting = data.requests.filter(
    (r) => r.status === 'open' && !r.quotes.some((q) => q.sellerId === user.id)
  );
  const lowStock = data.products.filter((p) => p.stock <= 5);

  return (
    <div>
      <div className="page-head">
        <div>
          <h1>Welcome, {user.name}</h1>
          <p>Manage component inventory, monitor low stock, and reply to incoming buyer requests.</p>
        </div>
        <div className="row-gap">
          <Link className="btn btn-primary" to="/seller/requests">
            <Inbox size={16} /> Answer Requests
          </Link>
          <Link className="btn btn-ghost" to="/seller/add">
            <PlusCircle size={16} /> Add Component
          </Link>
        </div>
      </div>

      <div className="stats">
        <div className="stat">
          <div className="stat-icon"><Package size={21} /></div>
          <div>
            <strong>{data.products.length}</strong>
            <span>Components listed</span>
          </div>
        </div>
        <div className="stat">
          <div className="stat-icon" style={{ background: 'var(--amber-soft)', color: '#d97706' }}>
            <Inbox size={21} />
          </div>
          <div>
            <strong>{waiting.length}</strong>
            <span>Requests awaiting your quote</span>
          </div>
        </div>
        <div className="stat">
          <div className="stat-icon" style={{ background: 'var(--red-soft)', color: 'var(--red)' }}>
            <AlertTriangle size={21} />
          </div>
          <div>
            <strong>{lowStock.length}</strong>
            <span>Low or out of stock</span>
          </div>
        </div>
      </div>

      {lowStock.length > 0 && (
        <div className="banner banner-warn mb-2">
          <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
          <div>
            <strong>Low stock alert:</strong>{' '}
            {lowStock.map((p) => `${p.name} (${p.stock} left)`).join(', ')}.{' '}
            <Link to="/seller/inventory"><strong>Update inventory</strong></Link>
          </div>
        </div>
      )}

      {waiting.length > 0 && (
        <div className="card mt-2">
          <div className="row-between mb-2">
            <h2>Buyer Requests Needing Your Quote</h2>
            <Link to="/seller/requests" className="btn btn-ghost btn-sm">View all</Link>
          </div>
          <div className="stack-sm">
            {waiting.slice(0, 3).map((r) => (
              <div key={r.id} className="quote" style={{ marginBottom: 0 }}>
                <div>
                  <strong>{r.title}</strong>
                  <div className="text-xs muted">
                    Qty {r.quantity} · From {r.buyerName} · {new Date(r.createdAt).toLocaleDateString()}
                  </div>
                </div>
                <Link className="btn btn-primary btn-sm" to={`/seller/quote/${r.id}`}>
                  Send quote
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
