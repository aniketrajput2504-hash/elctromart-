import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Cpu, Search, Sparkles } from 'lucide-react';
import ImageUpload from '../../components/buyer/ImageUpload';
import AiResultPanel from '../../components/buyer/AiResultPanel';
import ProductCard from '../../components/buyer/ProductCard';
import useAuth from '../../hooks/useAuth';
import { useToast } from '../../context/ToastContext';
import { checkAiHealth, getAiCatalog, mapAiCategoryToMarket } from '../../services/aiService';
import * as searchService from '../../services/searchService';

export default function AiIdentifier() {
  const { user } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  const [health, setHealth] = useState({ online: false });
  const [catalog, setCatalog] = useState([]);
  const [catalogFilter, setCatalogFilter] = useState('');
  const [image, setImage] = useState(null);
  const [customLabels, setCustomLabels] = useState('');
  const [topK, setTopK] = useState(5);
  const [busy, setBusy] = useState(false);
  const [output, setOutput] = useState(null);
  const [selectedCatalogItem, setSelectedCatalogItem] = useState(null);

  useEffect(() => {
    checkAiHealth().then(setHealth);
    getAiCatalog().then((res) => setCatalog(res.components || []));
  }, []);

  const runIdentify = async () => {
    if (!image?.file) return;
    setBusy(true);
    setSelectedCatalogItem(null);
    try {
      const data = await searchService.searchByImage(image.file, { customLabels, topK });
      setOutput(data);
      if (data.aiResult?.is_electronic && data.aiResult.predictions?.[0]) {
        toast(`Identified: ${data.aiResult.predictions[0].name}`, 'success');
      }
    } catch (err) {
      toast(err.message || 'Failed to analyze image.', 'error');
    } finally {
      setBusy(false);
    }
  };

  const handleSearchPart = (name, marketCat = '') => {
    if (user?.role === 'buyer') {
      navigate(`/buyer/results?q=${encodeURIComponent(name)}&cat=${encodeURIComponent(marketCat)}`);
    } else {
      navigate(`/explore?q=${encodeURIComponent(name)}&cat=${encodeURIComponent(marketCat)}`);
    }
  };

  const handleRequestPart = (pred) => {
    const title = encodeURIComponent(pred.name);
    const desc = encodeURIComponent(`${pred.description || ''}${pred.pins_or_specs ? ` Specs: ${pred.pins_or_specs}` : ''}`);
    if (user?.role === 'buyer') {
      navigate(`/buyer/request/new?title=${title}&desc=${desc}`);
    } else {
      toast('Log in as a buyer to post an on-demand request.', 'info');
      navigate('/login');
    }
  };

  const handleSelectPrediction = (pred) => {
    const hits = searchService.matchProductsToPredictions([pred]);
    setOutput((prev) => (prev ? { ...prev, products: hits } : prev));
    setSelectedCatalogItem(pred);
  };

  const visibleCatalog = catalog.filter((item) => {
    const q = catalogFilter.trim().toLowerCase();
    return !q || `${item.name} ${item.category} ${item.pins_or_specs}`.toLowerCase().includes(q);
  });

  return (
    <div className="container">
      <div className="page-head">
        <div>
          <h1>AI Electronic Component Identifier</h1>
          <p>Upload a photo of any sensor, IC, board, or passive part to identify it and see matching sellers.</p>
        </div>
        <span className={`badge ${health.online ? 'ok' : 'amber'}`}>
          <Cpu size={13} />
          {health.online
            ? `CLIP Vision Ready (${health.device?.toUpperCase() || 'CPU'} · ${health.catalog_count} parts)`
            : 'Python CLIP Server Offline · Fallback Active'}
        </span>
      </div>

      <div className="ai-grid">
        <div className="card stack">
          <div>
            <h2>1. Upload Component Photo</h2>
            <p className="text-sm muted">Non-electronic images (people, food, landscapes) are automatically filtered out.</p>
          </div>

          <ImageUpload
            onChange={(val) => {
              setImage(val);
              if (!val) setOutput(null);
            }}
          />

          <div className="two-col">
            <label className="field">
              Custom labels (optional)
              <input
                value={customLabels}
                onChange={(e) => setCustomLabels(e.target.value)}
                placeholder="e.g. ESP32-CAM, ACS712"
              />
            </label>
            <label className="field">
              Top predictions
              <select value={topK} onChange={(e) => setTopK(Number(e.target.value))}>
                <option value={3}>Top 3</option>
                <option value={5}>Top 5</option>
                <option value={8}>Top 8</option>
              </select>
            </label>
          </div>

          <button
            type="button"
            className="btn btn-ai btn-lg"
            disabled={!image || busy}
            onClick={runIdentify}
          >
            <Sparkles size={17} /> {busy ? 'Analyzing with CLIP AI…' : 'Identify Component'}
          </button>
        </div>

        <div className="card">
          <h2>2. Identification &amp; Pinout Results</h2>
          {!output ? (
            <div className="empty">
              <Sparkles size={28} color="#0891b2" />
              <p className="muted">
                Upload a photo on the left and click <strong>Identify Component</strong> to inspect predictions, pinouts, and seller availability.
              </p>
            </div>
          ) : (
            <AiResultPanel
              result={output.aiResult}
              onSelectPrediction={handleSelectPrediction}
              onSearchPart={handleSearchPart}
              onRequestPart={handleRequestPart}
            />
          )}
        </div>
      </div>

      {output && (
        <div className="mt-3">
          <div className="row-between">
            <h2>
              {selectedCatalogItem
                ? `Marketplace listings related to ${selectedCatalogItem.name}`
                : 'Matching Marketplace Listings'}
            </h2>
            {output.aiResult?.predictions?.[0] && (
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => handleRequestPart(selectedCatalogItem || output.aiResult.predictions[0])}
              >
                Post On-Demand Request
              </button>
            )}
          </div>
          {output.products.length === 0 ? (
            <div className="empty mt-1">
              <p className="muted">No exact seller listing matched right now — post an on-demand request so local shops can quote you!</p>
            </div>
          ) : (
            <div className="grid">
              {output.products.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </div>
      )}

      <div className="card mt-3">
        <div className="row-between mb-2">
          <div>
            <h2>Supported AI Reference Catalog ({catalog.length} Components)</h2>
            <p className="text-sm muted">Click any part below to inspect its pinout/specs or search marketplace stock.</p>
          </div>
          <div className="search-input-wrap" style={{ minWidth: '240px' }}>
            <Search size={15} className="search-icon" />
            <input
              type="text"
              placeholder="Filter reference parts…"
              value={catalogFilter}
              onChange={(e) => setCatalogFilter(e.target.value)}
            />
          </div>
        </div>

        <div className="chip-row">
          {visibleCatalog.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`chip ${selectedCatalogItem?.id === item.id ? 'active' : ''}`}
              onClick={() => setSelectedCatalogItem(item)}
            >
              {item.name}
            </button>
          ))}
        </div>

        {selectedCatalogItem && (
          <div className="ai-top-card mt-2">
            <div className="row-between">
              <div>
                <span className="badge blue">{selectedCatalogItem.category}</span>
                <h3 className="mt-1">{selectedCatalogItem.name}</h3>
              </div>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() =>
                  handleSearchPart(selectedCatalogItem.name, mapAiCategoryToMarket(selectedCatalogItem.category))
                }
              >
                <Search size={14} /> Search Sellers
              </button>
            </div>
            <p className="text-sm mt-1">{selectedCatalogItem.description}</p>
            {selectedCatalogItem.pins_or_specs && (
              <div className="pinout-box mono">
                <strong>Pinout / Specs:</strong> {selectedCatalogItem.pins_or_specs}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
