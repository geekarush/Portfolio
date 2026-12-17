"use client";

export function BrandWordmark({
  size = "sm",
  monochrome = false,
}: {
  size?: "sm" | "lg";
  monochrome?: boolean;
}) {
  const height = size === "lg" ? 30 : 16;

  return (
    <svg
      height={height}
      viewBox="0 0 184 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="ARUSH"
      className="brand-wordmark-svg"
    >
      {/* A — geometric architectural wedge */}
      <path
        d="M2 30L13.5 2H21.5L33 30H24.2L22.1 24.4H12.9L10.8 30H2ZM15.2 17.8H19.8L17.5 11.1L15.2 17.8Z"
        fill={monochrome ? "currentColor" : "var(--wm-a, currentColor)"}
      />
      {/* R — chunky circular counter + sharp diagonal leg */}
      <path
        d="M39 2H55.5C62.2 2 66.8 6.1 66.8 11.9C66.8 16.2 64.2 19.3 60.1 20.6L67.6 30H58.1L51.8 21.6H47.4V30H39V2ZM47.4 15.2H54.4C56.9 15.2 58.3 13.9 58.3 11.9C58.3 9.9 56.9 8.6 54.4 8.6H47.4V15.2Z"
        fill={monochrome ? "currentColor" : "var(--wm-r, currentColor)"}
      />
      {/* U — heavy geometric U */}
      <path
        d="M73 2H81.6V17.4C81.6 20.9 83.8 22.9 87.3 22.9C90.8 22.9 93 20.9 93 17.4V2H101.6V17.8C101.6 25.9 95.8 30.6 87.3 30.6C78.8 30.6 73 25.9 73 17.8V2Z"
        fill={monochrome ? "currentColor" : "var(--wm-u, currentColor)"}
      />
      {/* S — crisp modular S */}
      <path
        d="M108.4 22.1H116.8C117.2 23.7 119 24.7 121.8 24.7C124.2 24.7 125.9 23.8 125.9 22.2C125.9 20.6 124.4 19.9 120.7 19.3L117.5 18.8C111.7 17.8 108.9 15 108.9 10.6C108.9 5.3 113.8 1.5 121.1 1.5C128.4 1.5 133.2 5.1 133.6 10.5H125.3C124.9 8.9 123.4 7.8 121 7.8C118.8 7.8 117.3 8.8 117.3 10.2C117.3 11.6 118.6 12.4 122 12.9L125.4 13.5C131.6 14.5 134.5 17.1 134.5 21.7C134.5 27.3 129.3 30.8 121.6 30.8C113.6 30.8 108.7 27.4 108.4 22.1Z"
        fill={monochrome ? "currentColor" : "var(--wm-s, currentColor)"}
      />
      {/* H — solid Bauhaus block H */}
      <path
        d="M141 2H149.6V12.2H161.4V2H170V30H161.4V19.2H149.6V30H141V2Z"
        fill={monochrome ? "currentColor" : "var(--wm-h, currentColor)"}
      />
      {/* Accent geometric period */}
      <rect
        x="175"
        y="21"
        width="8"
        height="8"
        fill={monochrome ? "#d0ff00" : "var(--wm-dot, #ff5428)"}
      />
    </svg>
  );
}
