import React, {useEffect, useState} from 'react';

const API = 'http://localhost:5000/api';

export default function Dashboard(){
  const [tasks,setTasks] = useState([]);

  const fetchTasks = async ()=>{
    const res = await fetch(API+'/tasks',{
      headers:{Authorization:localStorage.getItem('token')}
    });
    const data = await res.json();
    setTasks(data);
  };

  useEffect(()=>{fetchTasks();},[]);

  return (
    <div>
      <h1>Tasks</h1>
      {tasks.map(t=>(<p key={t._id}>{t.title} - {t.status}</p>))}
    </div>
  );
}