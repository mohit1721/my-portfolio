"use client";

const rows = (profile) => {
  const line = [
    profile.name,
    profile.role,
    profile.location,
    profile.email,
    "NEXT.JS",
    "REACT",
    "NODE",
    "AWS",
    "MONGODB",
  ].join(" • ");

  return Array.from({ length: 90 }, (_, i) => {
    const scale = 1 - i * 0.006;
    const opacity = Math.max(0.02, 0.55 - i * 0.005);

    return (
      <text
        key={i}
        x={-260 + i * 6}
        y={20 + i * 8}
        fontSize={8 * scale}
        fill={`rgba(82,232,255,${opacity})`}
        transform="rotate(-18 300 380)"
        className="identity-row"
      >
        {line.repeat(14)}
      </text>
    );
  });
};

export default function HeroIdentitySVG({ profile }) {
  return (
    <svg
      viewBox="0 0 600 760"
      className="identity-svg"
    >
      <defs>

        {/* Fade the text diagonally */}

        <linearGradient
          id="textFade"
          x1="0%"
          y1="100%"
          x2="100%"
          y2="0%"
        >
          <stop offset="0%" stopColor="white" />
          <stop offset="55%" stopColor="white" />
          <stop offset="100%" stopColor="black" />
        </linearGradient>

        <mask id="textOpacity">

          <rect
            width="600"
            height="760"
            fill="url(#textFade)"
          />

        </mask>

        {/* Fade photo */}

        <linearGradient
          id="photoFade"
          x1="0%"
          y1="100%"
          x2="100%"
          y2="0%"
        >
          <stop offset="0%" stopColor="#000" stopOpacity=".05" />
          <stop offset="45%" stopColor="#000" stopOpacity=".22" />
          <stop offset="100%" stopColor="#000" stopOpacity=".62" />
        </linearGradient>

        {/* Glow */}

        <filter id="glow">

          <feGaussianBlur
            stdDeviation="2"
            result="blur"
          />

          <feMerge>

            <feMergeNode in="blur" />

            <feMergeNode in="SourceGraphic" />

          </feMerge>

        </filter>

        {/* Slight desaturation */}

        <filter id="portrait">

          <feColorMatrix
            type="saturate"
            values=".18"
          />

        </filter>

      </defs>

      {/* Actual Photo */}

      <image
        href="/profile.png"
        width="600"
        height="760"
        preserveAspectRatio="xMidYMid slice"
        opacity=".82"
        filter="url(#portrait)"
      />

      {/* Photo Fade */}

      <rect
        width="600"
        height="760"
        fill="url(#photoFade)"
      />

      {/* Typography */}

      <g

        mask="url(#textOpacity)"

        filter="url(#glow)"

        style={{
          mixBlendMode: "screen"
        }}

      >

        {rows(profile)}

      </g>

      {/* Animated Scan Line */}

      <rect
        className="scan-line"
        x="0"
        y="-120"
        width="600"
        height="80"
        fill="rgba(82,232,255,.14)"
      />

    </svg>
  );
}