
export default function Loading() {
  return (
    <main
      role="status"
      aria-live="polite"
      style={{
        minHeight: "70vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "#fffaf5",
      }}
    >
      <div style={{ fontSize: "60px" }}>🍳</div>

      <h2 style={{ marginTop: "20px", color: "#e76f35" }}>
        Preparing something delicious...
      </h2>

      <p style={{ marginTop: "10px", color: "#77716c" }}>
        Please wait a moment!
      </p>
    </main>
  );
}
