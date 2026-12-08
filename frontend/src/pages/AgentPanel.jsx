
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000";
const stages = ["booked", "in-transit", "out-for-delivery", "delivered"];

export default function AgentPanel() {
  const { token } = useAuth();
  const [hubs, setHubs] = useState([]);
  const [parcels, setParcels] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");

  const headers = { Authorization: `Bearer ${token}`, "Content-Type": "application/json" };

  const loadData = async () => {
    try {
      setLoading(true);
      setError("");
      const [h, p] = await Promise.all([
        fetch(`${API}/api/v1/hubs`, { headers }),
        fetch(`${API}/api/v1/parcels/agent`, { headers })
      ]);
      const hd = await h.json();
      const pd = await p.json();
      if (!h.ok || !p.ok) throw new Error(hd.message || pd.message || "Unable to load dashboard");
      setHubs(hd.hubs || []);
      setParcels(pd.parcels || []);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) loadData();
  }, [token]);

  const updateStatus = async (parcel) => {
    const next = stages[stages.indexOf(parcel.status) + 1];
    if (!next) return;
    try {
      setBusy(parcel._id);
      const res = await fetch(`${API}/api/v1/parcels/${parcel._id}/status`, {
        method: "PATCH",
        headers,
        body: JSON.stringify({ status: next })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Status update failed");
      setParcels(old => old.map(p => p._id === parcel._id ? data.parcel : p));
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy("");
    }
  };

  const toggleHub = async (hub) => {
    try {
      setBusy(hub._id);
      const res = await fetch(`${API}/api/v1/hubs/${hub._id}`, {
        method: "PATCH", headers
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Hub update failed");
      setHubs(old => old.map(h => h._id === hub._id ? data.hub : h));
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy("");
    }
  };

  const filtered = parcels.filter(p =>
    (filter === "all" || p.status === filter) &&
    `${p.trackingId} ${p.destinationCity}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="page agent-page">
      <div className="agent-heading">
        <div>
          <span className="agent-eyebrow">SWIFTPARCEL OPERATIONS</span>
          <h1>Agent Dashboard</h1>
          <p>Manage shipments, delivery progress and hub operations.</p>
        </div>
        <button onClick={loadData} disabled={loading}>↻ Refresh</button>
      </div>

      <section className="agent-stats">
        <div className="agent-stat"><span>Active Parcels</span><h2>{parcels.length}</h2><small>Shipments in progress</small></div>
        <div className="agent-stat"><span>Operational Hubs</span><h2 className="stat-green">{hubs.filter(h => h.isOperational).length}</h2><small>Available hubs</small></div>
        <div className="agent-stat"><span>Out for Delivery</span><h2 className="stat-red">{parcels.filter(p => p.status === "out-for-delivery").length}</h2><small>Awaiting delivery</small></div>
      </section>

      {error && <p className="error">{error}</p>}

      <section className="agent-section">
        <div className="agent-section-head">
          <div><h2>Parcel Management</h2><p>Search shipments and update their delivery status.</p></div>
          <input className="agent-search" placeholder="Search tracking ID or city..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>

        <div className="agent-filters">
          <label>Filter status</label>
          <select value={filter} onChange={e => setFilter(e.target.value)}>
            <option value="all">All active parcels</option>
            {stages.map(s => <option key={s} value={s}>{s.replaceAll("-", " ")}</option>)}
          </select>
        </div>

        {loading ? <p className="agent-message">Loading shipments...</p> :
          filtered.length === 0 ? <p className="agent-message">No parcels found.</p> :
          <div className="agent-table-wrap">
            <table className="agent-table">
              <thead><tr><th>Tracking ID</th><th>Destination</th><th>Weight</th><th>Service</th><th>Charge</th><th>Status</th><th>Action</th></tr></thead>
              <tbody>
                {filtered.map(p => {
                  const next = stages[stages.indexOf(p.status) + 1];
                  return <tr key={p._id}>
                    <td><strong>{p.trackingId}</strong></td>
                    <td>{p.destinationCity}</td>
                    <td>{p.weightKg} kg</td>
                    <td>{p.serviceType}</td>
                    <td>₹{p.charge}</td>
                    <td><span className="status">{p.status}</span></td>
                    <td>
                      {next ? <button className="small" disabled={busy === p._id} onClick={() => updateStatus(p)}>
                        {busy === p._id ? "Updating..." : `→ ${next}`}
                      </button> : "Completed"}
                    </td>
                  </tr>;
                })}
              </tbody>
            </table>
          </div>
        }
      </section>

      <section className="agent-section agent-hubs-section">
        <div className="agent-section-head">
          <div><h2>Delivery Hubs</h2><p>Manage hub availability.</p></div>
        </div>
        <div className="agent-hub-grid">
          {hubs.map(h => <article className="agent-hub-card" key={h._id}>
            <div className="hub-card-top">
              <span className="hub-icon">⌖</span>
              <span className={h.isOperational ? "hub-active" : "hub-closed"}>{h.isOperational ? "Operational" : "Closed"}</span>
            </div>
            <h3>{h.name}</h3>
            <p className="hub-location">{h.city}</p>
            <p className="hub-pincode">Pincode: {h.pincode}</p>
            <button className={h.isOperational ? "hub-close-btn" : "hub-open-btn"} disabled={busy === h._id} onClick={() => toggleHub(h)}>
              {busy === h._id ? "Updating..." : h.isOperational ? "Close Hub" : "Open Hub"}
            </button>
          </article>)}
        </div>
      </section>
    </main>
  );
}
