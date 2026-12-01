import { ArrowRight, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import EnrolLink from "../components/EnrolLink";
import Hero from "../components/Hero";
import { OPTIONS_COURSE, REFUND_INSTRUCTIONS, STANDALONE_COURSES, TRIFECTA_NAME } from "../offers";

export default function ComboTrifecta() {
  return (
    <>
      <Hero bundlePage />
      <section className="store-wrap store-section bundle-content" aria-labelledby="whats-included">
        <div>
          <h2 className="store-heading" id="whats-included" tabIndex={-1}>What’s included</h2>
          <ul className="store-rows bundle-courses">
            {STANDALONE_COURSES.map((course) => (
              <li className="store-row-content" key={course.path}>
                <h3>
                  <Link to={course.path}>{course.name} <ArrowRight size={16} aria-hidden="true" /></Link>
                </h3>
                <p>{course.description}</p>
                {course.path === OPTIONS_COURSE.path && <p className="included-bonus">Included free with Trifecta</p>}
              </li>
            ))}
          </ul>
        </div>
        <section className="bundle-enrol-panel" aria-labelledby="bundle-enrol-title">
          <h2 id="bundle-enrol-title">How to enrol</h2>
          <ol>
            <li>Open Telegram.</li>
            <li>Choose <strong>{TRIFECTA_NAME}</strong>.</li>
            <li>Check the currency and total before paying.</li>
          </ol>
          <EnrolLink offerName={TRIFECTA_NAME} />
          <Link className="offer-text-link" to="/refund">
            5-day full refund policy <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </section>
      </section>
      <section className="store-section store-section-muted" aria-labelledby="bundle-faq">
        <div className="store-wrap">
          <div className="course-curriculum">
            <h2 className="store-heading" id="bundle-faq">Frequently asked questions</h2>
            <ul className="store-rows">
              <li>
                <details className="store-disclosure">
                  <summary>When can I start? <ChevronDown className="disclosure-chevron" size={17} aria-hidden="true" /></summary>
                  <p className="disclosure-answer">You’ll get lifetime access to the recorded lessons after payment.</p>
                </details>
              </li>
              <li>
                <details className="store-disclosure">
                  <summary>Are there live sessions? <ChevronDown className="disclosure-chevron" size={17} aria-hidden="true" /></summary>
                  <p className="disclosure-answer">
                    The lessons are recorded so you can study at your own pace. If more than 20 people enrol, we’ll hold a weekly Q&amp;A.
                  </p>
                </details>
              </li>
              <li>
                <details className="store-disclosure">
                  <summary>How do I request a refund? <ChevronDown className="disclosure-chevron" size={17} aria-hidden="true" /></summary>
                  <p className="disclosure-answer">
                    {REFUND_INSTRUCTIONS} <Link to="/refund">Read the refund policy</Link>.
                  </p>
                </details>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
