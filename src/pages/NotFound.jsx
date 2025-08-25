import { Link } from "react-router-dom";
import "../components/ui.css";

export default function NotFound(){
  return (
    <div className="card">
      <h3>Page not found</h3>
      <Link to="/" className="btn">Go Home</Link>
    </div>
  );
}
