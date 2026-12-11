import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import QuoteForm from '../../components/seller/QuoteForm';
import Loader from '../../components/common/Loader';
import useAuth from '../../hooks/useAuth';
import { useToast } from '../../context/ToastContext';
import * as requestService from '../../services/requestService';

export default function SendQuote() {
  const { id } = useParams();
  const { user } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [request, setRequest] = useState(undefined);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    requestService.getById(id).then(setRequest);
  }, [id]);

  const handleSubmit = async (quote) => {
    setSaving(true);
    try {
      await requestService.sendQuote(id, quote, user);
      toast(`Quote sent to ${request.buyerName}!`, 'success');
      navigate('/seller/requests');
    } finally {
      setSaving(false);
    }
  };

  if (request === undefined) return <Loader label="Loading request details" />;
  if (request === null) {
    return (
      <div className="empty">
        <p>This request no longer exists.</p>
        <Link to="/seller/requests" className="btn btn-primary">Back to requests</Link>
      </div>
    );
  }

  return (
    <div>
      <Link to="/seller/requests" className="btn btn-ghost btn-sm mb-2">
        <ArrowLeft size={15} /> Back to requests
      </Link>

      <div className="page-head">
        <div>
          <h1>Send a quote</h1>
          <p>Submit unit pricing and delivery time for this buyer request.</p>
        </div>
      </div>

      <div className="card mb-2" style={{ maxWidth: '620px' }}>
        <div className="row-between">
          <h3>{request.title}</h3>
          <span className="badge blue">Qty {request.quantity}</span>
        </div>
        <p className="text-sm muted mt-1">
          Requested by <strong>{request.buyerName}</strong> · {new Date(request.createdAt).toLocaleDateString()}
        </p>
        {request.description && <p className="text-sm">{request.description}</p>}
        {request.image && <img className="request-img" src={request.image} alt="Requested part" />}
      </div>

      <QuoteForm onSubmit={handleSubmit} saving={saving} quantity={request.quantity} />
    </div>
  );
}
