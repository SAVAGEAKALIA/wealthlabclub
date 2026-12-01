import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { NOTICE_COOKIE_DAYS, NOTICE_COOKIE_NAME } from "../components/CookieNotice";
import {
  COURSE_COMPARISON_PATH,
  REFUND_INSTRUCTIONS,
  STANDALONE_COURSES,
  TELEGRAM_ADMIN_URL,
  TELEGRAM_BOT_URL,
  TRIFECTA_NAME,
  TRIFECTA_PATH,
} from "../offers";

function PolicyPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <article className="store-wrap store-section policy-page" aria-labelledby="page-title">
      <Link className="offer-text-link" to={COURSE_COMPARISON_PATH}>
        <ArrowLeft size={15} aria-hidden="true" /> Back to courses
      </Link>
      <h1 className="store-title" id="page-title" tabIndex={-1}>{title}</h1>
      <p className="mb-4 text-sm text-[var(--muted-text)]">
        Last updated <time dateTime="2026-12-01">1 December 2026</time>
      </p>
      <div className="policy-copy">{children}</div>
    </article>
  );
}

function TelegramContact() {
  return (
    <a
      className="enrol-link"
      href={TELEGRAM_ADMIN_URL || TELEGRAM_BOT_URL}
      target="_blank"
      rel="noopener noreferrer"
    >
      {TELEGRAM_ADMIN_URL ? "Message the course admin" : "Open the Wealth Lab Club bot"}
      <ArrowUpRight size={15} aria-hidden="true" />
    </a>
  );
}

export function PrivacyPolicy() {
  return (
    <PolicyPage title="Privacy policy">
      <p>
        This policy explains how Wealth Lab Club handles your personal information when you visit
        wealthlab.club, enrol in a course or contact us.
      </p>

      <section>
        <h2>Website visits</h2>
        <p>
          Our hosting, image and font providers may receive your IP address, browser information and the
          page or resource you request. This information helps deliver the site, diagnose errors and
          protect it from misuse. The site uses Vercel for hosting, Cloudflare Images and Unsplash for
          images, and Google Fonts for typefaces.
        </p>
      </section>

      <section>
        <h2>Enrolment, payments and support</h2>
        <p>
          When you use our Telegram bot or contact a course admin, we may receive your Telegram name,
          username and the information you share in messages. We use it to answer questions, manage
          enrolment, provide course access and handle refunds.
        </p>
        <p>
          We may also receive the offer you purchased, the amount, currency, payment status and payment
          reference. We use those details to confirm purchases and resolve payment or refund requests.
          Telegram and any payment provider you use handle information under their own privacy policies.
        </p>
      </section>

      <section>
        <h2 id="cookies" tabIndex={-1}>Cookies and external links</h2>
        <p>
          When you dismiss the cookie notice, this site saves a preference cookie called{" "}
          <code>{NOTICE_COOKIE_NAME}</code>. It remembers your dismissal for up to {NOTICE_COOKIE_DAYS} days.
          You can clear it in your browser settings to see the notice again.
        </p>
        <p>
          When you follow a link to Telegram, X or Substack, that service’s privacy and cookie policies
          apply to your visit.
        </p>
      </section>

      <section>
        <h2>Sharing and retention</h2>
        <p>
          We share information as needed with the providers that host and deliver the site, handle
          payments and help us provide course access or support. These providers may process information
          outside your country. We may also disclose information when required by law.
        </p>
        <p>
          We keep information for as long as needed to provide course access, keep payment records,
          resolve disputes and meet our legal obligations.
        </p>
      </section>

      <section>
        <h2>Your privacy requests</h2>
        <p>
          Depending on the law that applies, you may have the right to access, correct or delete your
          personal information, request a copy, restrict or object to its use, or complain to your data
          protection authority.
        </p>
        <p>
          Contact the Wealth Lab Club admin on Telegram to make a request. Include enough information
          for us to locate your records and verify that the request is yours.
        </p>
        <TelegramContact />
      </section>
    </PolicyPage>
  );
}

export function RefundPolicy() {
  return (
    <PolicyPage title="Refund policy">
      <p>
        {REFUND_INSTRUCTIONS} This applies to every paid Wealth Lab Club course and bundle,
        including promotional purchases in either currency.
      </p>

      <section>
        <h2>Courses and bundles covered</h2>
        <ul className="mt-2 space-y-1.5">
          {STANDALONE_COURSES.map((course) => (
            <li key={course.path}><Link to={course.path}>{course.name}</Link></li>
          ))}
          <li><Link to={TRIFECTA_PATH}>{TRIFECTA_NAME}</Link></li>
        </ul>
      </section>

      <section>
        <h2>How to request a refund</h2>
        <p>
          Include the course or bundle name, purchase date, amount, currency and payment reference
          or receipt so the admin can find your order.
        </p>
        <TelegramContact />
      </section>

      <section>
        <h2>What happens next</h2>
        <p>
          The course admin will verify the purchase and confirm how and when the refund will be
          returned.
        </p>
        <p>This policy applies alongside your rights under applicable consumer protection law.</p>
      </section>
    </PolicyPage>
  );
}
