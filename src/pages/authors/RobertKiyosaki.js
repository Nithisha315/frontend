import { Link } from "react-router-dom";

function RobertKiyosaki() {
  return (
    <div>
      <h1>Robert Kiyosaki</h1>

      <h3>Country: USA</h3>

      <h3>Famous Books: Rich Dad Poor Dad</h3>

      <p>
        Robert Kiyosaki is an entrepreneur and author who teaches financial
        education, investing, and wealth creation.
      </p>

      <Link to="/authors">Back to Authors</Link>
    </div>
  );
}

export default RobertKiyosaki;