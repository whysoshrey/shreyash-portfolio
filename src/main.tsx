import React, { Suspense, lazy, useEffect, useState } from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

// Hash routing keeps GitHub Pages happy: #/concours-de-formes opens the case study.
const ConcoursPage = lazy(() => import("./concours/ConcoursPage"));
const isCase = () => window.location.hash.startsWith("#/concours-de-formes");

function Root() {
  const [onCase, setOnCase] = useState(isCase());
  useEffect(() => {
    const onHash = () => {
      const next = isCase();
      setOnCase((prev) => {
        if (prev && !next) {
          const id = window.location.hash.slice(1);
          setTimeout(() => (id ? document.getElementById(id)?.scrollIntoView() : window.scrollTo(0, 0)), 60);
        }
        return next;
      });
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  return onCase ? (
    <Suspense fallback={<div style={{ minHeight: "100vh", background: "#141210" }} />}>
      <ConcoursPage />
    </Suspense>
  ) : (
    <App />
  );
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Root />
  </React.StrictMode>
);
