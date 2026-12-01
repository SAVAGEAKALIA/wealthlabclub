import { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { ChevronDown, Menu, X } from "lucide-react";
import { STANDALONE_COURSES, TRIFECTA_NAME, TRIFECTA_PATH } from "../offers";
import { WealthLabLogo } from "./WealthLabLogo";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [coursesMenu, setCoursesMenu] = useState<"hover" | "pinned" | null>(null);
  const header = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const coursesButton = useRef<HTMLButtonElement>(null);

  function closeMenus() {
    setMenuOpen(false);
    setCoursesMenu(null);
  }

  useEffect(() => {
    if (!menuOpen && !coursesMenu) return;

    function closeOutside(event: PointerEvent) {
      if (event.target instanceof Node && !header.current?.contains(event.target)) closeMenus();
    }

    function closeWithEscape(event: KeyboardEvent) {
      if (event.key !== "Escape" || event.defaultPrevented) return;

      if (coursesMenu) {
        setCoursesMenu(null);
        if (header.current?.contains(document.activeElement)) coursesButton.current?.focus();
      } else {
        closeMenus();
        if (header.current?.contains(document.activeElement)) menuButton.current?.focus();
      }
    }

    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("keydown", closeWithEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("keydown", closeWithEscape);
    };
  }, [menuOpen, coursesMenu]);

  return (
    <header className="site-header" ref={header}>
      <div className="store-wrap site-nav">
        <Link className="site-brand" to="/" onClick={closeMenus}>
          <span className="site-brand-mark" aria-hidden="true"><WealthLabLogo /></span>
          Wealth Lab Club
        </Link>
        <button
          className="mobile-nav-toggle"
          type="button"
          ref={menuButton}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          onClick={() => menuOpen ? closeMenus() : setMenuOpen(true)}
        >
          Menu {menuOpen ? <X size={17} aria-hidden="true" /> : <Menu size={17} aria-hidden="true" />}
        </button>
        <nav id="main-navigation" className="site-nav-links" aria-label="Main navigation" data-open={menuOpen}>
          <NavLink to="/" end onClick={closeMenus}>Home</NavLink>
          <div
            className="site-course-menu"
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse" && menuButton.current?.getClientRects().length === 0) {
                setCoursesMenu((current) => current ?? "hover");
              }
            }}
            onPointerLeave={(event) => {
              if (!event.currentTarget.contains(document.activeElement)) {
                setCoursesMenu((current) => current === "hover" ? null : current);
              }
            }}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget) && !event.currentTarget.matches(":hover")) {
                setCoursesMenu((current) => current === "hover" ? null : current);
              }
            }}
          >
            <button
              className="site-course-toggle"
              type="button"
              ref={coursesButton}
              aria-expanded={coursesMenu !== null}
              aria-controls="course-navigation"
              onClick={() => setCoursesMenu((current) => current === "pinned" ? null : "pinned")}
            >
              Courses <ChevronDown className="disclosure-chevron" size={15} aria-hidden="true" />
            </button>
            <div id="course-navigation" className="site-course-links" hidden={coursesMenu === null}>
              {STANDALONE_COURSES.map((course) => (
                <NavLink key={course.path} to={course.path} onClick={closeMenus}>{course.name}</NavLink>
              ))}
              <NavLink className="site-course-bundle" to={TRIFECTA_PATH} onClick={closeMenus}>{TRIFECTA_NAME}</NavLink>
            </div>
          </div>
          <NavLink to="/about" onClick={closeMenus}>About</NavLink>
        </nav>
      </div>
    </header>
  );
}
