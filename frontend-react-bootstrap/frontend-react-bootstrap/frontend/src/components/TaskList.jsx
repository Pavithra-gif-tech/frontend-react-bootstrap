import React, { useEffect, useState } from 'react';
import api from '../api';

export default function TaskList({ token }){
  const [tasks, setTasks] = useState([]);
  const [q, setQ] = useState('');
  const [title, setTitle] = useState('');

  const fetchTasks = async () => {
    const data = await api('/api/tasks?q='+encodeURIComponent(q),'GET',null,token);
    setTasks(data);
  };

  useEffect(()=>{ if (token) fetchTasks(); },[q, token]);

  const add = async (e) => {
    e.preventDefault();
    if (!title) return;
    await api('/api/tasks','POST',{ title }, token);
    setTitle('');
    fetchTasks();
  };

  const toggle = async (id, completed) => {
    await api('/api/tasks/'+id,'PUT',{ completed: !completed }, token);
    fetchTasks();
  };

  const remove = async (id) => {
    await api('/api/tasks/'+id,'DELETE', null, token);
    fetchTasks();
  };

  return (
    <div>
      <form className="d-flex mb-3" onSubmit={add}>
        <input className="form-control me-2" placeholder="Search title..." value={q} onChange={e=>setQ(e.target.value)} />
        <input className="form-control me-2" placeholder="New task title" value={title} onChange={e=>setTitle(e.target.value)} />
        <button className="btn btn-primary">Add</button>
      </form>

      <ul className="list-group">
        {tasks.map(t => (
          <li key={t._id} className="list-group-item d-flex justify-content-between align-items-center">
            <div>
              <input type="checkbox" checked={t.completed} onChange={()=>toggle(t._id, t.completed)} className="me-2" />
              <strong>{t.title}</strong>
              <div className="small text-muted">{t.description}</div>
            </div>
            <button className="btn btn-sm btn-danger" onClick={()=>remove(t._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
