import { useState } from 'react';
import { ArrowLeftRight, Heart, Plus, Trash2 } from 'lucide-react';
import { CATEGORIES } from '../data/consumerRights.js';
import { formatINR } from '../utils/comparison.js';

export default function WishlistView({ items, onAddItem, onDeleteItem, onStartCompare }) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [targetPrice, setTargetPrice] = useState('');
  const [seller, setSeller] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [notes, setNotes] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!name.trim()) return;
    onAddItem({
      id: `wish-${Date.now()}`,
      name: name.trim(),
      category,
      targetPrice: Math.max(0, Number(targetPrice) || 0),
      seller: seller.trim(),
      priority,
      notes: notes.trim(),
      createdAt: new Date().toISOString(),
    });
    setName('');
    setTargetPrice('');
    setSeller('');
    setNotes('');
  };

  return (
    <div className="container stack-lg">
      <div className="page-header" style={{ marginBottom: 0 }}>
        <div>
          <h1 className="page-title">Wishlist &amp; Price Watch</h1>
          <p className="page-subtitle">
            Track products you plan to buy, set your target INR budget, and move items into
            Compare Studio when ready.
          </p>
        </div>
        <span className="badge badge-primary">
          <Heart size={14} />
          <span>{items.length} saved</span>
        </span>
      </div>

      <form className="card stack-md" onSubmit={handleSubmit}>
        <h2 className="card-title">Add Item to Wishlist</h2>
        <div className="form-grid">
          <div className="field">
            <label htmlFor="wish-name">Product Name *</label>
            <input
              id="wish-name"
              type="text"
              placeholder="e.g., 1.5 Ton Inverter AC"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div className="field">
            <label htmlFor="wish-category">Category</label>
            <select
              id="wish-category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {CATEGORIES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="wish-target">Target Price (₹)</label>
            <input
              id="wish-target"
              type="number"
              min="0"
              step="0.01"
              placeholder="e.g., 32000"
              value={targetPrice}
              onChange={(e) => setTargetPrice(e.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="wish-seller">Preferred Seller / Store</label>
            <input
              id="wish-seller"
              type="text"
              placeholder="Official store or marketplace"
              value={seller}
              onChange={(e) => setSeller(e.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="wish-priority">Priority</label>
            <select
              id="wish-priority"
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="wish-notes">Warranty / Invoice Note</label>
            <input
              id="wish-notes"
              type="text"
              placeholder="e.g., Check 10-yr compressor warranty"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button type="submit" className="btn btn-primary btn-sm">
            <Plus size={15} />
            <span>Add to Wishlist</span>
          </button>
        </div>
      </form>

      <div className="card">
        <h2 className="card-title" style={{ marginBottom: 14 }}>
          Saved Wishlist Items
        </h2>
        {items.length === 0 ? (
          <div className="empty-state">
            <Heart size={38} color="var(--text-muted)" />
            <h3 className="card-title">Your wishlist is empty</h3>
            <p className="card-muted">
              Add products you want to monitor before making a purchase decision.
            </p>
          </div>
        ) : (
          <div className="record-list">
            {items.map((item) => (
              <div key={item.id} className="record-item">
                <div className="record-main">
                  <div className="record-title">{item.name}</div>
                  <div className="record-meta">
                    <span>{item.category}</span>
                    <span>
                      Target: {item.targetPrice > 0 ? formatINR(item.targetPrice) : 'Not set'}
                    </span>
                    {item.seller && <span>Seller: {item.seller}</span>}
                    {item.notes && <span>{item.notes}</span>}
                  </div>
                </div>
                <div className="record-actions">
                  <span
                    className={`badge ${
                      item.priority === 'High'
                        ? 'badge-danger'
                        : item.priority === 'Medium'
                          ? 'badge-warning'
                          : 'badge-primary'
                    }`}
                  >
                    {item.priority}
                  </span>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={onStartCompare}
                  >
                    <ArrowLeftRight size={14} />
                    <span>Compare</span>
                  </button>
                  <button
                    type="button"
                    className="btn btn-danger-soft btn-sm"
                    aria-label={`Remove ${item.name}`}
                    onClick={() => onDeleteItem(item.id)}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
