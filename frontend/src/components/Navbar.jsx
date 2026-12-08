
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { customer, token, logout } = useAuth();
  const navigate = useNavigate();

  const isAgent = customer?.role === "agent";

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="nav">
      <Link className="brand" to={isAgent ? "/agent" : "/"}>
        SwiftParcel
      </Link>

      <div className="navlinks">
        {token && (
          isAgent ? (
            <Link to="/agent" className="nav-active">
              Agent Dashboard
            </Link>
          ) : (
            <>
              <Link to="/book">Book Parcel</Link>
              <Link to="/my-parcels">My Parcels</Link>
            </>
          )
        )}

        {token ? (
          <button className="small" onClick={handleLogout}>
            Logout
          </button>
        ) : (
          <Link to="/">Login</Link>
        )}
      </div>
    </nav>
  );
}
