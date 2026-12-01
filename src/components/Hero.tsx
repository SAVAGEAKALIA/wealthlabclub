import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { CHART_IMAGE, COURSE_COMPARISON_PATH, OPTIONS_COURSE, TRIFECTA_NAME, TRIFECTA_PATH, TRIFECTA_TITLE_LINES } from "../offers";
import EnrolLink, { EnrolChoice } from "./EnrolLink";
import OfferPrice from "./OfferPrice";

export default function Hero({ bundlePage = false }: { bundlePage?: boolean }) {
  return (
    <section className={bundlePage ? "store-hero bundle-hero" : "store-hero home-hero"} aria-labelledby="page-title">
      <div className="store-wrap store-hero-grid">
        <div>
          <h1 className="store-title" id="page-title" tabIndex={-1}>
            <span>{TRIFECTA_TITLE_LINES[0]}</span>{" "}<span className="hero-accent">{TRIFECTA_TITLE_LINES[1]}</span>
          </h1>
          <p className="store-lead">
            Learn crypto fundamentals, read price charts and understand futures.{" "}
            <strong>{OPTIONS_COURSE.name} is included free.</strong>
          </p>
          <div className="hero-price"><OfferPrice /></div>
          <div className="offer-actions">
            {bundlePage ? (
              <>
                <EnrolLink offerName={TRIFECTA_NAME} />
                <Link className="offer-text-link" to="#whats-included">
                  See what’s included <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </>
            ) : (
              <>
                <Link className="enrol-link" to={TRIFECTA_PATH}>
                  View the bundle <ArrowRight size={15} aria-hidden="true" />
                </Link>
                <Link className="offer-text-link" to={COURSE_COMPARISON_PATH}>
                  Compare standalone courses <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </>
            )}
          </div>
          {bundlePage && <EnrolChoice offerName={TRIFECTA_NAME} />}
        </div>
        <figure className="store-photo feature-photo">
          <img src={CHART_IMAGE} alt="" width={960} height={640} fetchPriority="high" />
        </figure>
      </div>
    </section>
  );
}
