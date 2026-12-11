import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Info, Send } from 'lucide-react';
import ImageUpload from '../../components/buyer/ImageUpload';
import useAuth from '../../hooks/useAuth';
import { useToast } from '../../context/ToastContext';
import * as requestService from '../../services/requestService';
import * as searchService from '../../services/searchService';

export default function CreateRequest() {
  const { user } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [form, setForm] = useState({
    title: params.get('title') || '',
    description: params.get('desc') || '',
    quantity: 1,
  });
  const [image, setImage] = useState(null);
  const [busy, setBusy] = useState(false);
  const [similarMatches, setSimilarMatches] = useState([]);

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  // Live check for existing marketplace listings or similar open requests to avoid duplicates.
  useEffect(() => {
    const q = form.title.trim();
    if (q.length < 3) {
      setSimilarMatches([]);
      return;
    }
    let active = true;
    searchService.searchProducts(q, '').then((hits) => {
      if (active) setSimilarMatches(hits.slice(0, 3));
    });
    return () => { active = false; };
  }, [form.title]);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      await requestService.create(
        { ...form, quantity: Number(form.quantity), image: image?.preview || '' },
        user
      );
      toast('Request posted! Matching sellers have been notified.', 'success');
      navigate('/buyer/requests');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div>
      <div className="page-head">
        <div>
          <h1>Post an on-demand request</h1>
          <p>Describe the component you need. Verified sellers are notified immediately and reply with quotes.</p>
        </div>
      </div>

      <form className="form card" onSubmit={submit}>
        <label className="field">
          Component name or part number
          <input
            required
            value={form.title}
            onChange={set('title')}
            placeholder="e.g. 16x2 LCD display with I2C backpack"
          />
        </label>

        {similarMatches.length > 0 && (
          <div className="banner banner-info text-sm">
            <Info size={18} style={{ flexShrink: 0, marginTop: 2 }} />
            <div>
              <strong>Already listed in marketplace!</strong> Sellers have matching parts in stock:{' '}
              {similarMatches.map((m, idx) => (
                <span key={m.id}>
                  {idx > 0 ? ', ' : ''}
                  <Link to={`/buyer/product/${m.id}`}>
                    {m.name} (₹{m.price})
                  </Link>
                </span>
              ))}
              . You can still post this request if you need bulk pricing or another variant.
            </div>
          </div>
        )}

        <label className="field">
          Quantity needed
          <input required type="number" min="1" value={form.quantity} onChange={set('quantity')} />
        </label>

        <label className="field">
          Specifications &amp; notes
          <textarea
            rows="4"
            value={form.description}
            onChange={set('description')}
            placeholder="Package (DIP/SMD), voltage rating, preferred brand, or delivery deadline…"
          />
        </label>

        <div className="field">
          <span>Reference photo (optional)</span>
          <ImageUpload onChange={setImage} label="Attach a photo of the component or schematic" />
        </div>

        <button className="btn btn-primary" disabled={busy}>
          <Send size={15} /> {busy ? 'Posting request…' : 'Post request to sellers'}
        </button>
      </form>
    </div>
  );
}
