"use client";

import Link from "next/link";

export default function GlobalError({ error, reset }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100dvh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#fafaf5",
          color: "#16241b",
          fontFamily: "system-ui, -apple-system, sans-serif",
          padding: "24px",
        }}
      >
        <div
          style={{
            maxWidth: "460px",
            width: "100%",
            backgroundColor: "#ffffff",
            border: "1px solid #e4e7dc",
            borderRadius: "20px",
            padding: "32px",
            textAlign: "center",
          }}
        >
          <h1 style={{ fontSize: "1.5rem", margin: "0 0 8px" }}>
            MeraMart encountered an error
          </h1>
          <p style={{ color: "#56665b", fontSize: "0.9rem", lineHeight: 1.6 }}>
            {error?.message || "Please reload the page or return to the homepage."}
          </p>
          <div
            style={{
              display: "flex",
              gap: "12px",
              justifyContent: "center",
              marginTop: "24px",
              flexWrap: "wrap",
            }}
          >
            <button
              type="button"
              onClick={() => reset?.()}
              style={{
                backgroundColor: "#14532d",
                color: "#ffffff",
                border: "none",
                borderRadius: "12px",
                padding: "11px 20px",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Reload
            </button>
            <Link
              href="/"
              style={{
                backgroundColor: "#f2f4ec",
                color: "#16241b",
                textDecoration: "none",
                borderRadius: "12px",
                padding: "11px 20px",
                fontWeight: 600,
              }}
            >
              Home
            </Link>
            <Link
              href="/dashboard"
              style={{
                backgroundColor: "#f2f4ec",
                color: "#16241b",
                textDecoration: "none",
                borderRadius: "12px",
                padding: "11px 20px",
                fontWeight: 600,
              }}
            >
              Dashboard
            </Link>
          </div>
        </div>
      </body>
    </html>
  );
}
