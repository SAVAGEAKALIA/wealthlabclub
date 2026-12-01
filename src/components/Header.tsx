import { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { COURSE_COMPARISON_PATH, TRIFECTA_NAME, TRIFECTA_PATH } from "../offers";
import { WealthLabLogo } from "./WealthLabLogo";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    function closeOutside(event: PointerEvent) {
      if (event.target instanceof Node && !header.current?.contains(event.target)) setMenuOpen(false);
    }

    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [menuOpen]);

  return (
    <header
      className="site-header"
      ref={header}
      onKeyDown={(event) => {
        if (event.key === "Escape" && menuOpen) {
          setMenuOpen(false);
          menuButton.current?.focus();
        }
      }}
    >
      <div className="store-wrap site-nav">
        <Link className="site-brand" to="/" onClick={() => setMenuOpen(false)}>
          <span className="site-brand-mark" aria-hidden="true"><WealthLabLogo /></span>
          Wealth Lab Club
        </Link>
        <button
          className="mobile-nav-toggle"
          type="button"
          ref={menuButton}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          Menu {menuOpen ? <X size={17} aria-hidden="true" /> : <Menu size={17} aria-hidden="true" />}
        </button>
        <nav id="main-navigation" className="site-nav-links" aria-label="Main navigation" data-open={menuOpen}>
          <Link to={COURSE_COMPARISON_PATH} onClick={() => setMenuOpen(false)}>Courses</Link>
          <NavLink to={TRIFECTA_PATH} onClick={() => setMenuOpen(false)}>{TRIFECTA_NAME}</NavLink>
          <NavLink to="/about" onClick={() => setMenuOpen(false)}>About</NavLink>
        </nav>
      </div>
    </header>
  );
}
