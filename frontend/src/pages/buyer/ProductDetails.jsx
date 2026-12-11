import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Send, Store } from 'lucide-react';
import * as productService from '../../services/productService';
import useAuth from '../../hooks/useAuth';
import Loader from '../../components/common/Loader';
import ComponentVisual from '../../components/common/ComponentVisual';

export default function ProductDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const [product, setProduct] = useState(undefined);

  useEffect(() => {
    productService.getById(id).then(setProduct);
  }, [id]);

  if (product === undefined) return <Loader label="Loading component details" />;
  if (product === null) {
    return (
      <div className="container">
        <div className="empty">
          <p>This component is no longer listed.</p>
          <Link to={user?.role === 'buyer' ? '/buyer/results' : '/explore'} className="btn btn-primary">
            Back to catalog
          </Link>
        </div>
      </div>
    );
  }

  const backPath = user?.role === 'buyer' ? '/buyer/results' : '/explore';
  const quotePath = user?.role === 'buyer'
    ? `/buyer/request/new?title=${encodeURIComponent(product.name)}`
    : '/login';

  return (
    <div className={user?.role === 'buyer' ? '' : 'container'}>
      <Link to={backPath} className="btn btn-ghost btn-sm mb-2">
        <ArrowLeft size={15} /> Back to listings
      </Link>

      <div className="card detail">
        <ComponentVisual
          category={product.category}
          name={product.name}
          image={product.image}
          className="big"
        />

        <div>
          <div className="row-gap">
            <span className="badge blue">{product.category}</span>
            <span className={`badge ${product.stock > 0 ? 'ok' : 'warn'}`}>
              {product.stock > 0 ? `${product.stock} units in stock` : 'Out of stock'}
            </span>
          </div>

          <h1 className="mt-1">{product.name}</h1>

          <p className="row-gap text-sm muted">
            <Store size={15} /> Sold by <strong>{product.sellerName}</strong>
          </p>

          <p className="price">
            ₹{product.price} <small>per unit</small>
          </p>

          <p>{product.description}</p>

          {product.specs && (
            <div className="pinout-box mono mb-2">
              <strong>Specs / Pinout:</strong> {product.specs}
            </div>
          )}

          <div className="hero-actions" style={{ marginBottom: 0 }}>
            <Link className="btn btn-primary" to={quotePath}>
              <Send size={15} />
              {user?.role === 'buyer' ? 'Request bulk or custom quote' : 'Log in to request quote'}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
