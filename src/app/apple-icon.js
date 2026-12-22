import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#14532d",
          borderRadius: 44,
        }}
      >
        <svg
          width="140"
          height="140"
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M11 36V15l13 14L37 15v21"
            stroke="#fafaf5"
            strokeWidth="4.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M32 15.5C31.5 8.5 35.5 4.5 43 4.5 43.5 11.5 39.5 15.6 32 15.5Z"
            fill="#f97316"
          />
        </svg>
      </div>
    ),
    { ...size }
  );
}
