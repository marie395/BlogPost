import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer_inner">
        <p className="footer_copy">
          &copy;{new Date().getFullYear()} LHBlog &mdash; LocalHost Academy
          &bull; Rooswell T
        </p>
        <p className="footer_tagline">
          <em>Purpose. Passion. Impact.</em>
        </p>
      </div>
    </footer>
  );
}
