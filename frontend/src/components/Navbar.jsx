import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { customer, token, logout } = useAuth();
  const navigate = useNavigate();
  return <nav className="nav">
    <Link className="brand" to="/">SwiftParcel</Link>
    <div className="navlinks">
      {token && <><Link to="/book">Book Parcel</Link><Link to="/my-parcels">My Parcels</Link>
      {customer?.role === "agent" && <Link to="/agent">Agent Panel</Link>}</>}
      {token ? <button className="small" onClick={() => { logout(); navigate("/"); }}>Logout</button> : <Link to="/">Login</Link>}
    </div>
  </nav>;
}
