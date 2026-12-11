import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Send } from 'lucide-react';
import RequestCard from '../../components/buyer/RequestCard';
import Loader from '../../components/common/Loader';
import useAuth from '../../hooks/useAuth';
import { useToast } from '../../context/ToastContext';
import * as requestService from '../../services/requestService';

export default function MyRequests() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [requests, setRequests] = useState(null);
  const [tab, setTab] = useState('all');

  const load = useCallback(() => requestService.getMine(user.id).then(setRequests), [user.id]);
  useEffect(() => { load(); }, [load]);

  const accept = async (requestId, quoteId) => {
    await requestService.acceptQuote(requestId, quoteId);
    toast('Quote accepted! The seller has been notified.', 'success');
    load();
  };

  if (!requests) return <Loader label="Loading your requests" />;

  const filtered = requests.filter((r) => (tab === 'all' ? true : r.status === tab));

  return (
    <div>
      <div className="page-head">
        <div>
          <h1>My requests</h1>
          <p>Compare seller quotes and accept the best offer.</p>
        </div>
        <Link className="btn btn-primary btn-sm" to="/buyer/request/new">
          <Send size={14} /> New Request
        </Link>
      </div>

      <div className="tabs">
        <button type="button" className={`tab ${tab === 'all' ? 'active' : ''}`} onClick={() => setTab('all')}>
          All ({requests.length})
        </button>
        <button type="button" className={`tab ${tab === 'open' ? 'active' : ''}`} onClick={() => setTab('open')}>
          Open ({requests.filter((r) => r.status === 'open').length})
        </button>
        <button type="button" className={`tab ${tab === 'accepted' ? 'active' : ''}`} onClick={() => setTab('accepted')}>
          Accepted ({requests.filter((r) => r.status === 'accepted').length})
        </button>
      </div>

      {filtered.length === 0 ? (
        <div className="empty">
          <p className="muted">No requests in this view yet.</p>
          <Link className="btn btn-primary" to="/buyer/request/new">Post a request</Link>
        </div>
      ) : (
        <div className="stack">
          {filtered.map((r) => <RequestCard key={r.id} request={r} role="buyer" onAccept={accept} />)}
        </div>
      )}
    </div>
  );
}
