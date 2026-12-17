
import Link from "next/link";

export default function NotFound() {
  return (
    <main
      role="main"
      aria-labelledby="not-found-title"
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
      <div style={{ fontSize: "90px" }}>🍽️</div>

     <h1
       id="not-found-title"
       style={{ fontSize: "48px", marginBottom: "16px" }}
     >
        404 - Recipe Not Found
      </h1>

      <p style={{ color: "#77716c", marginBottom: "28px" }}>
        Oops! This recipe seems to be missing from our kitchen.
      </p>

      <Link
        href="/"
        style={{
          background: "#e76f35",
          color: "white",
          padding: "14px 24px",
          borderRadius: "8px",
          fontWeight: "bold",
        }}
      >
        Back to Home
      </Link>
    </main>
  );
}
