import { Link } from 'react-router-dom';
import ComponentVisual from '../common/ComponentVisual';
import useAuth from '../../hooks/useAuth';

export default function ProductCard({ product }) {
  const { user } = useAuth();
  const inStock = product.stock > 0;
  const detailPath = user?.role === 'buyer' ? `/buyer/product/${product.id}` : `/product/${product.id}`;

  return (
    <Link to={detailPath} className="product-card">
      <ComponentVisual category={product.category} name={product.name} image={product.image} />
      <div className="product-body">
        <div className="row-between">
          <span className="badge blue">{product.category}</span>
          <span className={`badge ${inStock ? 'ok' : 'warn'}`}>
            {inStock ? `${product.stock} in stock` : 'Out of stock'}
          </span>
        </div>
        <h3>{product.name}</h3>
        <p className="product-specs mono">{product.specs || product.description}</p>
        <div className="product-footer">
          <div>
            <strong style={{ fontSize: '1.15rem' }}>₹{product.price}</strong>
            <span className="text-xs muted"> / unit</span>
          </div>
          <span className="text-xs muted">{product.sellerName}</span>
        </div>
      </div>
    </Link>
  );
}
