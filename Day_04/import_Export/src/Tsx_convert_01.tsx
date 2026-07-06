// import React from "react";
// html and css code file is this : JS_01.html
import { useState } from "react";

function Tsx_convert_01() {
  const [count, setCount] = useState(0);
  return (
    <>
      <div
        style={{
          fontFamily: "Arial, sans-serif",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
          margin: 0,
          backgroundColor: "#f0f0f0",
        }}
      >
        <div
          style={{
            background: "white",
            padding: "40px",
            borderRadius: "12px",
            boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
            textAlign: "center",
          }}
        >
          <h1 style={{ color: "#333", marginBottom: "20px" }}>Counter</h1>

          <div
            style={{
              fontSize: "48px",
              fontWeight: "bold",
              color: "#007bff",
              margin: "20px 0",
            }}
          >
            {count}
          </div>

          <button
            onClick={() => setCount(count + 1)}
            style={{
              padding: "12px 24px",
              fontSize: "16px",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              backgroundColor: "#007bff",
              color: "white",
            }}
            onMouseEnter={(e) => (e.target.style.backgroundColor = "#0056b3")}
            onMouseLeave={(e) => (e.target.style.backgroundColor = "#007bff")}
          >
            Click Me
          </button>
        </div>
      </div>
    </>
  );
}

export default Tsx_convert_01;
