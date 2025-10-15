import React, { useState } from 'react';
import api from '../api';

export default function LoginForm({ setUser }){
  const [email,setEmail]=useState(''), [password,setPassword]=useState(''), [err,setErr]=useState('');
  const submit=async(e)=>{
    e.preventDefault();
    setErr('');
    try{
      const data = await api('/api/auth/login','POST',{ email, password });
      localStorage.setItem('token', data.token);
      setUser(data.user);
    }catch(err){
      setErr(err.message);
    }
  };
  return (
    <form onSubmit={submit} className="p-3 border rounded">
      <h4>Login</h4>
      {err && <div className="alert alert-danger">{err}</div>}
      <input className="form-control mb-2" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
      <input type="password" className="form-control mb-2" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
      <button className="btn btn-primary">Login</button>
    </form>
  );
}
