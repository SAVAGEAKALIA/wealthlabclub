import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { COURSE_COMPARISON_PATH, REFUND_INSTRUCTIONS, TELEGRAM_ADMIN_URL, TRIFECTA_NAME, TRIFECTA_PATH } from "../offers";

function PolicyPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <article className="store-wrap store-section policy-page" aria-labelledby="page-title">
      <Link className="offer-text-link" to={COURSE_COMPARISON_PATH}>
        <ArrowLeft size={15} aria-hidden="true" /> Back to courses
      </Link>
      <h1 className="store-title" id="page-title" tabIndex={-1}>{title}</h1>
      <div className="policy-copy">{children}</div>
    </article>
  );
}

export function PrivacyPolicy() {
  return (
    <PolicyPage title="Privacy policy">
      <p>This policy explains how Wealth Lab Club handles information when you visit wealthlab.club or enrol through Telegram.</p>

      <section>
        <h2>When you visit this site</h2>
        <p>When you load a page, the hosting, image, and font providers may receive technical information such as your IP address, browser information, and the page or resource requested. This information helps deliver the site.</p>
      </section>

      <section>
        <h2>When you use Telegram</h2>
        <p>When you use the bot or message a course admin, we may receive your Telegram profile name, username, and the information you choose to share. We use it to answer questions, confirm payment, provide course access, and handle refund requests.</p>
        <p>Telegram and any payment service you use handle information under their own privacy policies.</p>
      </section>

      <section>
        <h2>Privacy questions</h2>
        <p>Message a Wealth Lab Club admin on Telegram to ask how we use your information or to request that we correct or delete it.</p>
      </section>
    </PolicyPage>
  );
}

export function RefundPolicy() {
  return (
    <PolicyPage title="Refund policy">
      <p>This policy applies to the <Link to={TRIFECTA_PATH}>{TRIFECTA_NAME}</Link>.</p>

      <section>
        <h2>Request a refund</h2>
        <p>{REFUND_INSTRUCTIONS}</p>
        {TELEGRAM_ADMIN_URL && (
          <a className="enrol-link" href={TELEGRAM_ADMIN_URL} target="_blank" rel="noopener noreferrer">
            Message the course admin <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        )}
      </section>
    </PolicyPage>
  );
}
