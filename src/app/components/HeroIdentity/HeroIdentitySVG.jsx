"use client";
import { useMemo } from "react";

const getTokens = (profile) =>
  [
    profile.name,
    profile.role,
    profile.phone,
    profile.email,
    profile.location,
    profile.eyebrow,

    "FULL STACK",
    "SOFTWARE ENGINEER",
    "SDE-1",
    "AVAILABLE",
    "OPEN TO WORK",
    "REMOTE",
    "INDIA",

    "NEXT.JS",
    "REACT",
    "NODE.JS",
    "EXPRESS",
    "MONGODB",
    "REDIS",
    "TAILWIND",
    "TYPESCRIPT",
    "JAVASCRIPT",
    "C++",
    "AWS",
    "REST API",
    "JWT",
    "RBAC",
    "MERN",
    "SYSTEM DESIGN",
    "MICROSERVICES",
    "SCALABLE SYSTEMS",
    "PROBLEM SOLVING",
  ].filter(Boolean);

const buildLine = (profile, rowIndex) => {
  const tokens = getTokens(profile);
  const len = tokens.length;

  let line = "";
  let start = (rowIndex * 3) % len;
  const reverse = rowIndex % 4 === 2;

  while (line.length < 3200) {
    const chunk = [];

    for (let i = 0; i < len; i++) {
      const index = reverse
        ? (start - i + len) % len
        : (start + i) % len;

      chunk.push(tokens[index]);
    }

    line += chunk.join(" • ") + " • ";

    start = (start + 5) % len;
  }

  return line;
};

const rows = (profile) => {
  return Array.from({ length: 65 }, (_, i) => {
    const opacity = Math.max(0.08, 0.9 - i * 0.012);
    const y = 15 + i * 11;

    const path = `
M -260 ${y}
C 70 ${y}
  120 ${y + 40}
  145 ${y + 90}
C 170 ${y + 135}
  230 ${y + 170}
  310 ${y + 185}
C 430 ${y + 200}
  520 ${y + 230}
  700 ${y + 320}
`;

    const t = i / 69;
    const fontSize = 11 - t * 7;

    return (
      <g key={i}>
        <path
          id={`curve-${i}`}
          d={path}
          fill="none"
        />

        <text
          className="identity-row"
          fontSize={fontSize}
          fill={`rgba(82,232,255,${opacity})`}
        >
          <textPath
            href={`#curve-${i}`}
            startOffset={`${-180 + i * 3}px`}
          >
            {buildLine(profile, i)}
          </textPath>
        </text>
      </g>
    );
  });
};
// const tokens = (profile) =>
//   [
//     profile.name,
//     profile.role,
//     profile.phone,
//     profile.email,
//     profile.location,
//     profile.eyebrow,

//     "FULL STACK",
//     "SOFTWARE ENGINEER",
//     "SDE-1",
//     "AVAILABLE",
//     "OPEN TO WORK",
//     "REMOTE",
//     "INDIA",

//     "NEXT.JS",
//     "REACT",
//     "NODE.JS",
//     "EXPRESS",
//     "MONGODB",
//     "REDIS",
//     "TAILWIND",
//     "TYPESCRIPT",
//     "JAVASCRIPT",
//     "C++",
//     "AWS",
//     "REST API",
//     "JWT",
//     "RBAC",
//     "MERN",
//     "SYSTEM DESIGN",
//     "MICROSERVICES",
//     "SCALABLE SYSTEMS",
//     "PROBLEM SOLVING",
//   ].filter(Boolean);

// const buildLine = (profile, rowIndex) => {
//   const list = tokens(profile);

//   let line = "";

//   while (line.length < 3000) {
//     const rotated = list
//       .map((_, i) => list[(i + rowIndex) % list.length])
//       .join(" • ");

//     line += rotated + " • ";
//   }

//   return line;
// };

// const rows = (profile) => {
//   return Array.from({ length: 65 }, (_, i) => {
//     const opacity = Math.max(0.08, 0.9 - i * 0.012);
//     const y = 15 + i * 11;

//     const path = `
// M -260 ${y}

// C 70 ${y}
//   120 ${y + 40}
//   145 ${y + 90}

// C 170 ${y + 135}
//   230 ${y + 170}
//   310 ${y + 185}

// C 430 ${y + 200}
//   520 ${y + 230}
//   700 ${y + 320}
// `;

//     const t = i / 69;
//     const fontSize = 11 - t * 7;

// const line = buildLine(profile, i);
//     return (
//       <g key={i}>
//         <path
//           id={`curve-${i}`}
//           d={path}
//           fill="none"
//         />

//         <text
//           className="identity-row"
//           fontSize={fontSize}
//           fill={`rgba(82,232,255,${opacity})`}
//         >
//           <textPath
//             href={`#curve-${i}`}
//             startOffset={`${-180 + i * 3}px`}
//           >
//             {line}
//           </textPath>
//         </text>
//       </g>
//     );
//   });
// };

export default function HeroIdentitySVG({ profile }) {
  const randomRows = useMemo(() => rows(profile), [profile]);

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
          <stop offset="40%" stopColor="white" />
          <stop offset="55%" stopColor="black" />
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

        {randomRows}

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