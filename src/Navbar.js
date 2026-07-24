import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <ul style={{ display: "flex", gap: "20px", listStyle: "none" }}>
        <li><Link to="/">Home</Link></li>
        
        <li><Link to="/">About</Link></li>
        <li><Link to="/">Contact</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;