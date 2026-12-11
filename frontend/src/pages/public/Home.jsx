import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Camera, Cpu, Send, ShieldCheck, Sparkles, Zap } from 'lucide-react';
import SearchBar, { CATEGORIES } from '../../components/buyer/SearchBar';
import ProductCard from '../../components/buyer/ProductCard';
import useAuth from '../../hooks/useAuth';
import * as productService from '../../services/productService';

export default function Home() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [featured, setFeatured] = useState([]);

  useEffect(() => {
    productService.getAll().then((list) => setFeatured(list.slice(0, 4)));
  }, []);

  const handleSearch = (q, cat) => {
    if (user?.role === 'buyer') {
      navigate(`/buyer/results?q=${encodeURIComponent(q)}&cat=${encodeURIComponent(cat)}`);
    } else {
      navigate(`/explore?q=${encodeURIComponent(q)}&cat=${encodeURIComponent(cat)}`);
    }
  };

  const quickDemo = async (email, role) => {
    await login(email, 'demo123');
    navigate(`/${role}`);
  };

  return (
    <div>
      <section className="hero-wrap">
        <div className="hero-grid">
          <div>
            <span className="hero-eyebrow">
              <Sparkles size={14} /> AI-Assisted Component Marketplace
            </span>
            <h1 className="hero-title">
              Find the exact component, identify parts by photo, or request quotes.
            </h1>
            <p className="hero-lead">
              ElectroMart connects students, makers, repair labs, and local sellers. Search live inventory, snap a photo of an unknown IC or sensor for instant CLIP AI identification &amp; pinouts, or post an on-demand request.
            </p>

            <SearchBar onSearch={handleSearch} />

            <div className="chip-row" aria-label="Popular categories">
              {CATEGORIES.slice(0, 6).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className="chip"
                  onClick={() => handleSearch('', cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="hero-actions">
              {user ? (
                <Link to={`/${user.role}`} className="btn btn-primary btn-lg">
                  Go to {user.role === 'buyer' ? 'Buyer' : 'Seller'} Dashboard <ArrowRight size={17} />
                </Link>
              ) : (
                <>
                  <Link to="/identify" className="btn btn-ai btn-lg">
                    <Camera size={18} /> Identify a Part by Photo
                  </Link>
                  <Link to="/register" className="btn btn-ghost btn-lg">
                    Create Free Account
                  </Link>
                </>
              )}
            </div>
          </div>

          <div className="hero-card">
            <div className="row-between">
              <span className="badge ai">CLIP Vision Engine</span>
              <Cpu size={20} color="#38bdf8" />
            </div>
            <h3 className="mt-2">Don’t know the part number?</h3>
            <p className="mt-1">
              Upload any photo of a sensor, microcontroller, transistor, or display. Our AI identifies the component, shows its pinout/specs, and finds local sellers who stock it.
            </p>
            <div className="stack-sm mt-2" style={{ fontSize: '0.84rem', color: '#cbd5e1' }}>
              <div className="row-gap"><ShieldCheck size={16} color="#4ade80" /> Rejects non-electronic uploads automatically</div>
              <div className="row-gap"><Zap size={16} color="#fbbf24" /> 40+ sensors, MCUs, drivers &amp; discrete parts</div>
              <div className="row-gap"><Send size={16} color="#38bdf8" /> 1-click on-demand request to nearby sellers</div>
            </div>
            <div className="mt-3">
              <Link to="/identify" className="btn btn-primary" style={{ width: '100%' }}>
                Try AI Component Scanner <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="container">
        <div className="row-between mb-2">
          <div>
            <h2>How ElectroMart works</h2>
            <p className="muted text-sm">Built for fast prototyping, lab repairs, and local component sourcing.</p>
          </div>
          {!user && (
            <div className="row-gap">
              <span className="text-xs muted">Instant 1-click demo:</span>
              <button type="button" className="btn btn-soft btn-sm" onClick={() => quickDemo('buyer@demo.com', 'buyer')}>
                Demo Buyer
              </button>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => quickDemo('seller@demo.com', 'seller')}>
                Demo Seller
              </button>
            </div>
          )}
        </div>

        <div className="steps-grid">
          <div className="step-card">
            <div className="step-icon"><Camera size={20} /></div>
            <h3>1. Search or Snap a Photo</h3>
            <p className="text-sm muted">
              Search by part code (ESP32, LM7805, HC-SR04) or upload a close-up photo for zero-shot CLIP identification and pinout guidance.
            </p>
          </div>
          <div className="step-card">
            <div className="step-icon"><Send size={20} /></div>
            <h3>2. Post an On-Demand Request</h3>
            <p className="text-sm muted">
              Can’t find stock nearby? Post the part, quantity, and photo once — relevant component sellers get notified immediately.
            </p>
          </div>
          <div className="step-card">
            <div className="step-icon"><ShieldCheck size={20} /></div>
            <h3>3. Compare Quotes &amp; Order</h3>
            <p className="text-sm muted">
              Review unit prices, delivery timelines, and seller notes side by side, then accept the best quote in one click.
            </p>
          </div>
        </div>

        {featured.length > 0 && (
          <div className="mt-3">
            <div className="row-between">
              <div>
                <h2>Featured Marketplace Stock</h2>
                <p className="muted text-sm">Live inventory from verified component sellers</p>
              </div>
              <Link to={user?.role === 'buyer' ? '/buyer/results' : '/explore'} className="btn btn-ghost btn-sm">
                View all parts <ArrowRight size={14} />
              </Link>
            </div>
            <div className="grid">
              {featured.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
