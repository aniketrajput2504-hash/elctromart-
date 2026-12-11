import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import ImageUpload from '../buyer/ImageUpload';
import { CATEGORIES } from '../buyer/SearchBar';
import { identifyComponent, mapAiCategoryToMarket } from '../../services/aiService';
import { useToast } from '../../context/ToastContext';

const empty = { name: '', category: CATEGORIES[0], price: '', stock: '', specs: '', description: '' };

export default function AddProductForm({ onSubmit, saving }) {
  const [form, setForm] = useState(empty);
  const [image, setImage] = useState(null);
  const [detecting, setDetecting] = useState(false);
  const { toast } = useToast();

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const handleAiFill = async () => {
    if (!image?.file) return;
    setDetecting(true);
    try {
      const res = await identifyComponent(image.file, { topK: 3 });
      const top = res.predictions?.[0];
      if (!res.is_electronic || !top) {
        toast(res.message || 'Could not detect an electronic component from this photo.', 'info');
      } else {
        const mappedCat = mapAiCategoryToMarket(top.category) || form.category;
        setForm((prev) => ({
          ...prev,
          name: top.name,
          category: CATEGORIES.includes(mappedCat) ? mappedCat : prev.category,
          specs: top.pins_or_specs || prev.specs,
          description: top.description || prev.description,
        }));
        toast(`Auto-filled from AI: ${top.name}`, 'success');
      }
    } catch (err) {
      toast(err.message || 'AI detection failed.', 'error');
    } finally {
      setDetecting(false);
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    await onSubmit({
      ...form,
      price: Number(form.price),
      stock: Number(form.stock),
      image: image?.preview || '',
    });
    setForm(empty);
    setImage(null);
  };

  return (
    <form className="form card" onSubmit={submit}>
      <div className="field">
        <span>Component photo (optional — upload to auto-fill with AI)</span>
        <ImageUpload key={image ? 'has' : 'none'} onChange={setImage} label="Upload product photo" />
        {image && (
          <div className="mt-1">
            <button
              type="button"
              className="btn btn-ai btn-sm"
              onClick={handleAiFill}
              disabled={detecting}
            >
              <Sparkles size={14} />
              {detecting ? 'Analyzing photo…' : 'Auto-fill details with AI'}
            </button>
          </div>
        )}
      </div>

      <label className="field">
        Component name
        <input required value={form.name} onChange={set('name')} placeholder="e.g. LM358 Dual Op-Amp or HC-SR04" />
      </label>

      <div className="two-col">
        <label className="field">
          Category
          <select value={form.category} onChange={set('category')}>
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </label>
        <label className="field">
          Price per unit (₹)
          <input required type="number" min="0" step="0.01" value={form.price} onChange={set('price')} placeholder="e.g. 95" />
        </label>
      </div>

      <div className="two-col">
        <label className="field">
          Units in stock
          <input required type="number" min="0" value={form.stock} onChange={set('stock')} placeholder="e.g. 50" />
        </label>
        <label className="field">
          Pinout / Key Specs
          <input value={form.specs} onChange={set('specs')} placeholder="e.g. 5V, VCC/Trig/Echo/GND" />
        </label>
      </div>

      <label className="field">
        Description
        <textarea
          rows="3"
          value={form.description}
          onChange={set('description')}
          placeholder="Package type, electrical ratings, datasheet notes, or compatibility…"
        />
      </label>

      <button className="btn btn-primary" disabled={saving}>
        {saving ? 'Saving component…' : 'Add to Inventory'}
      </button>
    </form>
  );
}
