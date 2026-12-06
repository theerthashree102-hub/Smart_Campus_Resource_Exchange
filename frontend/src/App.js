import React, { useEffect, useState } from 'react';

const API = 'http://localhost:5000/api/items';
const emptyForm = {
  title: '', description: '', category: 'Books', condition: 'Good',
  exchangeType: 'Lend', ownerName: '', contactEmail: '', available: true
};

export default function App() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  async function loadItems() {
    try {
      const params = new URLSearchParams();
      if (search) params.set('search', search);
      if (category) params.set('category', category);
      const response = await fetch(`${API}?${params}`);
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Could not load items');
      setItems(data.items || []);
    } catch (err) {
      setMessage(`${err.message}. Check that MongoDB and the backend are running.`);
    }
  }

  useEffect(() => { loadItems(); }, [search, category]);

  function change(e) {
    const { name, value, type, checked } = e.target;
    setForm(current => ({ ...current, [name]: type === 'checkbox' ? checked : value }));
  }

  async function submit(e) {
    e.preventDefault();
    setBusy(true); setMessage('');
    try {
      const response = await fetch(editingId ? `${API}/${editingId}` : API, {
        method: editingId ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Request failed');
      setMessage(editingId ? 'Listing updated.' : 'Listing created.');
      setForm(emptyForm); setEditingId(null); await loadItems();
    } catch (err) { setMessage(err.message); }
    finally { setBusy(false); }
  }

  function edit(item) {
    setEditingId(item._id);
    setForm({
      title: item.title, description: item.description, category: item.category,
      condition: item.condition, exchangeType: item.exchangeType,
      ownerName: item.ownerName, contactEmail: item.contactEmail, available: item.available
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function remove(id) {
    if (!window.confirm('Delete this listing permanently?')) return;
    try {
      const response = await fetch(`${API}/${id}`, { method: 'DELETE' });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Delete failed');
      setMessage('Listing deleted.'); await loadItems();
    } catch (err) { setMessage(err.message); }
  }

  async function toggleAvailability(item) {
    try {
      const response = await fetch(`${API}/${item._id}`, {
        method: 'PATCH', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ available: !item.available })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Update failed');
      setMessage('Availability changed.'); await loadItems();
    } catch (err) { setMessage(err.message); }
  }

  return <main className="page">
    <header className="hero">
      <div className="eyebrow">SHARE MORE · WASTE LESS</div>
      <h1>Campus Resource Exchange</h1>
      <p>A student-powered place to lend, donate, and exchange useful campus essentials.</p>
      <div className="stats"><span><b>{items.length}</b> listed resources</span><span><b>{items.filter(x => x.available).length}</b> available now</span></div>
    </header>

    {message && <div className="notice" role="status">{message}<button onClick={() => setMessage('')}>×</button></div>}

    <section className="panel">
      <div className="section-heading"><div><span className="eyebrow">CONTRIBUTE</span><h2>{editingId ? 'Update a listing' : 'Add a resource'}</h2></div><span className="tag">POST / PUT</span></div>
      <form onSubmit={submit} className="form-grid">
        <label>Item title<input name="title" value={form.title} onChange={change} placeholder="e.g. Scientific calculator" required maxLength="100"/></label>
        <label>Category<select name="category" value={form.category} onChange={change}>{['Books','Electronics','Lab Equipment','Sports','Clothing','Other'].map(x => <option key={x}>{x}</option>)}</select></label>
        <label className="wide">Description<textarea name="description" value={form.description} onChange={change} placeholder="Describe the item and how it can be collected..." required rows="3"/></label>
        <label>Condition<select name="condition" value={form.condition} onChange={change}>{['New','Good','Fair'].map(x => <option key={x}>{x}</option>)}</select></label>
        <label>Offer type<select name="exchangeType" value={form.exchangeType} onChange={change}>{['Lend','Donate','Exchange'].map(x => <option key={x}>{x}</option>)}</select></label>
        <label>Your name<input name="ownerName" value={form.ownerName} onChange={change} required placeholder="Student name"/></label>
        <label>Contact email<input type="email" name="contactEmail" value={form.contactEmail} onChange={change} required placeholder="you@example.com"/></label>
        <label className="check"><input type="checkbox" name="available" checked={form.available} onChange={change}/> Available for students</label>
        <div className="actions wide"><button className="primary" disabled={busy}>{busy ? 'Saving...' : editingId ? 'Save changes' : 'Publish listing'}</button>{editingId && <button type="button" className="secondary" onClick={() => {setEditingId(null);setForm(emptyForm);}}>Cancel edit</button>}</div>
      </form>
    </section>

    <section className="list-section">
      <div className="section-heading"><div><span className="eyebrow">DISCOVER</span><h2>Available resources</h2></div><span className="tag">GET / PATCH / DELETE</span></div>
      <div className="filters"><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by item title..."/><select value={category} onChange={e => setCategory(e.target.value)}><option value="">All categories</option>{['Books','Electronics','Lab Equipment','Sports','Clothing','Other'].map(x => <option key={x}>{x}</option>)}</select><button className="secondary" onClick={loadItems}>Refresh</button></div>
      {items.length === 0 ? <div className="empty"><div className="empty-icon">↗</div><h3>No resources found</h3><p>Publish the first item or change your search filters.</p></div> :
        <div className="cards">{items.map(item => <article className="item-card" key={item._id}>
          <div className="card-top"><span className="category">{item.category}</span><span className={item.available ? 'available' : 'unavailable'}>{item.available ? 'Available' : 'Not available'}</span></div>
          <h3>{item.title}</h3><p className="description">{item.description}</p>
          <div className="meta"><span>{item.exchangeType}</span><span>{item.condition} condition</span></div>
          <div className="owner"><div className="avatar">{item.ownerName?.charAt(0).toUpperCase()}</div><div><b>{item.ownerName}</b><small>{item.contactEmail}</small></div></div>
          <div className="card-actions"><button className="secondary" onClick={() => edit(item)}>Edit</button><button className="secondary" onClick={() => toggleAvailability(item)}>Toggle availability</button><button className="danger" onClick={() => remove(item._id)}>Delete</button></div>
        </article>)}</div>}
    </section>
    <footer>SMART CAMPUS RESOURCE EXCHANGE <span>Built with React · Express · MongoDB</span></footer>
  </main>;
}
