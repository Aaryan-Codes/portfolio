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
          background: "#050505",
          borderRadius: 40,
        }}
      >
        <svg
          width="148"
          height="148"
          viewBox="0 0 64 64"
          fill="none"
        >
          <path
            d="M19 45.5 L32 15 L45 45.5"
            stroke="#ece8df"
            strokeWidth="3.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M25 33.5 H39"
            stroke="#ece8df"
            strokeWidth="3.1"
            strokeLinecap="round"
          />
          <path
            d="M39.5 20.5 C47.2 20.5 47.2 29 40 30.2 C32.8 31.4 33 40 42.2 40.5"
            stroke="#ece8df"
            strokeWidth="3.1"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      </div>
    ),
    { ...size },
  );
}
