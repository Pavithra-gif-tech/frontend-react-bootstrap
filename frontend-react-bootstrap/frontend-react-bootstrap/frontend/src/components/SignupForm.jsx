import React, { useState } from 'react';
import api from '../api';

export default function SignupForm({ setUser }){
  const [name,setName]=useState(''), [email,setEmail]=useState(''), [password,setPassword]=useState(''), [err,setErr]=useState('');
  const submit=async(e)=>{
    e.preventDefault();
    setErr('');
    try{
      const data = await api('/api/auth/register','POST',{ name, email, password });
      const login = await api('/api/auth/login','POST',{ email, password });
      localStorage.setItem('token', login.token);
      setUser(login.user);
    }catch(err){
      setErr(err.message);
    }
  };
  return (
    <form onSubmit={submit} className="p-3 border rounded">
      <h4>Sign up</h4>
      {err && <div className="alert alert-danger">{err}</div>}
      <input className="form-control mb-2" placeholder="Name" value={name} onChange={e=>setName(e.target.value)} />
      <input className="form-control mb-2" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
      <input type="password" className="form-control mb-2" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
      <button className="btn btn-success">Register</button>
    </form>
  );
}
