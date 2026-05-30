import React from "react";

export default function ArrowIcon({ up }) {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path
        d={up ? "M7 11V3M7 3L3 7M7 3L11 7" : "M7 3V11M7 11L3 7M7 11L11 7"}
        stroke={up ? "#22c55e" : "#ef4444"}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
