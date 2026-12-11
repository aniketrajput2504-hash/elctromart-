import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Camera, Send } from 'lucide-react';
import SearchBar, { CATEGORIES } from '../../components/buyer/SearchBar';
import ProductCard from '../../components/buyer/ProductCard';
import Loader from '../../components/common/Loader';
import useAuth from '../../hooks/useAuth';
import * as searchService from '../../services/searchService';

export default function ExploreCatalog() {
  const { user } = useAuth();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const q = params.get('q') || '';
  const cat = params.get('cat') || '';

  const [results, setResults] = useState(null);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState('relevance');

  useEffect(() => {
    setResults(null);
    searchService.searchProducts(q, cat).then(setResults);
  }, [q, cat]);

  const handleSearch = (newQ, newCat) => {
    navigate(`/explore?q=${encodeURIComponent(newQ)}&cat=${encodeURIComponent(newCat)}`);
  };

  const filtered = useMemo(() => {
    if (!results) return [];
    let list = inStockOnly ? results.filter((p) => p.stock > 0) : [...results];
    if (sortBy === 'price-asc') list.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') list.sort((a, b) => b.price - a.price);
    return list;
  }, [results, inStockOnly, sortBy]);

  const requestTarget = user?.role === 'buyer'
    ? `/buyer/request/new?title=${encodeURIComponent(q)}`
    : '/login';

  return (
    <div className="container">
      <div className="page-head">
        <div>
          <h1>Component Catalog</h1>
          <p>Browse live stock across electronics, sensors, microcontrollers, and modules.</p>
        </div>
        <Link to="/identify" className="btn btn-ai">
          <Camera size={16} /> Identify by Photo
        </Link>
      </div>

      <SearchBar onSearch={handleSearch} initialQuery={q} initialCategory={cat} />

      <div className="row-between mb-2">
        <div className="chip-row" style={{ marginTop: 0 }}>
          <button type="button" className={`chip ${!cat ? 'active' : ''}`} onClick={() => handleSearch(q, '')}>
            All
          </button>
          {CATEGORIES.slice(0, 7).map((c) => (
            <button
              key={c}
              type="button"
              className={`chip ${cat === c ? 'active' : ''}`}
              onClick={() => handleSearch(q, c)}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="row-gap">
          <label className="row-gap text-sm" style={{ cursor: 'pointer' }}>
            <input
              type="checkbox"
              style={{ width: 'auto' }}
              checked={inStockOnly}
              onChange={(e) => setInStockOnly(e.target.checked)}
            />
            In stock only
          </label>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort results"
            style={{ width: 'auto' }}
          >
            <option value="relevance">Sort: Default</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {!results ? (
        <Loader label="Loading catalog" />
      ) : filtered.length === 0 ? (
        <div className="empty">
          <h3>No matching components found</h3>
          <p className="muted">Try another keyword or post an on-demand request so local sellers can quote you.</p>
          <Link className="btn btn-primary" to={requestTarget}>
            <Send size={15} /> {user?.role === 'buyer' ? 'Post an on-demand request' : 'Log in to post a request'}
          </Link>
        </div>
      ) : (
        <>
          <p className="text-sm muted">{filtered.length} component(s) available</p>
          <div className="grid">
            {filtered.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </>
      )}
    </div>
  );
}
