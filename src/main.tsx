import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Layout from "./layouts/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import NotFound from "./pages/NotFound";
import CoursePage from "./pages/CoursePage";
import ComboTrifecta from "./pages/ComboTrifecta";
import { PrivacyPolicy, RefundPolicy } from "./pages/SitePolicies";
import { COURSE_COMPARISON_PATH, STANDALONE_COURSES, TRIFECTA_PATH } from "./offers";
import "./index.css";

function AppWithRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          {STANDALONE_COURSES.map((course) => (
            <Route key={course.path} path={course.path} element={<CoursePage key={course.path} course={course} />} />
          ))}
          <Route path={TRIFECTA_PATH} element={<ComboTrifecta />} />
          <Route path="/bundles/crypto-futures" element={<Navigate to={COURSE_COMPARISON_PATH} replace />} />
          <Route path="/bundles/futures-options" element={<Navigate to={COURSE_COMPARISON_PATH} replace />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/refund" element={<RefundPolicy />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

const rootElement = document.getElementById("root");
if (!rootElement) throw new Error("Failed to find the root element");

createRoot(rootElement).render(
  <StrictMode>
    <AppWithRoutes />
  </StrictMode>,
);
