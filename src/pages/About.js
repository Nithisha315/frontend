import { Link } from "react-router-dom";

function About() {
  return (
    <div>

      <h1>About Book Store</h1>

      <p>
        This bookstore provides motivational and self-help books from
        world-famous authors.
      </p>

      <Link to="/">Home</Link>

      <br /><br />

      <Link to="/books">Books</Link>

    </div>
  );
}

export default About;