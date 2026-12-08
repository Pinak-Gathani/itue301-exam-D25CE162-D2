import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ParcelCard from "../components/ParcelCard";
import { useAuth } from "../context/AuthContext";

export default function MyParcels() {
  const { token, logout } = useAuth(); const navigate=useNavigate();
  const [parcels,setParcels]=useState([]); const [loading,setLoading]=useState(true); const [error,setError]=useState("");
  const [filter,setFilter]=useState("all");
  async function load() {
    setLoading(true); setError("");
    try {
      const res=await fetch(`${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/v1/parcels/my`,{headers:{Authorization:`Bearer ${token}`}});
      if(res.status===401){logout();navigate("/",{replace:true});return;}
      if(!res.ok) throw new Error();
      const data=await res.json(); setParcels(data.parcels || data.data || []);
    } catch { setError("Unable to load your parcels. Please try again."); } finally { setLoading(false); }
  }
  useEffect(()=>{load();},[]);
  async function cancel(trackingId) {
    const parcel=parcels.find(p=>p.trackingId===trackingId); if(!parcel) return;
    try {
      const res=await fetch(`${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/v1/parcels/${parcel._id}/cancel`,{method:"PATCH",headers:{Authorization:`Bearer ${token}`}});
      const data=await res.json(); if(!res.ok) throw new Error(data.message || "Cancel failed");
      const updated=data.parcel || data.data || data; setParcels(old=>old.map(p=>p._id===parcel._id?updated:p));
    } catch(e) { setError(e.message); }
  }
  const visible=filter==="all"?parcels:parcels.filter(p=>p.status===filter);
  return <main className="page"><h1>My parcels</h1><label className="filter">Filter by status <select value={filter} onChange={e=>setFilter(e.target.value)}><option value="all">All</option>{["booked","in-transit","out-for-delivery","delivered","cancelled"].map(s=><option key={s}>{s}</option>)}</select></label>
    {loading?<p>Loading parcels...</p>:error?<p className="error">{error}</p>:visible.length===0?<p>No parcels found.</p>:<div className="cards">{visible.map(p=><ParcelCard key={p._id} {...p} onCancel={cancel}/>)}</div>}
  </main>;
}
