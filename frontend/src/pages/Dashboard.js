import React, { useState, useEffect } from 'react';
import { getItems, createItem } from '../api';

export default function Dashboard(){
  const [items, setItems] = useState([]);
  const [title, setTitle] = useState('');
  const token = localStorage.getItem('token');

  useEffect(()=>{ getItems().then(setItems).catch(()=>{}); },[]);

  async function onCreate(e){
    e.preventDefault();
    if (!token) return alert('Login required');
    const data = await createItem(token, { title, description: 'Created from frontend' });
    if (data.id) {
      setItems(prev => [data, ...prev]);
      setTitle('');
    } else {
      alert('Failed: ' + (data.error || JSON.stringify(data)));
    }
  }

  return (
    <div>
      <h2>Dashboard (CRUD demo)</h2>
      <form onSubmit={onCreate} className="mb-3">
        <input value={title} onChange={e=>setTitle(e.target.value)} className="form-control" placeholder="Item title" required />
        <button className="btn btn-primary mt-2">Create</button>
      </form>
      <ul className="list-group">
        {items.map(i=> <li key={i.id} className="list-group-item">{i.title}</li>)}
      </ul>
    </div>
  );
}
