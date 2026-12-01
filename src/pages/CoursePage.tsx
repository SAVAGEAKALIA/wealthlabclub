import { ArrowLeft, ArrowRight, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import EnrolLink, { EnrolChoice } from "../components/EnrolLink";
import { StandalonePrice } from "../components/OfferPrice";
import { COURSE_COMPARISON_PATH, TRIFECTA_NAME, TRIFECTA_PATH, type Course } from "../offers";

export default function CoursePage({ course }: { course: Course }) {
  return (
    <>
      <section className="store-hero course-hero" aria-labelledby="page-title">
        <div className="store-wrap store-hero-grid">
          <div>
            <Link className="offer-text-link course-back-link" to={COURSE_COMPARISON_PATH}>
              <ArrowLeft size={15} aria-hidden="true" /> Back to course comparison
            </Link>
            <h1 className="store-title" id="page-title" tabIndex={-1}>{course.name}</h1>
            <dl className="course-facts">
              <div><dt>Who it’s for</dt><dd>{course.audience}</dd></div>
              <div><dt>What you’ll learn</dt><dd>{course.description}</dd></div>
              <div><dt>Price</dt><dd><StandalonePrice /></dd></div>
            </dl>
            <div className="offer-actions">
              <EnrolLink offerName={course.name} />
              <Link className="offer-text-link" to="#curriculum">
                View Curriculum <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
            <EnrolChoice offerName={course.name} />
            <Link className="offer-text-link" to="/refund">5-day full refund policy</Link>
          </div>
          <figure className="store-photo course-photo">
            <img src={course.image} alt="" width={960} height={640} fetchPriority="high" />
          </figure>
        </div>
      </section>
      <section className="store-wrap store-section" aria-labelledby="curriculum">
        <div className="course-curriculum">
          <h2 className="store-heading" id="curriculum" tabIndex={-1}>Curriculum</h2>
          <ul className="store-rows course-topics">
            {course.curriculum.map((entry) => (
              <li key={entry.title}>
                {"lessons" in entry ? (
                  <details className="store-disclosure">
                    <summary>
                      {entry.title} <ChevronDown className="disclosure-chevron" size={17} aria-hidden="true" />
                    </summary>
                    <ul className="disclosure-answer course-lessons">
                      {entry.lessons.map((lesson) => <li key={lesson}>{lesson}</li>)}
                    </ul>
                  </details>
                ) : (
                  <div className="store-row-content">
                    <h3>{entry.title}</h3>
                    <p>{entry.description}</p>
                  </div>
                )}
              </li>
            ))}
          </ul>
          <Link className="offer-text-link course-bundle-link" to={TRIFECTA_PATH}>
            Also included in the {TRIFECTA_NAME} <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
