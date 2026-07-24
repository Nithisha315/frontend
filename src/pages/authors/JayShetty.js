import { Link } from "react-router-dom";

function JayShetty() {
  return (
    <div>
      <h1>Jay Shetty</h1>

      <h3>Country: United Kingdom</h3>

      <h3>Famous Books: Think Like a Monk</h3>

      <p>
        Jay Shetty is a motivational speaker, podcast host, and bestselling
        author who shares practical wisdom for living a happier and more
        purposeful life.
      </p>

      <Link to="/authors">Back to Authors</Link>
    </div>
  );
}

export default JayShetty;