import { useEffect, useState } from 'react';
import { Search, X } from 'lucide-react';

export const CATEGORIES = [
  'Microcontrollers', 'Sensors', 'Power', 'Passive', 'Semiconductors',
  'Connectors', 'Displays', 'Modules', 'Tools', 'Other',
];

export default function SearchBar({
  onSearch,
  initialQuery = '',
  initialCategory = '',
  placeholder = 'Search part name, number, or specs (e.g. ESP32, HC-SR04, LM7805)...',
}) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory);

  useEffect(() => {
    setQuery(initialQuery);
    setCategory(initialCategory);
  }, [initialQuery, initialCategory]);

  const submit = (e) => {
    e.preventDefault();
    onSearch(query, category);
  };

  return (
    <form className="searchbar" onSubmit={submit}>
      <div className="search-input-wrap">
        <Search size={17} className="search-icon" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          aria-label="Search components"
        />
        {query && (
          <button
            type="button"
            className="input-action"
            onClick={() => {
              setQuery('');
              onSearch('', category);
            }}
            aria-label="Clear search"
          >
            <X size={15} />
          </button>
        )}
      </div>

      <select
        value={category}
        onChange={(e) => {
          const next = e.target.value;
          setCategory(next);
          onSearch(query, next);
        }}
        aria-label="Category"
      >
        <option value="">All categories</option>
        {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
      </select>

      <button className="btn btn-primary" type="submit">
        <Search size={16} /> Search
      </button>
    </form>
  );
}
