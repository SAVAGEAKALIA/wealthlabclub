import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { STANDALONE_COURSES, STANDALONE_PRICES } from "../offers";

export default function CoursePreview() {
  return (
    <section className="store-section course-section" aria-labelledby="courses">
      <div className="store-wrap">
        <div className="comparison-heading">
          <h2 className="store-heading" id="courses" tabIndex={-1}>Our Courses</h2>
          <p className="course-section-intro">
            Comprehensive cryptocurrency education designed to take you from beginner to expert.
            All courses include lifetime access and community support.
          </p>
          <p><strong>{STANDALONE_PRICES.NGN}</strong> or <strong>{STANDALONE_PRICES.USD} USD</strong> per course</p>
        </div>
        <ul className="course-grid">
          {STANDALONE_COURSES.map((course) => (
            <li key={course.path}>
              <Link className="comparison-card" to={course.path} aria-label={"View " + course.name}>
                <img src={course.image} alt="" width={560} height={260} loading="lazy" />
                <div className="comparison-card-copy">
                  <h3>{course.name}</h3>
                  <p className="course-audience">{course.audienceLabel}</p>
                  <p>{course.description}</p>
                  <span className="course-card-action">View course <ArrowRight size={14} aria-hidden="true" /></span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
