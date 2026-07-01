import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");

    navigate("/login");
  };

  return (
    <nav className="navbar">
      <h2>Poll Dashboard</h2>

      <div className="nav-links">
        <Link to="/">Dashboard</Link>

        <Link to="/polls">
          Polls
        </Link>

        {user ? (
          <>

          <Link to="/create">
            Create Poll
          </Link>

            <span>
              {user.name}
            </span>

            <span>
              {user.email}
            </span>

            <Link to="/profile">
              Profile
            </Link>

            <button
              onClick={handleLogout}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">
              Login
            </Link>

            <Link to="/register">
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;