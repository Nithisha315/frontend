import { Link } from "react-router-dom";

function HectorGarcia() {
  return (
    <div>
      <h1>Hector Garcia</h1>

      <h3>Country: Spain</h3>

      <h3>Famous Books: Ikigai</h3>

      <p>
        Hector Garcia is a Spanish author who writes about Japanese culture,
        happiness, and living a meaningful life.
      </p>

      <Link to="/authors">Back to Authors</Link>
    </div>
  );
}

export default HectorGarcia;