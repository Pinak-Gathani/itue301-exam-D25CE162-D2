import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
export default function AgentPanel() {
  const {token}=useAuth(); const [hubs,setHubs]=useState([]); const [error,setError]=useState("");
  useEffect(()=>{fetch(`${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/v1/hubs`,{headers:{Authorization:`Bearer ${token}`}}).then(r=>r.json()).then(d=>setHubs(d.hubs||d.data||[])).catch(()=>setError("Unable to load hubs"));},[]);
  return <main className="page"><h1>Agent panel</h1>{error&&<p className="error">{error}</p>}{hubs.map(h=><p key={h._id}>{h.name} — {h.city} — {h.isOperational?"Operational":"Closed"}</p>)}</main>;
}
