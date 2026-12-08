import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <Link to="/">Home</Link>
      {" | "}
      <Link to="/about">About us</Link>
      {" | "}
      <Link to="/login">Login</Link>
      {" | "}
      <Link to="/signup">Sign Up</Link>
      <Link to="/dashboard">
  <button>Dashboard</button>
</Link>
    </nav>
  );
}

export default Navbar;