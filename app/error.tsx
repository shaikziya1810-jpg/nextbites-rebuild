
"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "24px",
        background: "#fffaf5",
      }}
    >
      <div style={{ fontSize: "70px" }}>😕</div>

      <h1 style={{ marginTop: "20px" }}>
        Something went wrong!
      </h1>

      <p style={{ color: "#77716c", margin: "15px 0 25px" }}>
        We couldn't load this page. Please try again.
      </p>

      <button
        type="button"
        onClick={reset}
        aria-label="Try loading the page again"
        style={{
          background: "#e76f35",
          color: "white",
          border: "none",
          padding: "14px 24px",
          borderRadius: "8px",
          cursor: "pointer",
          fontWeight: "bold",
        }}
      >
        Try Again
      </button>
    </main>
  );
}
