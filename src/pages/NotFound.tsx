import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { COURSE_COMPARISON_PATH } from "../offers";

export default function NotFound() {
  return (
    <section className="store-wrap store-section policy-page" aria-labelledby="page-title">
      <h1 className="store-title" id="page-title" tabIndex={-1}>Page not found</h1>
      <Link className="offer-text-link" to={COURSE_COMPARISON_PATH}>
        Compare standalone courses <ArrowRight size={15} aria-hidden="true" />
      </Link>
    </section>
  );
}
