/* Sanki product artwork - one consistent illustration language.
   Flat line-art devices on a neutral stage. Screens carry a blue glow. */
const ART = (() => {
  const INK = '#1A1A1F';
  const SCREEN = '#0E1726';
  const BLUE = '#4D7CFF';
  const GREY = '#E9E9EE';
  const MID = '#C9C9CF';
  const SHADOW = '<ellipse cx="120" cy="176" rx="70" ry="6.5" fill="#0A0A0F" opacity=".07"/>';

  const svg = (label, inner) =>
    `<svg class="art-svg" viewBox="0 0 240 200" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;

  const g = (inner, extra = '') =>
    `<g fill="none" stroke="${INK}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" ${extra}>${inner}</g>`;

  const screenLines = (x, y, w) => `
    <rect x="${x}" y="${y}" width="${w}" height="5" rx="2.5" fill="${BLUE}" opacity=".9"/>
    <rect x="${x}" y="${y + 12}" width="${w * 0.62}" height="4" rx="2" fill="#FFFFFF" opacity=".28"/>
    <rect x="${x}" y="${y + 23}" width="${w * 0.8}" height="4" rx="2" fill="#FFFFFF" opacity=".16"/>`;

  return {
    laptop: () => svg('Laptop', `${SHADOW}
      ${g(`<path d="M42 150h156l7 11c1.4 2.3-.3 5-3 5H38c-2.7 0-4.4-2.7-3-5l7-11z" fill="#FFFFFF"/>
      <path d="M64 54h112v96H64z" fill="#FFFFFF"/>
      <rect x="70" y="60" width="100" height="80" rx="3" fill="${SCREEN}"/>
      <circle cx="120" cy="57.5" r="1.6" fill="${INK}" stroke="none"/>
      <rect x="86" y="154" width="68" height="6" rx="3" fill="${GREY}" stroke="none"/>`)}
      ${screenLines(80, 74, 44)}`),

    phone: () => svg('Smartphone', `${SHADOW}
      ${g(`<rect x="92" y="36" width="56" height="130" rx="15" fill="#FFFFFF"/>
      <rect x="97.5" y="41.5" width="45" height="119" rx="10" fill="${SCREEN}"/>
      <rect x="111" y="47" width="18" height="5.5" rx="2.75" fill="#0A0A0B" stroke="none"/>
      <path d="M148 64v10M148 82v16" stroke-width="1.6"/>`)}
      <circle cx="120" cy="95" r="20" fill="${BLUE}" opacity=".16"/>
      <circle cx="120" cy="95" r="12" fill="${BLUE}" opacity=".35"/>
      <rect x="105" y="126" width="30" height="4.5" rx="2.25" fill="#FFFFFF" opacity=".3"/>
      <rect x="110" y="135" width="20" height="4" rx="2" fill="#FFFFFF" opacity=".16"/>
      <rect x="112" y="150" width="16" height="3" rx="1.5" fill="#FFFFFF" opacity=".35"/>`),

    tablet: () => svg('Tablet', `${SHADOW}
      ${g(`<rect x="70" y="40" width="100" height="128" rx="11" fill="#FFFFFF"/>
      <rect x="76" y="46" width="88" height="116" rx="6" fill="${SCREEN}"/>
      <circle cx="120" cy="44.5" r="1.4" fill="${INK}" stroke="none"/>`)}
      <rect x="88" y="62" width="28" height="28" rx="7" fill="${BLUE}" opacity=".55"/>
      <rect x="124" y="62" width="28" height="28" rx="7" fill="#FFFFFF" opacity=".14"/>
      <rect x="88" y="98" width="28" height="28" rx="7" fill="#FFFFFF" opacity=".14"/>
      <rect x="124" y="98" width="28" height="28" rx="7" fill="#FFFFFF" opacity=".09"/>
      <rect x="88" y="138" width="64" height="4.5" rx="2.25" fill="#FFFFFF" opacity=".22"/>`),

    desktopMini: () => svg('Desktop computer', `${SHADOW}
      ${g(`<rect x="66" y="86" width="108" height="66" rx="13" fill="#FFFFFF"/>
      <rect x="66" y="98" width="108" height="1.5" fill="${GREY}" stroke="none"/>
      <circle cx="88" cy="134" r="2.6" fill="${BLUE}" stroke="none"/>
      <rect x="104" y="131.5" width="14" height="5" rx="2.5" fill="${GREY}" stroke="none"/>
      <rect x="124" y="131.5" width="14" height="5" rx="2.5" fill="${GREY}" stroke="none"/>
      <rect x="144" y="131.5" width="14" height="5" rx="2.5" fill="${GREY}" stroke="none"/>`)}
      <rect x="90" y="104" width="36" height="4" rx="2" fill="${MID}" opacity=".6"/>`),

    desktopTower: () => svg('Desktop tower', `${SHADOW}
      ${g(`<path d="M86 44h66a8 8 0 0 1 8 8v112a8 8 0 0 1-8 8H86a8 8 0 0 1-8-8V52a8 8 0 0 1 8-8z" fill="#FFFFFF"/>
      <path d="M78 62h82" stroke-width="1.6"/>
      <circle cx="119" cy="112" r="24" fill="#F5F5F7"/>
      <circle cx="119" cy="112" r="24"/>`)}
      <g stroke="${MID}" stroke-width="1.6" stroke-linecap="round">
        <path d="M119 96v32M103 112h32M108 101l22 22M130 101l-22 22"/>
      </g>
      ${g(`<circle cx="119" cy="112" r="5" fill="${BLUE}" stroke="none"/>
      <path d="M90 154h58" stroke="${GREY}" stroke-width="5"/>`)}`),

    monitor: () => svg('Monitor', `${SHADOW}
      ${g(`<rect x="46" y="46" width="148" height="94" rx="7" fill="#FFFFFF"/>
      <rect x="52" y="52" width="136" height="82" rx="3" fill="${SCREEN}"/>
      <path d="M114 140h12v22h-12z" fill="#FFFFFF"/>
      <rect x="92" y="162" width="56" height="7" rx="3.5" fill="#FFFFFF"/>`)}
      <polyline points="66,116 88,100 104,108 124,84 142,94 162,70" fill="none" stroke="${BLUE}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity=".9"/>
      <rect x="66" y="62" width="30" height="4.5" rx="2.25" fill="#FFFFFF" opacity=".3"/>`),

    tv: () => svg('Television', `${SHADOW}
      ${g(`<rect x="30" y="48" width="180" height="102" rx="5" fill="#FFFFFF"/>
      <rect x="35" y="53" width="170" height="92" rx="2" fill="${SCREEN}"/>
      <path d="M104 150l-8 18M136 150l8 18" stroke-width="1.8"/>`)}
      <circle cx="120" cy="96" r="30" fill="${BLUE}" opacity=".20"/>
      <circle cx="120" cy="96" r="18" fill="${BLUE}" opacity=".35"/>
      <rect x="52" y="122" width="64" height="4.5" rx="2.25" fill="#FFFFFF" opacity=".3"/>
      <rect x="52" y="131" width="40" height="4" rx="2" fill="#FFFFFF" opacity=".16"/>`),

    earbuds: () => svg('Wireless earbuds', `${SHADOW}
      ${g(`<rect x="74" y="92" width="92" height="62" rx="18" fill="#FFFFFF"/>
      <path d="M74 116h92" stroke-width="1.6"/>
      <path d="M96 92V76a10 10 0 0 1 20 0v16" fill="#FFFFFF"/>
      <path d="M124 92V76a10 10 0 0 1 20 0v16" fill="#FFFFFF"/>`)}
      <circle cx="106" cy="72" r="7" fill="#0A0A0B"/>
      <circle cx="134" cy="72" r="7" fill="#0A0A0B"/>
      <circle cx="120" cy="139" r="2.6" fill="${BLUE}"/>
      <rect x="90" y="130" width="60" height="4" rx="2" fill="${GREY}"/>`),

    headphones: () => svg('Headphones', `${SHADOW}
      ${g(`<path d="M66 116V104a54 54 0 0 1 108 0v12" stroke-width="7" fill="none"/>
      <rect x="52" y="106" width="30" height="52" rx="14" fill="#FFFFFF"/>
      <rect x="158" y="106" width="30" height="52" rx="14" fill="#FFFFFF"/>
      <rect x="58" y="112" width="18" height="40" rx="9" fill="${GREY}" stroke="none"/>
      <rect x="164" y="112" width="18" height="40" rx="9" fill="${GREY}" stroke="none"/>`)}
      <circle cx="67" cy="132" r="2.4" fill="${BLUE}"/>
      <path d="M60 96a60 60 0 0 1 120 0" fill="none" stroke="${MID}" stroke-width="1.4"/>`),

    watch: () => svg('Smartwatch', `${SHADOW}
      ${g(`<path d="M104 40h32l4 26h-40zM104 158h32l4-26h-40z" fill="#FFFFFF"/>
      <rect x="94" y="64" width="52" height="70" rx="16" fill="#FFFFFF"/>
      <rect x="100" y="70" width="40" height="58" rx="11" fill="${SCREEN}"/>
      <rect x="146" y="84" width="5" height="14" rx="2.5" fill="${GREY}"/>`)}
      <circle cx="120" cy="96" r="13" fill="none" stroke="${BLUE}" stroke-width="3" stroke-dasharray="60 22" stroke-linecap="round" transform="rotate(-90 120 96)"/>
      <rect x="110" y="116" width="20" height="4" rx="2" fill="#FFFFFF" opacity=".35"/>`),

    mouse: () => svg('Mouse', `${SHADOW}
      ${g(`<path d="M120 52c24 0 38 20 38 50 0 36-17 58-38 58s-38-22-38-58c0-30 14-50 38-50z" fill="#FFFFFF"/>
      <rect x="115" y="66" width="10" height="26" rx="5" fill="${GREY}"/>`)}
      <path d="M120 66v26" stroke="${BLUE}" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M120 100v10" stroke="${MID}" stroke-width="1.6"/>`),

    powerbank: () => svg('Power bank', `${SHADOW}
      ${g(`<rect x="84" y="54" width="72" height="106" rx="16" fill="#FFFFFF"/>
      <rect x="98" y="70" width="44" height="22" rx="5" fill="${SCREEN}"/>`)}
      <rect x="104" y="78" width="26" height="6" rx="3" fill="${BLUE}"/>
      <g fill="${BLUE}">
        <circle cx="103" cy="126" r="3"/>
        <circle cx="113" cy="126" r="3"/>
        <circle cx="123" cy="126" r="3" opacity=".35"/>
        <circle cx="133" cy="126" r="3" opacity=".35"/>
      </g>
      ${g(`<rect x="100" y="142" width="12" height="5" rx="2.5"/><rect x="120" y="142" width="12" height="5" rx="2.5"/>`)}`),

    keyboard: () => svg('Keyboard', `${SHADOW}
      ${g(`<rect x="36" y="76" width="168" height="64" rx="10" fill="#FFFFFF"/>`)}
      ${Array.from({ length: 3 }, (_, r) =>
        Array.from({ length: 9 }, (_, c) =>
          `<rect x="${48 + c * 16.5}" y="${86 + r * 15}" width="12" height="10" rx="2.5" fill="${GREY}"/>`
        ).join('')
      ).join('')}
      <rect x="72" y="121" width="90" height="10" rx="3" fill="${GREY}"/>
      <rect x="182" y="86" width="10" height="25" rx="4" fill="${BLUE}" opacity=".8"/>`),

    printer: () => svg('Printer', `${SHADOW}
      ${g(`<path d="M86 70h68v26H86z" fill="#FFFFFF"/>
      <path d="M70 96h100a10 10 0 0 1 10 10v34a8 8 0 0 1-8 8H68a8 8 0 0 1-8-8v-34a10 10 0 0 1 10-10z" fill="#FFFFFF"/>
      <path d="M82 148h76v16H82z" fill="#FFFFFF"/>`)}
      <path d="M94 78h52M94 84h34" stroke="${MID}" stroke-width="1.8" stroke-linecap="round"/>
      <circle cx="166" cy="112" r="2.6" fill="${BLUE}"/>
      <rect x="94" y="155" width="52" height="4" rx="2" fill="${GREY}"/>
      <rect x="80" y="112" width="60" height="6" rx="3" fill="${GREY}"/>`),
  };
})();
