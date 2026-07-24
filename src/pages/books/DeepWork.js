import { Link } from "react-router-dom";

function DeepWork() {
  return (
    <div>
      <h1>Deep Work</h1>

      <h3>Author: Cal Newport</h3>

      <h3>Genre: Productivity</h3>

      <p>
        Learn how focused, distraction-free work can help you achieve
        greater success in less time.
      </p>

      <Link to="/books">Back to Books</Link>

      <br /><br />

      <Link to="/books/ikigai">← Previous</Link>

      {" | "}

      <Link to="/books/think-like-a-monk">Next →</Link>
    </div>
  );
}

export default DeepWork;