import React, { useEffect, useState } from 'react';
import { getItems } from '../api';

export default function Home(){
  const [items, setItems] = useState([]);
  useEffect(()=>{ getItems().then(setItems).catch(()=>{}); },[]);
  return (
    <div>
      <h1>Welcome — Cognifyz Fullstack Demo</h1>
      <p>This demo covers all internship tasks (server-side forms, React frontend, API, MySQL, auth).</p>
      <h3>Public Items</h3>
      <ul className="list-group">
        {items && items.map(i=> <li key={i.id} className="list-group-item">{i.title} — {i.description}</li>)}
      </ul>
    </div>
  );
}
