import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AddProductForm from '../../components/seller/AddProductForm';
import useAuth from '../../hooks/useAuth';
import { useToast } from '../../context/ToastContext';
import * as productService from '../../services/productService';

export default function AddComponent() {
  const { user } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (product) => {
    setSaving(true);
    try {
      await productService.add(product, user);
      toast(`Added "${product.name}" to your inventory!`, 'success');
      navigate('/seller/inventory');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <div className="page-head">
        <div>
          <h1>Add a component</h1>
          <p>List a new part in your shop. Upload a photo to auto-fill specs with CLIP AI.</p>
        </div>
      </div>
      <AddProductForm onSubmit={handleSubmit} saving={saving} />
    </div>
  );
}
