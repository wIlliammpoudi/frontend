import { Link } from "react-router";

export default function Notes() {
  return (
    <div>
      <h1>Notes Page</h1>
      <Link to={'/notes/1'}>/notes/1</Link>
    </div>
  );
}
