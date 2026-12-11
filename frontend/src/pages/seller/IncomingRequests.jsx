import { useEffect, useState } from 'react';
import RequestCard from '../../components/buyer/RequestCard';
import Loader from '../../components/common/Loader';
import useAuth from '../../hooks/useAuth';
import * as requestService from '../../services/requestService';

export default function IncomingRequests() {
  const { user } = useAuth();
  const [requests, setRequests] = useState(null);
  const [tab, setTab] = useState('all');

  useEffect(() => {
    requestService.getIncoming().then(setRequests);
  }, []);

  if (!requests) return <Loader label="Loading buyer requests" />;

  const needsQuote = (r) => r.status === 'open' && !r.quotes.some((q) => q.sellerId === user.id);
  const quotedByMe = (r) => r.quotes.some((q) => q.sellerId === user.id);

  const filtered = requests.filter((r) => {
    if (tab === 'needs-quote') return needsQuote(r);
    if (tab === 'quoted') return quotedByMe(r);
    return true;
  });

  return (
    <div>
      <div className="page-head">
        <div>
          <h1>Incoming buyer requests</h1>
          <p>Respond to unmet component demand with pricing and delivery estimates.</p>
        </div>
      </div>

      <div className="tabs">
        <button type="button" className={`tab ${tab === 'all' ? 'active' : ''}`} onClick={() => setTab('all')}>
          All ({requests.length})
        </button>
        <button type="button" className={`tab ${tab === 'needs-quote' ? 'active' : ''}`} onClick={() => setTab('needs-quote')}>
          Needs Quote ({requests.filter(needsQuote).length})
        </button>
        <button type="button" className={`tab ${tab === 'quoted' ? 'active' : ''}`} onClick={() => setTab('quoted')}>
          Quoted by Me ({requests.filter(quotedByMe).length})
        </button>
      </div>

      {filtered.length === 0 ? (
        <div className="empty">
          <p className="muted">No requests match this filter yet.</p>
        </div>
      ) : (
        <div className="stack">
          {filtered.map((r) => (
            <RequestCard key={r.id} request={r} role="seller" currentUserId={user.id} />
          ))}
        </div>
      )}
    </div>
  );
}
