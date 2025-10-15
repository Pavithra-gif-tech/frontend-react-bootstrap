import React, { useEffect, useState } from 'react';
import TaskList from './TaskList';

export default function Dashboard({ user, setUser }){
  const [profile, setProfile] = useState(user);
  const [token, setToken] = useState(localStorage.getItem('token'));

  const logout = ()=> {
    localStorage.removeItem('token');
    setUser(null);
  };

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3>Welcome, {profile.name}</h3>
        <div>
          <button className="btn btn-outline-secondary me-2">Profile</button>
          <button className="btn btn-danger" onClick={logout}>Logout</button>
        </div>
      </div>
      <TaskList token={token} />
    </div>
  );
}
