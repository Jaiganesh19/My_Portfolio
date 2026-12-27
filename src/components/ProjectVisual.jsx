/**
 * Crisp vector conceptual previews for each featured project.
 * These are abstract domain illustrations (not fabricated project screenshots or metrics).
 */
export function ProjectVisual({ type }) {
  if (type === 'regression') {
    return (
      <svg viewBox="0 0 360 190" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="regLine" x1="48" y1="148" x2="318" y2="38" gradientUnits="userSpaceOnUse">
            <stop stopColor="#38bdf8" />
            <stop offset="1" stopColor="#818cf8" />
          </linearGradient>
        </defs>
        {/* Grid lines */}
        <path
          d="M42 36H326M42 74H326M42 112H326M42 150H326"
          stroke="currentColor"
          strokeOpacity="0.09"
          strokeDasharray="4 4"
        />
        {/* Axes */}
        <path d="M42 28V154H330" stroke="currentColor" strokeOpacity="0.32" strokeWidth="1.5" />
        {/* Regression line */}
        <line x1="50" y1="144" x2="316" y2="42" stroke="url(#regLine)" strokeWidth="2.5" strokeLinecap="round" />
        {/* Residual band */}
        <polygon points="50,158 316,56 316,28 50,130" fill="#38bdf8" fillOpacity="0.07" />
        {/* Data points */}
        {[
          [66, 134],
          [88, 136],
          [112, 114],
          [134, 119],
          [156, 98],
          [180, 102],
          [202, 82],
          [224, 72],
          [248, 76],
          [272, 54],
          [298, 52],
        ].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="4.5" fill="#38bdf8" fillOpacity="0.88" />
        ))}
        {/* Prediction marker */}
        <circle cx="258" cy="64" r="8" fill="#818cf8" fillOpacity="0.22" stroke="#818cf8" strokeWidth="1.8" />
        <circle cx="258" cy="64" r="3" fill="#818cf8" />
        <text x="54" y="24" fill="currentColor" fillOpacity="0.55" fontFamily="JetBrains Mono, monospace" fontSize="10">
          y = mx + b · simple_linear_regression
        </text>
        <text x="242" y="172" fill="currentColor" fillOpacity="0.45" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
          input feature (x)
        </text>
      </svg>
    );
  }

  if (type === 'eda') {
    return (
      <svg viewBox="0 0 360 190" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        {/* Panel 1: Histogram */}
        <rect x="20" y="22" width="168" height="146" rx="10" fill="currentColor" fillOpacity="0.04" stroke="currentColor" strokeOpacity="0.12" />
        <text x="34" y="42" fill="currentColor" fillOpacity="0.55" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
          distribution
        </text>
        {[
          [38, 126, 16, 26],
          [59, 108, 16, 44],
          [80, 82, 16, 70],
          [101, 66, 16, 86],
          [122, 90, 16, 62],
          [143, 114, 16, 38],
          [164, 134, 10, 18],
        ].map(([x, y, w, h], i) => (
          <rect
            key={i}
            x={x}
            y={y}
            width={w}
            height={h}
            rx="3"
            fill={i === 3 ? '#818cf8' : '#38bdf8'}
            fillOpacity={i === 3 ? 0.9 : 0.45 + i * 0.06}
          />
        ))}
        {/* Smooth curve overlay */}
        <path
          d="M36 138 C64 128, 86 58, 109 62 C132 66, 152 126, 178 142"
          stroke="currentColor"
          strokeOpacity="0.48"
          strokeWidth="1.5"
          fill="none"
        />

        {/* Panel 2: Correlation heatmap */}
        <rect x="202" y="22" width="138" height="146" rx="10" fill="currentColor" fillOpacity="0.04" stroke="currentColor" strokeOpacity="0.12" />
        <text x="216" y="42" fill="currentColor" fillOpacity="0.55" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
          correlation
        </text>
        {[
          [0.95, 0.55, 0.35],
          [0.55, 0.95, 0.72],
          [0.35, 0.72, 0.95],
        ].map((row, r) =>
          row.map((val, c) => (
            <rect
              key={`${r}-${c}`}
              x={220 + c * 36}
              y={56 + r * 32}
              width="30"
              height="26"
              rx="4"
              fill={r === c ? '#818cf8' : '#38bdf8'}
              fillOpacity={val * 0.78}
            />
          ))
        )}
      </svg>
    );
  }

  if (type === 'dashboard') {
    return (
      <svg viewBox="0 0 360 190" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        {/* App Frame */}
        <rect x="18" y="18" width="324" height="154" rx="10" fill="currentColor" fillOpacity="0.04" stroke="currentColor" strokeOpacity="0.14" />
        {/* Sidebar */}
        <rect x="18" y="18" width="58" height="154" rx="10" fill="currentColor" fillOpacity="0.05" />
        <circle cx="47" cy="40" r="8" fill="#38bdf8" fillOpacity="0.7" />
        {[64, 82, 100, 118].map((y, i) => (
          <rect
            key={i}
            x="30"
            y={y}
            width="34"
            height="7"
            rx="3.5"
            fill={i === 0 ? '#38bdf8' : 'currentColor'}
            fillOpacity={i === 0 ? 0.65 : 0.16}
          />
        ))}
        {/* Top bar */}
        <rect x="92" y="32" width="110" height="9" rx="4.5" fill="currentColor" fillOpacity="0.22" />
        <rect x="284" y="30" width="42" height="13" rx="6.5" fill="#818cf8" fillOpacity="0.25" />
        {/* 3 Component cards */}
        {[92, 174, 256].map((x, i) => (
          <g key={i}>
            <rect x={x} y="56" width="70" height="40" rx="6" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeOpacity="0.1" />
            <rect x={x + 10} y="66" width="28" height="5" rx="2.5" fill="currentColor" fillOpacity="0.22" />
            <rect x={x + 10} y="78" width={40 - i * 6} height="8" rx="4" fill={i % 2 === 0 ? '#38bdf8' : '#818cf8'} fillOpacity="0.65" />
          </g>
        ))}
        {/* Wide chart block */}
        <rect x="92" y="108" width="234" height="50" rx="6" fill="currentColor" fillOpacity="0.05" stroke="currentColor" strokeOpacity="0.1" />
        <path
          d="M106 144 L140 132 L174 138 L210 120 L248 128 L282 116 L312 124"
          stroke="#38bdf8"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
    );
  }

  if (type === 'react') {
    return (
      <svg viewBox="0 0 360 190" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        {/* Component tree nodes */}
        <rect x="130" y="22" width="100" height="32" rx="8" fill="#38bdf8" fillOpacity="0.14" stroke="#38bdf8" strokeOpacity="0.55" />
        <text x="180" y="42" textAnchor="middle" fill="currentColor" fillOpacity="0.88" fontFamily="JetBrains Mono, monospace" fontSize="10.5">
          &lt;App /&gt;
        </text>
        {/* Connectors */}
        <path d="M180 54V74M180 74H82V92M180 74V92M180 74H278V92" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1.4" />
        {[
          { x: 32, label: 'useState()' },
          { x: 130, label: '<List />' },
          { x: 228, label: 'useEffect()' },
        ].map((node, i) => (
          <g key={i}>
            <rect
              x={node.x}
              y="92"
              width="100"
              height="30"
              rx="7"
              fill={i === 1 ? '#818cf8' : 'currentColor'}
              fillOpacity={i === 1 ? 0.16 : 0.06}
              stroke={i === 1 ? '#818cf8' : 'currentColor'}
              strokeOpacity={i === 1 ? 0.55 : 0.18}
            />
            <text
              x={node.x + 50}
              y="111"
              textAnchor="middle"
              fill="currentColor"
              fillOpacity="0.8"
              fontFamily="JetBrains Mono, monospace"
              fontSize="9.8"
            >
              {node.label}
            </text>
          </g>
        ))}
        {/* JSON Server arrow */}
        <path d="M180 122V140" stroke="#38bdf8" strokeOpacity="0.65" strokeWidth="1.5" strokeDasharray="3 3" />
        <rect x="92" y="140" width="176" height="30" rx="15" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeOpacity="0.18" />
        <text x="180" y="159" textAnchor="middle" fill="#38bdf8" fontFamily="JetBrains Mono, monospace" fontSize="9.8">
          JSON Server · mock REST API
        </text>
      </svg>
    );
  }

  // backend
  return (
    <svg viewBox="0 0 360 190" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* Client */}
      <rect x="24" y="64" width="76" height="62" rx="10" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeOpacity="0.18" />
      <text x="62" y="92" textAnchor="middle" fill="currentColor" fillOpacity="0.8" fontFamily="JetBrains Mono, monospace" fontSize="10">
        Client
      </text>
      <text x="62" y="108" textAnchor="middle" fill="currentColor" fillOpacity="0.45" fontFamily="JetBrains Mono, monospace" fontSize="8.5">
        JSON / HTTP
      </text>

      {/* Arrows */}
      <path d="M104 86H134M134 104H104" stroke="#38bdf8" strokeOpacity="0.7" strokeWidth="1.8" strokeLinecap="round" />

      {/* Express Server */}
      <rect x="138" y="42" width="100" height="106" rx="12" fill="#818cf8" fillOpacity="0.12" stroke="#818cf8" strokeOpacity="0.55" />
      <text x="188" y="68" textAnchor="middle" fill="currentColor" fillOpacity="0.9" fontFamily="JetBrains Mono, monospace" fontSize="10.5" fontWeight="600">
        Express.js
      </text>
      <rect x="152" y="80" width="72" height="14" rx="4" fill="currentColor" fillOpacity="0.08" />
      <text x="188" y="90" textAnchor="middle" fill="#38bdf8" fontFamily="JetBrains Mono, monospace" fontSize="8.2">
        GET /items
      </text>
      <rect x="152" y="100" width="72" height="14" rx="4" fill="currentColor" fillOpacity="0.08" />
      <text x="188" y="110" textAnchor="middle" fill="#34d399" fontFamily="JetBrains Mono, monospace" fontSize="8.2">
        POST /items
      </text>
      <text x="188" y="135" textAnchor="middle" fill="currentColor" fillOpacity="0.5" fontFamily="JetBrains Mono, monospace" fontSize="8.5">
        Node.js runtime
      </text>

      {/* DB Arrow */}
      <path d="M242 95H268" stroke="#818cf8" strokeOpacity="0.75" strokeWidth="1.8" strokeLinecap="round" />

      {/* MongoDB Cylinder */}
      <ellipse cx="304" cy="72" rx="32" ry="11" fill="#34d399" fillOpacity="0.16" stroke="#34d399" strokeOpacity="0.6" />
      <path d="M272 72V116C272 122 286 127 304 127C322 127 336 122 336 116V72" fill="#34d399" fillOpacity="0.08" stroke="#34d399" strokeOpacity="0.55" />
      <text x="304" y="104" textAnchor="middle" fill="currentColor" fillOpacity="0.85" fontFamily="JetBrains Mono, monospace" fontSize="9.3">
        MongoDB
      </text>
    </svg>
  );
}
