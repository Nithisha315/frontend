import { Link } from "react-router-dom";

function Home() {
  return (
    <div align="center">
      <h1>Online Book Store</h1>

      <h3>Welcome to our bookstore!</h3>

      <Link to="/books">Books</Link>
      <br /><br />

      <Link to="/authors">Authors</Link>
      <br /><br />

      <Link to="/about">About</Link>

    </div>
  );
}

export default Home;