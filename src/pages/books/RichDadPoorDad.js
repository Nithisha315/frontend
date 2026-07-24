import { Link } from "react-router-dom";

function RichDadPoorDad() {
  return (
    <div>
      <h1>Rich Dad Poor Dad</h1>

      <h3>Author: Robert Kiyosaki</h3>

      <h3>Genre: Personal Finance</h3>

      <p>
        A bestselling book that teaches financial literacy, investing,
        and building wealth through smart money management.
      </p>

      <Link to="/books">Back to Books</Link>

      <br /><br />

      <Link to="/books/the-alchemist">← Previous</Link>

      {" | "}

      <Link to="/books/ikigai">Next →</Link>
    </div>
  );
}

export default RichDadPoorDad;