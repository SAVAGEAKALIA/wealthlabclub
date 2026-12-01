import { useEffect } from "react";
import { Outlet, useLocation, useMatch, useNavigationType } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import TrifectaMobileBar from "../components/TrifectaMobileBar";
import { STANDALONE_COURSES, TRIFECTA_NAME, TRIFECTA_PATH } from "../offers";

const pageTitles = new Map([
  ["/", TRIFECTA_NAME],
  [TRIFECTA_PATH, TRIFECTA_NAME],
  ["/about", "About"],
  ["/privacy", "Privacy policy"],
  ["/refund", "Refund policy"],
  ...STANDALONE_COURSES.map((course): [string, string] => [course.path, course.name]),
]);

export default function Layout() {
  const onTrifecta = useMatch(TRIFECTA_PATH);
  const location = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    const retiredCookie = "wealthlab_cookie_notice=";
    try {
      if (document.cookie.split(";").some((cookie) => cookie.trim().startsWith(retiredCookie))) {
        const secure = window.location.protocol === "https:" ? "; Secure" : "";
        document.cookie = retiredCookie + "; Path=/; Max-Age=0; SameSite=Lax" + secure;
      }
    } catch {
      // Cookie access can be blocked by browser settings.
    }
  }, []);

  useEffect(() => {
    const pathname = location.pathname.replace(/\/$/, "") || "/";
    document.title = (pageTitles.get(pathname) || "Page not found") + " | Wealth Lab Club";
  }, [location.pathname]);

  useEffect(() => {
    if (location.hash) {
      const target = document.getElementById(location.hash.slice(1));
      target?.focus({ preventScroll: true });
      target?.scrollIntoView();
      return;
    }

    if (navigationType !== "POP") {
      document.querySelector<HTMLElement>("#page-title, #main-content h1")?.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }
  }, [location, navigationType]);

  return (
    <div className={onTrifecta ? "site-layout trifecta-layout" : "site-layout"}>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header />
      <main id="main-content" tabIndex={-1}><Outlet /></main>
      <Footer />
      {onTrifecta && <TrifectaMobileBar />}
    </div>
  );
}
