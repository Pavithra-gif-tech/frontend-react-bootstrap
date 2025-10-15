import React, { useState } from 'react';
import LoginForm from './components/LoginForm';
import SignupForm from './components/SignupForm';
import Dashboard from './components/Dashboard';

export default function App(){
  const [user, setUser] = useState(null);
  if (!user) {
    return (
      <div className="container py-5">
        <h1 className="mb-4">Frontend Developer Task - Demo</h1>
        <div className="row">
          <div className="col-md-6"><LoginForm setUser={setUser} /></div>
          <div className="col-md-6"><SignupForm setUser={setUser} /></div>
        </div>
      </div>
    );
  }
  return <Dashboard user={user} setUser={setUser} />;
}
