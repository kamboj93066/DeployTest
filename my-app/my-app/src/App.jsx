import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ fontFamily: "sans-serif", textAlign: "center", marginTop: "100px" }}>
      <h1>Hello from React! 👋</h1>
      <p>You clicked the button <strong>{count}</strong> times.</p>
      <button
        onClick={() => setCount(count + 1)}
        style={{
          padding: "10px 24px",
          fontSize: "16px",
          cursor: "pointer",
          borderRadius: "8px",
          border: "none",
          background: "#6366f1",
          color: "white",
        }}
      >
        Click me
      </button>
    </div>
  );
}
