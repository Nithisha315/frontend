import { Link } from "react-router-dom";

function PauloCoelho() {
  return (
    <div>
      <h1>Paulo Coelho</h1>

      <h3>Country: Brazil</h3>

      <h3>Famous Books: The Alchemist, Brida</h3>

      <p>
        Paulo Coelho is a Brazilian novelist whose inspirational books
        have been translated into dozens of languages worldwide.
      </p>

      <Link to="/authors">Back to Authors</Link>
    </div>
  );
}

export default PauloCoelho;