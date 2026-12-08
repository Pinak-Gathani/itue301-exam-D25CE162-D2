const colors = { booked: "#2563eb", "in-transit": "#d97706", "out-for-delivery": "#7c3aed", delivered: "#16a34a", cancelled: "#dc2626" };
export default function ParcelCard({ trackingId, destinationCity, weightKg, serviceType, status, charge, onCancel }) {
  return <article className="parcel-card">
    <div className="card-top"><strong>{trackingId}</strong><span className="status" style={{ color: colors[status] || "#333" }}>{status}</span></div>
    <p><b>Destination:</b> {destinationCity}</p>
    <p><b>Weight:</b> {weightKg} kg</p>
    <p><b>Service:</b> {serviceType} {serviceType === "express" && <span className="express">EXPRESS</span>}</p>
    <p><b>Charge:</b> ₹{charge}</p>
    {status === "booked" && <button className="danger" onClick={() => onCancel?.(trackingId)}>Cancel parcel</button>}
  </article>;
}
