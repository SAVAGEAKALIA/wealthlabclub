import { useState } from "react";
import { Link } from "react-router-dom";

export const NOTICE_COOKIE_NAME = "wealthlab_cookie_notice";
export const NOTICE_COOKIE_DAYS = 180;
const acknowledgement = NOTICE_COOKIE_NAME + "=acknowledged";

function hasAcknowledgedNotice() {
  try {
    return document.cookie.split(";").some((cookie) => cookie.trim() === acknowledgement);
  } catch {
    return false;
  }
}

export default function CookieNotice() {
  const [dismissed, setDismissed] = useState(hasAcknowledgedNotice);

  if (dismissed) return null;

  function dismiss() {
    setDismissed(true);

    try {
      const maxAge = NOTICE_COOKIE_DAYS * 24 * 60 * 60;
      const secure = window.location.protocol === "https:" ? "; Secure" : "";
      document.cookie = acknowledgement + "; Max-Age=" + maxAge + "; Path=/; SameSite=Lax" + secure;
    } catch {
      // The notice still closes when the browser blocks cookies.
    }
  }

  return (
    <aside className="cookie-notice" aria-labelledby="cookie-notice-title">
      <h2 id="cookie-notice-title">Cookies on this site</h2>
      <p>We use a cookie to remember when you dismiss this notice.</p>
      <div className="cookie-notice-actions">
        <Link className="offer-text-link" to="/privacy#cookies">Privacy policy</Link>
        <button className="enrol-link enrol-link--compact" type="button" onClick={dismiss}>Got it</button>
      </div>
    </aside>
  );
}
