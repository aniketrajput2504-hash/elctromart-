import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { PlusCircle, Search } from 'lucide-react';
import InventoryTable from '../../components/seller/InventoryTable';
import Loader from '../../components/common/Loader';
import useAuth from '../../hooks/useAuth';
import { useToast } from '../../context/ToastContext';
import * as productService from '../../services/productService';

export default function Inventory() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [products, setProducts] = useState(null);
  const [filter, setFilter] = useState('');

  const load = useCallback(() => productService.getBySeller(user.id).then(setProducts), [user.id]);
  useEffect(() => { load(); }, [load]);

  const changeStock = async (id, stock) => {
    await productService.updateStock(id, stock);
    toast('Stock updated.', 'success');
    load();
  };

  const remove = async (id) => {
    if (!window.confirm('Delete this component from your inventory?')) return;
    await productService.remove(id);
    toast('Component removed.', 'info');
    load();
  };

  const filtered = useMemo(() => {
    if (!products) return [];
    const q = filter.trim().toLowerCase();
    return !q ? products : products.filter((p) => `${p.name} ${p.category} ${p.specs || ''}`.toLowerCase().includes(q));
  }, [products, filter]);

  if (!products) return <Loader label="Loading inventory" />;

  return (
    <div>
      <div className="page-head">
        <div>
          <h1>Inventory ({products.length})</h1>
          <p>Adjust unit quantities inline or add new electronic components.</p>
        </div>
        <Link className="btn btn-primary" to="/seller/add">
          <PlusCircle size={16} /> Add Component
        </Link>
      </div>

      {products.length > 0 && (
        <div className="search-input-wrap mb-2" style={{ maxWidth: '380px' }}>
          <Search size={16} className="search-icon" />
          <input
            type="text"
            placeholder="Filter your inventory…"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          />
        </div>
      )}

      <InventoryTable products={filtered} onStockChange={changeStock} onDelete={remove} />
    </div>
  );
}
