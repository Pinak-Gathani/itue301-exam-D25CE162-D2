import { useEffect, useMemo, useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function BookParcel() {
  const { token } = useAuth(); const [hubs, setHubs] = useState([]);
  const [originHubId, setOriginHubId] = useState(""); const [destinationCity, setDestinationCity] = useState("");
  const [weightKg, setWeightKg] = useState("1"); const [serviceType, setServiceType] = useState("standard");
  const [message, setMessage] = useState(""); const [error, setError] = useState("");
  const charge = useMemo(() => Math.round((50 + 20 * Number(weightKg || 0)) * (serviceType === "express" ? 1.5 : 1)), [weightKg, serviceType]);
  useEffect(() => { fetch(`${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/v1/hubs`).then(r=>r.json()).then(d=>setHubs(d.hubs || d.data || [])).catch(()=>setError("Unable to load hubs")); }, []);
  async function submit(e) {
    e.preventDefault(); setMessage(""); setError("");
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/v1/parcels`, {
        method:"POST", headers:{"Content-Type":"application/json", Authorization:`Bearer ${token}`},
        body:JSON.stringify({ originHubId, destinationCity, weightKg:Number(weightKg), serviceType })
      });
      const data=await res.json(); if(!res.ok) throw new Error(data.message || "Booking failed");
      setMessage(`Parcel booked. Tracking ID: ${data.parcel?.trackingId || data.trackingId || "See My Parcels"}`);
    } catch(err) { setError(err.message); }
  }
  return <main className="page narrow"><h1>Book a parcel</h1><form className="panel" onSubmit={submit}>
    <label>Origin hub<select required value={originHubId} onChange={e=>setOriginHubId(e.target.value)}><option value="">Select hub</option>{hubs.filter(h=>h.isOperational !== false).map(h=><option key={h._id} value={h._id}>{h.name} - {h.city}</option>)}</select></label>
    <label>Destination city<input required value={destinationCity} onChange={e=>setDestinationCity(e.target.value)} /></label>
    <label>Weight (kg)<input type="number" min="0.1" max="30" step="0.1" required value={weightKg} onChange={e=>setWeightKg(e.target.value)} /></label>
    <label>Service<select value={serviceType} onChange={e=>setServiceType(e.target.value)}><option value="standard">Standard</option><option value="express">Express</option></select></label>
    <p className="estimate">Estimated charge: <b>₹{charge}</b></p>{error && <p className="error">{error}</p>}{message && <p className="success">{message}</p>}<button>Book parcel</button>
  </form></main>;
}
