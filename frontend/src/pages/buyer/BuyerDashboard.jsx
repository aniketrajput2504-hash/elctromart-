import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ClipboardList, MessageSquareQuote, ScanSearch, Send } from 'lucide-react';
import useAuth from '../../hooks/useAuth';
import * as requestService from '../../services/requestService';
import * as productService from '../../services/productService';
import Loader from '../../components/common/Loader';
import ProductCard from '../../components/buyer/ProductCard';

export default function BuyerDashboard() {
  const { user } = useAuth();
  const [requests, setRequests] = useState(null);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    Promise.all([requestService.getMine(user.id), productService.getAll()]).then(([reqs, prods]) => {
      setRequests(reqs);
      setProducts(prods.slice(0, 4));
    });
  }, [user.id]);

  if (!requests) return <Loader label="Loading dashboard" />;

  const open = requests.filter((r) => r.status === 'open').length;
  const quotes = requests.reduce((sum, r) => sum + r.quotes.length, 0);
  const accepted = requests.length - open;

  return (
    <div>
      <div className="page-head">
        <div>
          <h1>Welcome, {user.name}</h1>
          <p>Search verified component inventory, scan unknown parts with AI, or track seller quotes.</p>
        </div>
        <div className="row-gap">
          <Link className="btn btn-ai" to="/buyer/search">
            <ScanSearch size={16} /> Find &amp; AI Scan
          </Link>
          <Link className="btn btn-primary" to="/buyer/request/new">
            <Send size={16} /> Post Request
          </Link>
        </div>
      </div>

      <div className="stats">
        <div className="stat">
          <div className="stat-icon"><ClipboardList size={21} /></div>
          <div>
            <strong>{open}</strong>
            <span>Open requests</span>
          </div>
        </div>
        <div className="stat">
          <div className="stat-icon" style={{ background: 'var(--amber-soft)', color: '#d97706' }}>
            <MessageSquareQuote size={21} />
          </div>
          <div>
            <strong>{quotes}</strong>
            <span>Quotes received</span>
          </div>
        </div>
        <div className="stat">
          <div className="stat-icon" style={{ background: 'var(--green-soft)', color: 'var(--green)' }}>
            <CheckCircle2 size={21} />
          </div>
          <div>
            <strong>{accepted}</strong>
            <span>Accepted orders</span>
          </div>
        </div>
      </div>

      {requests.length > 0 && (
        <div className="card mb-2">
          <div className="row-between mb-2">
            <h2>Recent Requests</h2>
            <Link to="/buyer/requests" className="btn btn-ghost btn-sm">View all</Link>
          </div>
          <div className="stack-sm">
            {requests.slice(0, 3).map((r) => (
              <div key={r.id} className="quote" style={{ marginBottom: 0 }}>
                <div>
                  <strong>{r.title}</strong>
                  <div className="text-xs muted">
                    Qty {r.quantity} · {r.quotes.length} quote(s) · {new Date(r.createdAt).toLocaleDateString()}
                  </div>
                </div>
                <span className={`badge ${r.status === 'open' ? 'amber' : 'ok'}`}>
                  {r.status === 'open' ? 'Open' : 'Accepted'}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="mt-3">
        <div className="row-between">
          <h2>Popular Components in Stock</h2>
          <Link to="/buyer/results" className="btn btn-ghost btn-sm">Browse all</Link>
        </div>
        <div className="grid">
          {products.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </div>
    </div>
  );
}
