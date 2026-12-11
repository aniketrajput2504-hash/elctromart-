import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import SearchBar, { CATEGORIES } from '../../components/buyer/SearchBar';
import ImageUpload from '../../components/buyer/ImageUpload';
import AiResultPanel from '../../components/buyer/AiResultPanel';
import ProductCard from '../../components/buyer/ProductCard';
import { useToast } from '../../context/ToastContext';
import * as searchService from '../../services/searchService';

export default function ComponentSearch() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [image, setImage] = useState(null);
  const [customLabels, setCustomLabels] = useState('');
  const [busy, setBusy] = useState(false);
  const [output, setOutput] = useState(null);

  const handleText = (q, cat) => {
    navigate(`/buyer/results?q=${encodeURIComponent(q)}&cat=${encodeURIComponent(cat)}`);
  };

  const handleImage = async () => {
    if (!image?.file) return;
    setBusy(true);
    try {
      const data = await searchService.searchByImage(image.file, { customLabels, topK: 5 });
      setOutput(data);
      if (data.aiResult?.is_electronic && data.aiResult.predictions?.[0]) {
        toast(`Identified: ${data.aiResult.predictions[0].name}`, 'success');
      }
    } catch (err) {
      toast(err.message || 'Image search failed.', 'error');
    } finally {
      setBusy(false);
    }
  };

  const handleRequestPart = (pred) => {
    const title = encodeURIComponent(pred.name);
    const desc = encodeURIComponent(`${pred.description || ''}${pred.pins_or_specs ? ` Specs: ${pred.pins_or_specs}` : ''}`);
    navigate(`/buyer/request/new?title=${title}&desc=${desc}`);
  };

  return (
    <div>
      <div className="page-head">
        <div>
          <h1>Find a component</h1>
          <p>Search marketplace stock by name/category, or identify an unknown part from a photo.</p>
        </div>
      </div>

      <SearchBar onSearch={handleText} />

      <div className="chip-row mb-2">
        {CATEGORIES.slice(0, 7).map((c) => (
          <button key={c} type="button" className="chip" onClick={() => handleText('', c)}>
            {c}
          </button>
        ))}
      </div>

      <div className="ai-grid mt-2">
        <div className="card stack">
          <div>
            <h2>AI Photo Component Scanner</h2>
            <p className="text-sm muted">
              Upload a photo of a sensor, IC, or board. CLIP AI identifies it, extracts pinouts, and checks matching seller inventory.
            </p>
          </div>

          <ImageUpload
            onChange={(val) => {
              setImage(val);
              if (!val) setOutput(null);
            }}
          />

          <label className="field">
            Custom label hints (optional)
            <input
              value={customLabels}
              onChange={(e) => setCustomLabels(e.target.value)}
              placeholder="e.g. ESP32-CAM, ACS712"
            />
          </label>

          <button type="button" className="btn btn-ai" onClick={handleImage} disabled={!image || busy}>
            <Sparkles size={16} /> {busy ? 'Identifying part…' : 'Identify & Search Marketplace'}
          </button>
        </div>

        <div className="card">
          <h2>AI Identification Result</h2>
          {!output ? (
            <div className="empty">
              <Sparkles size={26} color="#0891b2" />
              <p className="muted">Upload a photo to see AI predictions, confidence scores, and pinouts here.</p>
            </div>
          ) : (
            <AiResultPanel
              result={output.aiResult}
              onSearchPart={handleText}
              onRequestPart={handleRequestPart}
              onSelectPrediction={(pred) => {
                const hits = searchService.matchProductsToPredictions([pred]);
                setOutput((prev) => (prev ? { ...prev, products: hits } : prev));
              }}
            />
          )}
        </div>
      </div>

      {output && (
        <div className="mt-3">
          <h2>Matching Seller Listings ({output.products.length})</h2>
          {output.products.length === 0 ? (
            <div className="empty mt-1">
              <p className="muted">No exact seller listing matched right now.</p>
              {output.aiResult?.predictions?.[0] && (
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => handleRequestPart(output.aiResult.predictions[0])}
                >
                  Post request for {output.aiResult.predictions[0].name}
                </button>
              )}
            </div>
          ) : (
            <div className="grid">
              {output.products.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
