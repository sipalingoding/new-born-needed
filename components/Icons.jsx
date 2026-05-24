export default function Icon({ name, size = 24, tint = "#C97B5C", soft = "rgba(201,123,92,0.18)" }) {
  const s = { width: size, height: size, display: "block" };
  const SW = 1.6;
  const stroke = tint;
  const fill = soft;
  const common = { fill: "none", stroke, strokeWidth: SW, strokeLinecap: "round", strokeLinejoin: "round" };
  const filled = { fill, stroke, strokeWidth: SW, strokeLinecap: "round", strokeLinejoin: "round" };

  switch (name) {
    case "mom":
      return (
        <svg viewBox="0 0 28 28" style={s}>
          <circle cx="14" cy="8" r="3.2" {...filled}/>
          <path d="M7.5 22c0-3.6 2.9-6.5 6.5-6.5s6.5 2.9 6.5 6.5" {...filled}/>
          <path d="M14 11.5v2" {...common}/>
          <circle cx="11.5" cy="19" r="0.8" fill={stroke}/>
        </svg>
      );
    case "bottle":
      return (
        <svg viewBox="0 0 28 28" style={s}>
          <path d="M10 5h8v2.5l-1 1.5v12a3 3 0 0 1-3 3h0a3 3 0 0 1-3-3v-12l-1-1.5V5z" {...filled}/>
          <path d="M11 13h6" {...common}/>
          <path d="M11 16.5h6" {...common}/>
        </svg>
      );
    case "bath":
      return (
        <svg viewBox="0 0 28 28" style={s}>
          <path d="M4 14h20l-1.5 6a3 3 0 0 1-3 2.5H8.5a3 3 0 0 1-3-2.5L4 14z" {...filled}/>
          <path d="M9 11V7a2.5 2.5 0 0 1 5 0" {...common}/>
          <circle cx="9" cy="11" r="1.2" {...common}/>
        </svg>
      );
    case "kit":
      return (
        <svg viewBox="0 0 28 28" style={s}>
          <rect x="4" y="8" width="20" height="14" rx="2.5" {...filled}/>
          <path d="M10 8V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" {...common}/>
          <path d="M14 12v6M11 15h6" {...common}/>
        </svg>
      );
    case "moon":
      return (
        <svg viewBox="0 0 28 28" style={s}>
          <path d="M21 17.5A9 9 0 1 1 10.5 7c-.3 4.7 3.2 9.3 10.5 10.5z" {...filled}/>
          <circle cx="19" cy="9" r="0.8" fill={stroke}/>
          <circle cx="22" cy="13" r="0.6" fill={stroke}/>
        </svg>
      );
    case "shirt":
      return (
        <svg viewBox="0 0 28 28" style={s}>
          <path d="M9 5l-5 3 2 4 2-1v12h12V11l2 1 2-4-5-3-3 2-2 1-2-1-1-2z" {...filled}/>
        </svg>
      );
    case "wash":
      return (
        <svg viewBox="0 0 28 28" style={s}>
          <rect x="5" y="4" width="18" height="20" rx="2.5" {...filled}/>
          <circle cx="14" cy="15" r="5" {...common}/>
          <path d="M11 14a3 3 0 0 1 3-3" {...common}/>
          <circle cx="9" cy="8" r="0.8" fill={stroke}/>
        </svg>
      );
    case "star":
      return (
        <svg viewBox="0 0 28 28" style={s}>
          <path d="M14 4l2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" {...filled}/>
        </svg>
      );
    case "pad":
      return (
        <svg viewBox="0 0 28 28" style={s}>
          <path d="M9 5h10l-1 9v6a4 4 0 0 1-4 4 4 4 0 0 1-4-4v-6z" {...filled}/>
          <path d="M11 12h6" {...common}/>
        </svg>
      );
    case "bra":
      return (
        <svg viewBox="0 0 28 28" style={s}>
          <path d="M3 11c2 4 5 6 5 8M25 11c-2 4-5 6-5 8" {...common}/>
          <path d="M3 11c4-1 7-1 11-1s7 0 11 1" {...common}/>
          <circle cx="9" cy="15" r="3.5" {...filled}/>
          <circle cx="19" cy="15" r="3.5" {...filled}/>
        </svg>
      );
    case "pump":
      return (
        <svg viewBox="0 0 28 28" style={s}>
          <path d="M8 11a6 6 0 0 1 12 0v1H8z" {...filled}/>
          <rect x="11" y="12" width="6" height="11" rx="1.5" {...filled}/>
          <path d="M14 15v3" {...common}/>
        </svg>
      );
    case "bag":
      return (
        <svg viewBox="0 0 28 28" style={s}>
          <path d="M7 9h14l-1.5 13a2 2 0 0 1-2 1.8H10.5a2 2 0 0 1-2-1.8z" {...filled}/>
          <path d="M10 9V7a4 4 0 0 1 8 0v2" {...common}/>
        </svg>
      );
    case "pillow":
      return (
        <svg viewBox="0 0 28 28" style={s}>
          <path d="M5 10c2-3 8-3 9-3s7 0 9 3-1 8 0 10-7 3-9 3-11-1-9-3 2-7 0-10z" {...filled}/>
        </svg>
      );
    case "wedge":
      return (
        <svg viewBox="0 0 28 28" style={s}>
          <path d="M4 22h20l-2-12a4 4 0 0 0-4-3.5h-8a4 4 0 0 0-4 3.5z" {...filled}/>
          <path d="M9 14c2-1 6-1 10 0" {...common}/>
        </svg>
      );
    case "tub":
      return (
        <svg viewBox="0 0 28 28" style={s}>
          <path d="M3 12h22l-1.5 8a3 3 0 0 1-3 2.5H7.5a3 3 0 0 1-3-2.5z" {...filled}/>
          <path d="M7 12V8a3 3 0 0 1 3-3" {...common}/>
          <circle cx="10" cy="8" r="1.3" {...common}/>
        </svg>
      );
    case "cloth":
      return (
        <svg viewBox="0 0 28 28" style={s}>
          <rect x="5" y="6" width="18" height="16" rx="2" {...filled}/>
          <path d="M9 10h10M9 14h10M9 18h6" {...common}/>
        </svg>
      );
    case "towel":
      return (
        <svg viewBox="0 0 28 28" style={s}>
          <path d="M7 4h14v18a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2z" {...filled}/>
          <path d="M10 8v12M14 8v12M18 8v12" {...common}/>
        </svg>
      );
    case "mat":
      return (
        <svg viewBox="0 0 28 28" style={s}>
          <rect x="4" y="8" width="20" height="12" rx="2" {...filled}/>
          <circle cx="9" cy="14" r="1" fill={stroke}/>
          <circle cx="14" cy="14" r="1" fill={stroke}/>
          <circle cx="19" cy="14" r="1" fill={stroke}/>
        </svg>
      );
    case "jar":
      return (
        <svg viewBox="0 0 28 28" style={s}>
          <rect x="8" y="9" width="12" height="13" rx="2" {...filled}/>
          <rect x="10" y="5" width="8" height="4" rx="1" {...filled}/>
          <path d="M11 14h6M11 17h6" {...common}/>
        </svg>
      );
    case "lotion":
      return (
        <svg viewBox="0 0 28 28" style={s}>
          <path d="M9 11h10v10a2 2 0 0 1-2 2h-6a2 2 0 0 1-2-2z" {...filled}/>
          <path d="M11 11V8h6v3M13 4h5l-2 3" {...common}/>
        </svg>
      );
    case "tube":
      return (
        <svg viewBox="0 0 28 28" style={s}>
          <path d="M8 8h12v13a3 3 0 0 1-3 3h-6a3 3 0 0 1-3-3z" {...filled}/>
          <path d="M8 8c0-2 1.5-3 3-3h6c1.5 0 3 1 3 3" {...common}/>
          <path d="M11 13h6" {...common}/>
        </svg>
      );
    case "cologne":
      return (
        <svg viewBox="0 0 28 28" style={s}>
          <rect x="8" y="10" width="12" height="13" rx="2" {...filled}/>
          <rect x="11" y="5" width="6" height="5" rx="1" {...common}/>
          <path d="M12 16h4" {...common}/>
        </svg>
      );
    case "soap":
      return (
        <svg viewBox="0 0 28 28" style={s}>
          <rect x="6" y="9" width="16" height="11" rx="3" {...filled}/>
          <circle cx="20" cy="6" r="1" fill={stroke}/>
          <circle cx="22" cy="9" r="0.7" fill={stroke}/>
          <path d="M9 14c2-1 4-1 6 0" {...common}/>
        </svg>
      );
    case "cotton":
      return (
        <svg viewBox="0 0 28 28" style={s}>
          <circle cx="14" cy="14" r="9" {...filled}/>
          <circle cx="11" cy="12" r="2" {...common}/>
          <circle cx="17" cy="15" r="1.5" {...common}/>
        </svg>
      );
    case "wipe":
      return (
        <svg viewBox="0 0 28 28" style={s}>
          <rect x="4" y="7" width="20" height="14" rx="3" {...filled}/>
          <path d="M10 11h8M10 14h8M10 17h5" {...common}/>
        </svg>
      );
    case "clipper":
      return (
        <svg viewBox="0 0 28 28" style={s}>
          <path d="M7 5l8 7-3 3 6 6 4-4-6-6-3 3-7-8z" {...filled}/>
        </svg>
      );
    case "comb":
      return (
        <svg viewBox="0 0 28 28" style={s}>
          <rect x="4" y="9" width="20" height="6" rx="1.5" {...filled}/>
          <path d="M7 15v5M11 15v5M15 15v5M19 15v5" {...common}/>
        </svg>
      );
    case "tongue":
      return (
        <svg viewBox="0 0 28 28" style={s}>
          <ellipse cx="14" cy="18" rx="6" ry="5" {...filled}/>
          <rect x="12" y="3" width="4" height="11" rx="1.5" {...filled}/>
        </svg>
      );
    case "nose":
      return (
        <svg viewBox="0 0 28 28" style={s}>
          <path d="M14 5c-3 3-5 6-5 9a5 5 0 0 0 10 0c0-3-2-6-5-9z" {...filled}/>
          <circle cx="12.5" cy="15" r="0.8" fill={stroke}/>
          <circle cx="15.5" cy="15" r="0.8" fill={stroke}/>
        </svg>
      );
    case "thermo":
      return (
        <svg viewBox="0 0 28 28" style={s}>
          <rect x="11" y="3" width="6" height="17" rx="3" {...filled}/>
          <circle cx="14" cy="22" r="3" {...filled}/>
          <path d="M14 8v10" {...common}/>
        </svg>
      );
    case "bed":
      return (
        <svg viewBox="0 0 28 28" style={s}>
          <path d="M3 18v-4a3 3 0 0 1 3-3h16a3 3 0 0 1 3 3v4M3 18v4M25 18v4M3 18h22" {...filled}/>
          <circle cx="8" cy="13.5" r="1.5" {...common}/>
        </svg>
      );
    case "net":
      return (
        <svg viewBox="0 0 28 28" style={s}>
          <path d="M14 4c5 0 9 4 9 9v10H5V13c0-5 4-9 9-9z" {...filled}/>
          <path d="M9 13h10M9 17h10M9 21h10" {...common}/>
          <path d="M14 4v19" {...common}/>
        </svg>
      );
    case "blanket":
      return (
        <svg viewBox="0 0 28 28" style={s}>
          <path d="M5 6h18v14a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3z" {...filled}/>
          <path d="M5 10h18M9 6v17M14 6v17M19 6v17" {...common}/>
        </svg>
      );
    case "set":
      return (
        <svg viewBox="0 0 28 28" style={s}>
          <path d="M6 6l-2 3 2 1v10h7v-4h2v4h7V10l2-1-2-3-3 1-1 1-3 1-3-1-1-1z" {...filled}/>
        </svg>
      );
    case "swaddle":
      return (
        <svg viewBox="0 0 28 28" style={s}>
          <path d="M14 4c5 0 9 4 9 9v6a5 5 0 0 1-5 5h-8a5 5 0 0 1-5-5v-6c0-5 4-9 9-9z" {...filled}/>
          <circle cx="12" cy="11" r="0.8" fill={stroke}/>
          <circle cx="16" cy="11" r="0.8" fill={stroke}/>
          <path d="M12 15c1 1 3 1 4 0" {...common}/>
        </svg>
      );
    case "tee":
      return (
        <svg viewBox="0 0 28 28" style={s}>
          <path d="M9 6l-4 3 2 3 2-1v11h10V11l2 1 2-3-4-3-2 2h-6z" {...filled}/>
        </svg>
      );
    case "jumper":
      return (
        <svg viewBox="0 0 28 28" style={s}>
          <path d="M9 5l-3 4 2 2v9a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3v-9l2-2-3-4-2 2h-6z" {...filled}/>
          <circle cx="14" cy="14" r="0.8" fill={stroke}/>
          <circle cx="14" cy="17" r="0.8" fill={stroke}/>
        </svg>
      );
    case "basket":
      return (
        <svg viewBox="0 0 28 28" style={s}>
          <path d="M5 9h18l-2 13a2 2 0 0 1-2 1.8H9a2 2 0 0 1-2-1.8z" {...filled}/>
          <path d="M5 9l3-5h12l3 5M10 14v6M14 14v6M18 14v6" {...common}/>
        </svg>
      );
    case "detergent":
      return (
        <svg viewBox="0 0 28 28" style={s}>
          <rect x="7" y="8" width="14" height="16" rx="2" {...filled}/>
          <path d="M11 8V5h6v3" {...common}/>
          <rect x="10" y="12" width="8" height="5" rx="0.5" {...common}/>
        </svg>
      );
    case "brush":
      return (
        <svg viewBox="0 0 28 28" style={s}>
          <path d="M9 3a3 3 0 0 1 3 3v9a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3z" {...filled}/>
          <path d="M9 18v6" {...common}/>
          <path d="M4 8h2M4 11h2M12 8h2M12 11h2" {...common}/>
        </svg>
      );
    case "drawer":
      return (
        <svg viewBox="0 0 28 28" style={s}>
          <rect x="4" y="5" width="20" height="18" rx="2" {...filled}/>
          <path d="M4 11h20M4 17h20" {...common}/>
          <circle cx="14" cy="8" r="0.7" fill={stroke}/>
          <circle cx="14" cy="14" r="0.7" fill={stroke}/>
          <circle cx="14" cy="20" r="0.7" fill={stroke}/>
        </svg>
      );
    case "zip":
      return (
        <svg viewBox="0 0 28 28" style={s}>
          <rect x="5" y="6" width="18" height="17" rx="2" {...filled}/>
          <path d="M5 11h18M14 6v-2M14 11v12" {...common}/>
          <circle cx="14" cy="15" r="1.2" {...common}/>
        </svg>
      );
    case "carrier":
      return (
        <svg viewBox="0 0 28 28" style={s}>
          <path d="M5 8c4-3 14-3 18 0v6a9 9 0 0 1-18 0z" {...filled}/>
          <path d="M5 8l-2 5M23 8l2 5" {...common}/>
          <circle cx="14" cy="13" r="2" {...common}/>
        </svg>
      );
    case "gauze":
      return (
        <svg viewBox="0 0 28 28" style={s}>
          <rect x="5" y="7" width="18" height="14" rx="1.5" {...filled}/>
          <path d="M5 11h18M5 17h18M9 7v14M19 7v14" {...common}/>
        </svg>
      );
    case "divider":
      return (
        <svg viewBox="0 0 28 28" style={s}>
          <rect x="4" y="7" width="20" height="14" rx="1.5" {...filled}/>
          <path d="M10 7v14M18 7v14" {...common}/>
        </svg>
      );
    case "diaper":
      return (
        <svg viewBox="0 0 28 28" style={s}>
          <path d="M4 8h20l-3 9a4 4 0 0 1-3.5 2.5h-7A4 4 0 0 1 7 17z" {...filled}/>
          <path d="M4 8c2-1 4-1 6 0M24 8c-2-1-4-1-6 0M11 13h6" {...common}/>
        </svg>
      );
    case "plus":
      return (
        <svg viewBox="0 0 28 28" style={s}>
          <path d="M14 6v16M6 14h16" {...common}/>
        </svg>
      );
    case "edit":
      return (
        <svg viewBox="0 0 28 28" style={s}>
          <path d="M5 23l1-5 12-12 4 4-12 12z" {...filled}/>
          <path d="M16 8l4 4" {...common}/>
        </svg>
      );
    case "trash":
      return (
        <svg viewBox="0 0 28 28" style={s}>
          <path d="M6 8h16l-1.5 14a2 2 0 0 1-2 1.8H9.5a2 2 0 0 1-2-1.8z" {...filled}/>
          <path d="M10 8V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v3M11 12v7M17 12v7M4 8h20" {...common}/>
        </svg>
      );
    case "check":
      return (
        <svg viewBox="0 0 28 28" style={s}>
          <path d="M5 14l5 5 13-13" {...common}/>
        </svg>
      );
    case "x":
      return (
        <svg viewBox="0 0 28 28" style={s}>
          <path d="M7 7l14 14M21 7L7 21" {...common}/>
        </svg>
      );
    case "search":
      return (
        <svg viewBox="0 0 28 28" style={s}>
          <circle cx="12" cy="12" r="7" {...common}/>
          <path d="M17 17l5 5" {...common}/>
        </svg>
      );
    case "chevron":
      return (
        <svg viewBox="0 0 28 28" style={s}>
          <path d="M10 7l7 7-7 7" {...common}/>
        </svg>
      );
    case "spark":
      return (
        <svg viewBox="0 0 28 28" style={s}>
          <path d="M14 3v8M14 17v8M3 14h8M17 14h8M7 7l5 5M16 16l5 5M21 7l-5 5M12 16l-5 5" {...common}/>
        </svg>
      );
    case "cart":
      return (
        <svg viewBox="0 0 28 28" style={s}>
          <path d="M4 5h3l3 13h11l2-9H8" {...filled}/>
          <circle cx="11" cy="22" r="1.6" {...common}/>
          <circle cx="19" cy="22" r="1.6" {...common}/>
        </svg>
      );
    case "calendar":
      return (
        <svg viewBox="0 0 28 28" style={s}>
          <rect x="4" y="6" width="20" height="18" rx="2.5" {...filled}/>
          <path d="M4 11h20M9 3v5M19 3v5" {...common}/>
          <circle cx="9" cy="16" r="0.8" fill={stroke}/>
          <circle cx="14" cy="16" r="0.8" fill={stroke}/>
          <circle cx="19" cy="16" r="0.8" fill={stroke}/>
          <circle cx="9" cy="20" r="0.8" fill={stroke}/>
        </svg>
      );
    case "heart":
      return (
        <svg viewBox="0 0 28 28" style={s}>
          <path d="M14 23s-9-5.5-9-12a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6.5-9 12-9 12z" {...filled}/>
        </svg>
      );
    case "tick":
      return (
        <svg viewBox="0 0 28 28" style={s}>
          <circle cx="14" cy="14" r="10" {...filled}/>
          <path d="M9 14l4 4 7-8" stroke="#fff" strokeWidth={SW + 0.4} fill="none" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 28 28" style={s}>
          <rect x="6" y="6" width="16" height="16" rx="3" {...filled}/>
        </svg>
      );
  }
}
