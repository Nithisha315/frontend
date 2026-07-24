import { Link } from "react-router-dom";

function ThinkLikeAMonk() {
  return (
    <div>
      <h1>Think Like a Monk</h1>

      <h3>Author: Jay Shetty</h3>

      <h3>Genre: Self Help</h3>

      <p>
        Jay Shetty shares timeless wisdom from his life as a monk to help
        readers overcome stress, find purpose, and live peacefully.
      </p>

      <Link to="/books">Back to Books</Link>

      <br /><br />

      <Link to="/books/deep-work">← Previous</Link>

      {" | "}

      <Link to="/books/atomic-habits">Next →</Link>
    </div>
  );
}

export default ThinkLikeAMonk;