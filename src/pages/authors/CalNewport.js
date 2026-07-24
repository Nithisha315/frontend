import { Link } from "react-router-dom";

function CalNewport() {
  return (
    <div>
      <h1>Cal Newport</h1>

      <h3>Country: USA</h3>

      <h3>Famous Books: Deep Work, Digital Minimalism</h3>

      <p>
        Cal Newport is a computer science professor and author who focuses
        on productivity, focus, and meaningful work.
      </p>

      <Link to="/authors">Back to Authors</Link>
    </div>
  );
}

export default CalNewport;