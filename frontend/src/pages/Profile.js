import React, { useState } from 'react';
import { signup, login } from '../api';

export default function Profile(){
  const [name,setName]=useState(''); const [email,setEmail]=useState(''); const [password,setPassword]=useState('');

  async function onSignup(e){
    e.preventDefault();
    const r = await signup(name,email,password);
    if (r.token) {
      localStorage.setItem('token', r.token);
      alert('Signed up and logged in');
    } else {
      alert('Signup error: ' + JSON.stringify(r));
    }
  }

  async function onLogin(e){
    e.preventDefault();
    const r = await login(email,password);
    if (r.token) {
      localStorage.setItem('token', r.token);
      alert('Logged in');
    } else {
      alert('Login error: ' + JSON.stringify(r));
    }
  }

  return (
    <div>
      <h2>Profile / Auth</h2>
      <form onSubmit={onSignup} className="mb-3">
        <input value={name} onChange={e=>setName(e.target.value)} className="form-control mb-2" placeholder="Name" required />
        <input value={email} onChange={e=>setEmail(e.target.value)} className="form-control mb-2" placeholder="Email" required />
        <input value={password} onChange={e=>setPassword(e.target.value)} className="form-control mb-2" placeholder="Password" type="password" required />
        <button className="btn btn-success me-2" type="submit">Sign up</button>
        <button className="btn btn-primary" onClick={onLogin}>Login</button>
      </form>
      <p>Signed-in token: <code>{localStorage.getItem('token') || 'none'}</code></p>
    </div>
  );
}
