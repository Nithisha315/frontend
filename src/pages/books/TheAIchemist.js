import { Link } from "react-router-dom";

function TheAlchemist() {
  return (
    <div>
      <h1>The Alchemist</h1>

      <h3>Author: Paulo Coelho</h3>

      <h3>Genre: Fiction</h3>

      <p>
        A young shepherd named Santiago travels in search of treasure and
        discovers the importance of following his dreams.
      </p>

      <Link to="/books">Back to Books</Link>

      <br /><br />

      <Link to="/books/atomic-habits">← Previous</Link>

      {" | "}

      <Link to="/books/rich-dad-poor-dad">Next →</Link>
    </div>
  );
}

export default TheAlchemist;