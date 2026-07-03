import { Link } from "react-router-dom";
import { FiPenTool, FiPlusCircle } from "react-icons/fi";
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav>
      <div className="container navbar_inner">
        {/* Logo - Clicking goes back to the HomePage */}
        <Link to="/" className="navbar_brand">
          <FiPenTool />
          <span>
            LH<strong>Blog</strong>
          </span>
        </Link>
        {/*Right side: write a Post button */}
        <Link to="/new" className="btn btn-priimary">
          <FiPlusCircle />
          Write a Post
        </Link>
      </div>
    </nav>
  );
}
