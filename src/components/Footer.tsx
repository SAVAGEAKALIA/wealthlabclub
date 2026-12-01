import { Link } from "react-router-dom";
import { STANDALONE_COURSES, TRIFECTA_NAME, TRIFECTA_PATH } from "../offers";
import { WealthLabLogo } from "./WealthLabLogo";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="store-wrap site-footer-grid">
        <div className="footer-brand">
          <Link className="site-brand" to="/">
            <span className="site-brand-mark" aria-hidden="true"><WealthLabLogo /></span>
            Wealth Lab Club
          </Link>
          <p>Courses on crypto, chart reading, futures and options.</p>
          <div className="footer-social">
            <a href="https://x.com/wealthlabclub" target="_blank" rel="noopener noreferrer">Follow on X</a>
            <a href="https://realerose.substack.com/" target="_blank" rel="noopener noreferrer">Newsletter</a>
          </div>
        </div>
        <nav aria-label="Footer courses">
          <h2>Courses</h2>
          <ul>
            {STANDALONE_COURSES.map((course) => (
              <li key={course.path}><Link to={course.path}>{course.name}</Link></li>
            ))}
            <li><Link to={TRIFECTA_PATH}>{TRIFECTA_NAME}</Link></li>
          </ul>
        </nav>
        <nav aria-label="Company">
          <h2>Wealth Lab Club</h2>
          <ul>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/privacy">Privacy policy</Link></li>
            <li><Link to="/refund">Refund policy</Link></li>
          </ul>
        </nav>
        <p className="site-copyright">© {new Date().getFullYear()} Wealth Lab Club. All rights reserved.</p>
      </div>
    </footer>
  );
}
