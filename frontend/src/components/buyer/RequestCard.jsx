import { Link } from 'react-router-dom';
import { CheckCircle2, Clock, PackageCheck, Send } from 'lucide-react';

// role="buyer": shows quotes with an Accept button. role="seller": shows a Send quote link.
export default function RequestCard({ request, role, onAccept, currentUserId }) {
  const myQuote = request.quotes.find((q) => q.sellerId === currentUserId);
  const open = request.status === 'open';
  const lowestPrice = request.quotes.length
    ? Math.min(...request.quotes.map((q) => q.price))
    : null;

  return (
    <article className="card request-card">
      <div className="row-between">
        <div>
          <h3>{request.title}</h3>
          <p className="text-sm muted">
            Qty <strong>{request.quantity}</strong>
            {role === 'seller' ? ` · Requested by ${request.buyerName}` : ''} ·{' '}
            {new Date(request.createdAt).toLocaleDateString()}
          </p>
        </div>
        <span className={`badge ${open ? 'amber' : 'ok'}`}>
          {open ? <><Clock size={12} /> Open</> : <><PackageCheck size={12} /> Accepted</>}
        </span>
      </div>

      {request.description && <p className="text-sm">{request.description}</p>}
      {request.image && <img className="request-img" src={request.image} alt="Requested part" />}

      {role === 'buyer' && (
        <div className="mt-2">
          <h4>Seller Quotes ({request.quotes.length})</h4>
          {request.quotes.length === 0 ? (
            <div className="banner banner-info text-sm">
              Sellers have been notified. Quotes with price and delivery time will appear here.
            </div>
          ) : (
            <div className="stack-sm">
              {request.quotes.map((q) => {
                const isChosen = request.acceptedQuoteId === q.id;
                const isBest = request.quotes.length > 1 && q.price === lowestPrice;
                return (
                  <div key={q.id} className={`quote ${isChosen ? 'chosen' : ''}`}>
                    <div>
                      <div className="row-gap">
                        <strong style={{ fontSize: '1.05rem' }}>₹{q.price} / unit</strong>
                        <span className="text-xs muted">
                          (Total: ₹{(q.price * request.quantity).toLocaleString()})
                        </span>
                        <span className="badge">{q.deliveryDays} day delivery</span>
                        {isBest && <span className="badge ok">Lowest Price</span>}
                      </div>
                      <div className="text-sm muted mt-1">
                        <strong>{q.sellerName}</strong>
                        {q.message ? ` — ${q.message}` : ''}
                      </div>
                    </div>

                    {open && (
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() => onAccept(request.id, q.id)}
                      >
                        <CheckCircle2 size={15} /> Accept quote
                      </button>
                    )}
                    {isChosen && <span className="badge ok"><CheckCircle2 size={13} /> Accepted</span>}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {role === 'seller' && (
        <div className="row-between mt-2" style={{ paddingTop: '0.75rem', borderTop: '1px solid var(--border)' }}>
          <span className="text-sm muted">{request.quotes.length} quote(s) submitted</span>
          {myQuote ? (
            <span className="badge ok">You quoted ₹{myQuote.price}/unit ({myQuote.deliveryDays}d)</span>
          ) : open ? (
            <Link className="btn btn-primary btn-sm" to={`/seller/quote/${request.id}`}>
              <Send size={14} /> Send quote
            </Link>
          ) : (
            <span className="badge">Closed</span>
          )}
        </div>
      )}
    </article>
  );
}
