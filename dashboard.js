import { useEffect, useContext, useState } from 'react'; import { AuthContext } from '../context/AuthContext';
import io from 'socket.io-client';
let socket;
export default function Dashboard(){ const { user } = useContext(AuthContext); const [notes,setNotes]=useState([]);
useEffect(()=>{
  socket = io(process.env.NEXT_PUBLIC_SOCKET_URL || window.location.origin);
  socket.on('connect', ()=>console.log('socket connected'));
  socket.on('notification', n => setNotes(s => [n, ...s]));
  return ()=>{ socket.disconnect(); };
},[]);
if(!user) return <div className='container'>Please sign in</div>;
return (<main className='container'><h1>Welcome {user.name}</h1><h2>Notifications</h2><ul>{notes.map((n,i)=>(<li key={i}>{n.title}: {n.body}</li>))}</ul></main>);
}
