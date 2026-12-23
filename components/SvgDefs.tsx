export default function SvgDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute", width: "0", height: "0", overflow: "hidden" }} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="capGold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E8BE68" />
          <stop offset=".45" stopColor="#C8922A" />
          <stop offset="1" stopColor="#94661A" />
        </linearGradient>
        <linearGradient id="capCream" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset=".5" stopColor="#F3EEE4" />
          <stop offset="1" stopColor="#D8CFBF" />
        </linearGradient>
        <linearGradient id="capGreen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4ADB83" />
          <stop offset=".45" stopColor="#19C158" />
          <stop offset="1" stopColor="#0B8A3E" />
        </linearGradient>
        <linearGradient id="capNavy" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3E5266" />
          <stop offset=".45" stopColor="#1B2733" />
          <stop offset="1" stopColor="#0A1219" />
        </linearGradient>
        <radialGradient id="softgelG" cx=".38" cy=".32" r=".75">
          <stop offset="0" stopColor="#FFF0C2" />
          <stop offset=".35" stopColor="#F0C25E" />
          <stop offset=".8" stopColor="#C98A22" />
          <stop offset="1" stopColor="#9C6410" />
        </radialGradient>
        <radialGradient id="tabletG" cx=".38" cy=".32" r=".8">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset=".6" stopColor="#EEF1EF" />
          <stop offset="1" stopColor="#C9D0CB" />
        </radialGradient>
        <linearGradient id="film" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset=".55" stopColor="#F4F7F5" />
          <stop offset="1" stopColor="#E4EAE6" />
        </linearGradient>
        <linearGradient id="sheen" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset=".5" stopColor="#fff" stopOpacity=".75" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="navyBody" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#33475A" />
          <stop offset=".07" stopColor="#1A2733" />
          <stop offset=".55" stopColor="#101B25" />
          <stop offset=".93" stopColor="#15222D" />
          <stop offset="1" stopColor="#2A3B4B" />
        </linearGradient>
        <linearGradient id="screenG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#22425A" />
          <stop offset="1" stopColor="#0F1923" />
        </linearGradient>
        <linearGradient id="glare" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".18" />
          <stop offset=".5" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="nfcGlow">
          <stop offset="0" stopColor="#19C158" stopOpacity=".42" />
          <stop offset="1" stopColor="#19C158" stopOpacity="0" />
        </radialGradient>
        <pattern id="serr" width="2.4" height="10" patternUnits="userSpaceOnUse">
          <rect width="2.4" height="10" fill="#EEF2EF" />
          <line x1="1.2" y1="0" x2="1.2" y2="10" stroke="#D3DAD5" strokeWidth=".7" />
        </pattern>
        <pattern id="dotgrid" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="5" cy="5" r=".55" fill="#C3CCC6" /></pattern>
        <filter id="sh" x="-30%" y="-30%" width="160%" height="170%">
          <feDropShadow dx="0" dy="3" stdDeviation="3.2" floodColor="#0F1923" floodOpacity=".16" />
        </filter>
        <filter id="shSoft" x="-30%" y="-30%" width="160%" height="170%">
          <feDropShadow dx="0" dy="1.5" stdDeviation="1.4" floodColor="#0F1923" floodOpacity=".18" />
        </filter>
        <filter id="blur6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6" /></filter>
        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.2" /></filter>
      </defs>
      <symbol id="cap-gold" viewBox="0 0 44 18">
        <rect x="1" y="1" width="42" height="16" rx="8" fill="url(#capCream)" />
        <path d="M9 1h13v16H9a8 8 0 0 1 0-16Z" fill="url(#capGold)" />
        <path d="M22 1.4v15.2" stroke="#0F1923" strokeOpacity=".14" strokeWidth=".7" />
        <rect x="1" y="1" width="42" height="16" rx="8" fill="none" stroke="#0F1923" strokeOpacity=".14" strokeWidth=".6" />
        <rect x="5" y="3.4" width="33" height="2.4" rx="1.2" fill="#fff" opacity=".6" />
      </symbol>
      <symbol id="cap-green" viewBox="0 0 44 18">
        <rect x="1" y="1" width="42" height="16" rx="8" fill="url(#capCream)" />
        <path d="M9 1h13v16H9a8 8 0 0 1 0-16Z" fill="url(#capGreen)" />
        <path d="M22 1.4v15.2" stroke="#0F1923" strokeOpacity=".14" strokeWidth=".7" />
        <rect x="1" y="1" width="42" height="16" rx="8" fill="none" stroke="#0F1923" strokeOpacity=".14" strokeWidth=".6" />
        <rect x="5" y="3.4" width="33" height="2.4" rx="1.2" fill="#fff" opacity=".6" />
      </symbol>
      <symbol id="cap-navy" viewBox="0 0 44 18">
        <rect x="1" y="1" width="42" height="16" rx="8" fill="url(#capCream)" />
        <path d="M9 1h13v16H9a8 8 0 0 1 0-16Z" fill="url(#capNavy)" />
        <path d="M22 1.4v15.2" stroke="#0F1923" strokeOpacity=".14" strokeWidth=".7" />
        <rect x="1" y="1" width="42" height="16" rx="8" fill="none" stroke="#0F1923" strokeOpacity=".14" strokeWidth=".6" />
        <rect x="5" y="3.4" width="33" height="2.4" rx="1.2" fill="#fff" opacity=".55" />
      </symbol>
      <symbol id="softgel" viewBox="0 0 34 20">
        <ellipse cx="17" cy="10" rx="15.5" ry="8.6" fill="url(#softgelG)" />
        <path d="M2.2 10.4c5 1.4 24.6 1.4 29.6 0" stroke="#7A4A08" strokeOpacity=".22" strokeWidth=".6" fill="none" />
        <ellipse cx="12" cy="6.2" rx="6.5" ry="1.9" fill="#fff" opacity=".62" />
        <ellipse cx="17" cy="10" rx="15.5" ry="8.6" fill="none" stroke="#7A4A08" strokeOpacity=".2" strokeWidth=".5" />
      </symbol>
      <symbol id="tablet" viewBox="0 0 22 22">
        <circle cx="11" cy="11" r="10" fill="url(#tabletG)" stroke="#0F1923" strokeOpacity=".13" strokeWidth=".6" />
        <path d="M4.6 11h12.8" stroke="#0F1923" strokeOpacity=".16" strokeWidth=".8" />
        <path d="M5.5 7a7 7 0 0 1 5-3" stroke="#fff" strokeWidth="1.2" strokeLinecap="round" opacity=".9" fill="none" />
      </symbol>
      <symbol id="sachet" viewBox="0 0 132 88">
        <path d="M6 8 L7.20 5.80 L8.40 8 L9.60 5.80 L10.80 8 L12.00 5.80 L13.20 8 L14.40 5.80 L15.60 8 L16.80 5.80 L18.00 8 L19.20 5.80 L20.40 8 L21.60 5.80 L22.80 8 L24.00 5.80 L25.20 8 L26.40 5.80 L27.60 8 L28.80 5.80 L30.00 8 L31.20 5.80 L32.40 8 L33.60 5.80 L34.80 8 L36.00 5.80 L37.20 8 L38.40 5.80 L39.60 8 L40.80 5.80 L42.00 8 L43.20 5.80 L44.40 8 L45.60 5.80 L46.80 8 L48.00 5.80 L49.20 8 L50.40 5.80 L51.60 8 L52.80 5.80 L54.00 8 L55.20 5.80 L56.40 8 L57.60 5.80 L58.80 8 L60.00 5.80 L61.20 8 L62.40 5.80 L63.60 8 L64.80 5.80 L66.00 8 L67.20 5.80 L68.40 8 L69.60 5.80 L70.80 8 L72.00 5.80 L73.20 8 L74.40 5.80 L75.60 8 L76.80 5.80 L78.00 8 L79.20 5.80 L80.40 8 L81.60 5.80 L82.80 8 L84.00 5.80 L85.20 8 L86.40 5.80 L87.60 8 L88.80 5.80 L90.00 8 L91.20 5.80 L92.40 8 L93.60 5.80 L94.80 8 L96.00 5.80 L97.20 8 L98.40 5.80 L99.60 8 L100.80 5.80 L102.00 8 L103.20 5.80 L104.40 8 L105.60 5.80 L106.80 8 L108.00 5.80 L109.20 8 L110.40 5.80 L111.60 8 L112.80 5.80 L114.00 8 L115.20 5.80 L116.40 8 L117.60 5.80 L118.80 8 L120.00 5.80 L121.20 8 L122.40 5.80 L123.60 8 L124.80 5.80 L126.00 8 L126 80  L124.80 82.20 L123.60 80 L122.40 82.20 L121.20 80 L120.00 82.20 L118.80 80 L117.60 82.20 L116.40 80 L115.20 82.20 L114.00 80 L112.80 82.20 L111.60 80 L110.40 82.20 L109.20 80 L108.00 82.20 L106.80 80 L105.60 82.20 L104.40 80 L103.20 82.20 L102.00 80 L100.80 82.20 L99.60 80 L98.40 82.20 L97.20 80 L96.00 82.20 L94.80 80 L93.60 82.20 L92.40 80 L91.20 82.20 L90.00 80 L88.80 82.20 L87.60 80 L86.40 82.20 L85.20 80 L84.00 82.20 L82.80 80 L81.60 82.20 L80.40 80 L79.20 82.20 L78.00 80 L76.80 82.20 L75.60 80 L74.40 82.20 L73.20 80 L72.00 82.20 L70.80 80 L69.60 82.20 L68.40 80 L67.20 82.20 L66.00 80 L64.80 82.20 L63.60 80 L62.40 82.20 L61.20 80 L60.00 82.20 L58.80 80 L57.60 82.20 L56.40 80 L55.20 82.20 L54.00 80 L52.80 82.20 L51.60 80 L50.40 82.20 L49.20 80 L48.00 82.20 L46.80 80 L45.60 82.20 L44.40 80 L43.20 82.20 L42.00 80 L40.80 82.20 L39.60 80 L38.40 82.20 L37.20 80 L36.00 82.20 L34.80 80 L33.60 82.20 L32.40 80 L31.20 82.20 L30.00 80 L28.80 82.20 L27.60 80 L26.40 82.20 L25.20 80 L24.00 82.20 L22.80 80 L21.60 82.20 L20.40 80 L19.20 82.20 L18.00 80 L16.80 82.20 L15.60 80 L14.40 82.20 L13.20 80 L12.00 82.20 L10.80 80 L9.60 82.20 L8.40 80 L7.20 82.20 L6.00 80 Z" fill="url(#film)" stroke="#D6DDD8" strokeWidth=".7" />
        <rect x="6" y="8" width="120" height="11" fill="url(#serr)" />
        <rect x="6" y="69" width="120" height="11" fill="url(#serr)" />
        <line x1="6" y1="19" x2="126" y2="19" stroke="#D6DDD8" strokeWidth=".6" />
        <line x1="6" y1="69" x2="126" y2="69" stroke="#D6DDD8" strokeWidth=".6" />
        <rect x="14" y="25" width="30" height="38" rx="2.5" fill="#0F1923" />
        <rect x="18.5" y="30" width="10" height="2.2" rx="1.1" fill="#19C158" />
        <text x="18.5" y="44" fontFamily="Pretendard,sans-serif" fontSize="8.2" fontWeight="800" fill="#fff">밀접</text>
        <rect x="18.5" y="49.5" width="20" height="1.4" rx=".7" fill="#fff" opacity=".42" />
        <rect x="18.5" y="53.5" width="14" height="1.4" rx=".7" fill="#fff" opacity=".42" />
        <rect x="18.5" y="57.5" width="17" height="1.4" rx=".7" fill="#C8922A" opacity=".8" />
        <rect x="51" y="25" width="67" height="38" rx="4" fill="#FBFCFB" stroke="#E1E7E3" strokeWidth=".7" />
        <use href="#cap-gold" x="55" y="29" width="30" height="12.3" transform="rotate(-10 70 35)" />
        <use href="#softgel" x="88" y="28" width="25" height="14.7" />
        <use href="#tablet" x="58" y="44.5" width="15" height="15" />
        <use href="#cap-green" x="80" y="46" width="30" height="12.3" transform="rotate(7 95 52)" />
        <path d="M30 8h26L32 80H6V60Z" fill="url(#sheen)" opacity=".55" />
      </symbol>
      <symbol id="i-nfc" viewBox="0 0 24 24">
        <rect x="4" y="3" width="10" height="18" rx="2.2" />
        <path d="M8 18h2" />
        <path style={{ stroke: "var(--ac,currentColor)" }} d="M17 9.5a4 4 0 0 1 0 5M19.6 7.3a7.2 7.2 0 0 1 0 9.4" />
      </symbol>
      <symbol id="i-pin" viewBox="0 0 24 24">
        <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" />
        <circle style={{ stroke: "var(--ac,currentColor)" }} cx="12" cy="10" r="2.4" />
      </symbol>
      <symbol id="i-users" viewBox="0 0 24 24">
        <circle cx="9" cy="8.5" r="3.2" />
        <path d="M3.5 19.5c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5" />
        <circle style={{ stroke: "var(--ac,currentColor)" }} cx="16.6" cy="9.4" r="2.5" />
        <path style={{ stroke: "var(--ac,currentColor)" }} d="M16.2 14.5c2.4.1 4 1.7 4.4 4.5" />
      </symbol>
      <symbol id="i-chart" viewBox="0 0 24 24">
        <path d="M4 4v16h16" />
        <path style={{ stroke: "var(--ac,currentColor)" }} d="M7.5 15l3.5-4 3 2.5 5-6" />
      </symbol>
      <symbol id="i-home" viewBox="0 0 24 24">
        <path d="M4 10.5 12 4l8 6.5V20H4z" />
        <path style={{ stroke: "var(--ac,currentColor)" }} d="M10 20v-5h4v5" />
      </symbol>
      <symbol id="i-user" viewBox="0 0 24 24"><circle cx="12" cy="8.5" r="3.6" /><path d="M5 20c.8-3.6 3.6-5.6 7-5.6s6.2 2 7 5.6" /></symbol>
      <symbol id="i-bell" viewBox="0 0 24 24"><path d="M6.5 16.5V11a5.5 5.5 0 0 1 11 0v5.5l1.5 1.5H5z" /><path d="M10 20.5h4" /></symbol>
      <symbol id="i-moon" viewBox="0 0 24 24"><path d="M19 14.5A7.5 7.5 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5Z" /></symbol>
      <symbol id="i-stock" viewBox="0 0 24 24">
        <path d="M8.6 3.5h5M9.3 3.5v2.4L7 8.6V19.2c0 .7.6 1.3 1.3 1.3H13" />
        <path d="M13 3.5v2.4l1.4 1.6" />
        <path d="M7 12h6.5" />
        <circle style={{ stroke: "var(--ac,currentColor)" }} cx="17.2" cy="16.4" r="3.8" />
        <path style={{ stroke: "var(--ac,currentColor)" }} d="M17.2 14.6v1.9l1.3.9" />
      </symbol>
      <symbol id="i-bag" viewBox="0 0 24 24">
        <path d="M4.5 8.5h15l-1 11.5h-13z" />
        <path d="M9 8.5V6.5a3 3 0 0 1 6 0v2" />
        <rect style={{ stroke: "var(--ac,currentColor)" }} x="8.4" y="12.1" width="7.2" height="4.4" rx="2.2" />
        <path style={{ stroke: "var(--ac,currentColor)" }} d="M12 12.1v4.4" />
      </symbol>
      <symbol id="i-mismatch" viewBox="0 0 24 24">
        <g transform="rotate(-35 9.5 13)"><rect x="3.6" y="10.2" width="11.8" height="5.6" rx="2.8" /><path d="M9.5 10.2v5.6" /></g>
        <circle style={{ stroke: "var(--ac,currentColor)" }} cx="17.6" cy="6.8" r="3.6" />
        <path style={{ stroke: "var(--ac,currentColor)" }} d="M16.5 5.9a1.15 1.15 0 1 1 1.55 1.08c-.32.13-.45.38-.45.7" />
        <path style={{ stroke: "var(--ac,currentColor)" }} d="M17.6 9h.01" />
      </symbol>
      <symbol id="i-revenue" viewBox="0 0 24 24">
        <rect x="3.5" y="5" width="17" height="14" rx="2" />
        <path d="M3.5 9h17" />
        <path style={{ stroke: "var(--ac,currentColor)" }} d="M7 15.5l3-3 2.5 2 4.5-4.5" />
      </symbol>
      <symbol id="i-repeat" viewBox="0 0 24 24">
        <path d="M17 4.5 19.5 7 17 9.5" />
        <path d="M4.5 12v-2a3 3 0 0 1 3-3h12" />
        <path d="M7 19.5 4.5 17 7 14.5" />
        <path d="M19.5 12v2a3 3 0 0 1-3 3h-12" />
        <circle style={{ stroke: "var(--ac,currentColor)" }} cx="12" cy="12" r="1.5" />
      </symbol>
      <symbol id="i-service" viewBox="0 0 24 24">
        <rect x="4" y="3.5" width="8" height="17" rx="2" />
        <path d="M4 8h8M4 16h8" />
        <path style={{ stroke: "var(--ac,currentColor)" }} d="M16 10.2a3.2 3.2 0 0 0 4.2 3.6l-3.4 3.4a1.3 1.3 0 0 1-1.84-1.84l3.4-3.4" />
      </symbol>
      <symbol id="i-footprint" viewBox="0 0 24 24">
        <path d="M5 8.8 12 5l7 3.8v7.4L12 20l-7-3.8z" />
        <path d="M5 8.8 12 12.6l7-3.8M12 12.6V20" />
        <path style={{ stroke: "var(--ac,currentColor)" }} d="M2.6 18.6l2 1.1M2.6 18.6v-2.4" />
      </symbol>
      <symbol id="i-kiosk" viewBox="0 0 24 24">
        <rect x="7" y="2.5" width="10" height="19" rx="2" />
        <rect x="9" y="5" width="6" height="5" rx="1" />
        <circle style={{ stroke: "var(--ac,currentColor)" }} cx="12" cy="13.6" r="1.6" />
        <path d="M9.5 17.6h5" />
      </symbol>
      <symbol id="i-spark" viewBox="0 0 24 24">
        <path style={{ stroke: "var(--ac,currentColor)" }} d="M12 4l1.6 4.4L18 10l-4.4 1.6L12 16l-1.6-4.4L6 10l4.4-1.6z" />
      </symbol>
      <symbol id="i-flame" viewBox="0 0 24 24">
        <path d="M12 21c3.6 0 6-2.4 6-5.8 0-3.6-3-5.6-3.6-9.2-2 1.2-3.2 3.2-3 5.2-1.2-.6-2-1.8-2.2-3C7.6 9.8 6 12.2 6 15.2 6 18.6 8.4 21 12 21Z" />
      </symbol>
      <symbol id="i-gift" viewBox="0 0 24 24">
        <rect x="4" y="9" width="16" height="11" rx="1.5" />
        <path d="M3 9h18M12 9v11" />
        <path style={{ stroke: "var(--ac,currentColor)" }} d="M12 9c-1.5-3.5-5-4-5-1.6C7 9 12 9 12 9Zm0 0c1.5-3.5 5-4 5-1.6C17 9 12 9 12 9Z" />
      </symbol>
      <symbol id="i-flag" viewBox="0 0 24 24">
        <path d="M6 21V4" />
        <path style={{ stroke: "var(--ac,currentColor)" }} d="M6 4.5h11l-2.2 3.8L17 12H6" />
      </symbol>
      <symbol id="i-leaf" viewBox="0 0 24 24">
        <path d="M12 21V11" />
        <path d="M12 12c0-4 3-7 8-7 0 5-3 8-8 7Z" />
        <path d="M12 14c0-3.2-2.4-5.6-6.5-5.6 0 4 2.4 6.4 6.5 5.6Z" />
      </symbol>
    </svg>
  );
}
