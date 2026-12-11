import { AlertTriangle, CheckCircle2, Cpu, Search, Send, Sparkles } from 'lucide-react';
import { mapAiCategoryToMarket } from '../../services/aiService';

export default function AiResultPanel({
  result,
  onSelectPrediction,
  onRequestPart,
  onSearchPart,
}) {
  if (!result) return null;

  const top = result.predictions?.[0];

  return (
    <div className="stack">
      {result.backendOffline && (
        <div className="banner banner-warn">
          <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
          <div>
            <strong>CLIP Vision server is not running</strong> — using smart local filename matching.
            For real photo recognition on any image, run{' '}
            <code className="mono">uvicorn app:app --host 127.0.0.1 --port 8001</code> in{' '}
            <code className="mono">backend/</code>.
          </div>
        </div>
      )}

      {!result.is_electronic ? (
        <div className="banner banner-err">
          <AlertTriangle size={20} style={{ flexShrink: 0, marginTop: 2 }} />
          <div>
            <strong>Not recognized as an electronic component</strong>
            <p className="text-sm mt-1">{result.message}</p>
            {result.raw_top_match && (
              <p className="text-xs muted">
                Closest hardware guess: {result.raw_top_match.name} (electronic confidence{' '}
                {Math.round((result.electronic_confidence || 0) * 100)}%).
              </p>
            )}
          </div>
        </div>
      ) : top ? (
        <div className="ai-top-card">
          <div className="row-between">
            <span className="badge ok">
              <CheckCircle2 size={13} />
              {result.source === 'clip-ai' ? 'CLIP AI Match' : 'Local Match'}
            </span>
            <span className="badge ai">
              <Sparkles size={12} /> {Math.round(top.confidence * 100)}% confidence
            </span>
          </div>

          <h2 className="mt-1">{top.name}</h2>
          <p className="text-sm muted">
            Category: <strong>{top.category}</strong>
            {result.device ? ` · Inference: ${result.device.toUpperCase()}` : ''}
          </p>
          <p className="text-sm">{top.description}</p>

          {top.pins_or_specs && (
            <div className="pinout-box mono">
              <strong>Pinout / Specs:</strong> {top.pins_or_specs}
            </div>
          )}

          <div className="hero-actions mt-2" style={{ marginBottom: 0 }}>
            {onSearchPart && (
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => onSearchPart(top.name, mapAiCategoryToMarket(top.category))}
              >
                <Search size={14} /> Search Listings
              </button>
            )}
            {onRequestPart && (
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => onRequestPart(top)}
              >
                <Send size={14} /> Request Seller Quotes
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="banner banner-info">
          <Cpu size={18} />
          <span>{result.message}</span>
        </div>
      )}

      {result.predictions?.length > 1 && (
        <div>
          <h4 className="muted text-sm" style={{ marginTop: 0 }}>
            Top {result.predictions.length} AI Candidates (click to inspect / search)
          </h4>
          <div className="pred-list">
            {result.predictions.map((pred) => {
              const pct = Math.max(2, Math.round(pred.confidence * 100));
              return (
                <div
                  key={pred.id}
                  className="pred-item"
                  onClick={() => onSelectPrediction?.(pred)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') onSelectPrediction?.(pred);
                  }}
                >
                  <div className="row-between">
                    <strong className="text-sm">{pred.name}</strong>
                    <span className="mono text-xs muted">{pct}%</span>
                  </div>
                  <div className="text-xs muted">{pred.category} · {pred.pins_or_specs}</div>
                  <div className="bar-track">
                    <div className="bar-fill" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
