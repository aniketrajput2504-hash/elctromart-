import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { Send } from 'lucide-react';
import SearchBar from '../../components/buyer/SearchBar';
import ProductCard from '../../components/buyer/ProductCard';
import Loader from '../../components/common/Loader';
import * as searchService from '../../services/searchService';

export default function SearchResults() {
  const [params] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();
  const q = params.get('q') || '';
  const cat = params.get('cat') || '';
  const fromImage = location.state?.results;
  const [results, setResults] = useState(fromImage || null);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState('relevance');

  useEffect(() => {
    if (fromImage) {
      setResults(fromImage);
      return;
    }
    setResults(null);
    searchService.searchProducts(q, cat).then(setResults);
  }, [q, cat, fromImage]);

  const handleSearch = (newQ, newCat) => {
    navigate(`/buyer/results?q=${encodeURIComponent(newQ)}&cat=${encodeURIComponent(newCat)}`);
  };

  const filtered = useMemo(() => {
    if (!results) return [];
    let list = inStockOnly ? results.filter((p) => p.stock > 0) : [...results];
    if (sortBy === 'price-asc') list.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') list.sort((a, b) => b.price - a.price);
    return list;
  }, [results, inStockOnly, sortBy]);

  const requestLink = `/buyer/request/new?title=${encodeURIComponent(q)}`;

  return (
    <div>
      <div className="page-head">
        <div>
          <h1>Search results</h1>
          <p>Browse matching seller inventory or post a custom quote request.</p>
        </div>
        <Link className="btn btn-soft btn-sm" to={requestLink}>
          <Send size={14} /> Post On-Demand Request
        </Link>
      </div>

      <SearchBar onSearch={handleSearch} initialQuery={q} initialCategory={cat} />

      <div className="row-between mb-2">
        <span className="text-sm muted">
          {results ? `${filtered.length} result(s)` : 'Searching…'}
        </span>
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
        <Loader label="Searching inventory" />
      ) : filtered.length === 0 ? (
        <div className="empty">
          <h3>No listed components match {location.state?.label || (q ? `“${q}”` : 'this filter')}</h3>
          <p className="muted">Post an on-demand request and nearby sellers will respond with quotes.</p>
          <Link className="btn btn-primary" to={requestLink}>
            <Send size={15} /> Post a request instead
          </Link>
        </div>
      ) : (
        <>
          <div className="grid">{filtered.map((p) => <ProductCard key={p.id} product={p} />)}</div>
          <div className="banner banner-info mt-2">
            <span>
              Need bulk quantity or a specific variant?{' '}
              <Link to={requestLink}><strong>Post an on-demand request</strong></Link> and compare seller quotes.
            </span>
          </div>
        </>
      )}
    </div>
  );
}
