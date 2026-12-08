// Ícones simples em SVG (traço), herdam a cor do texto.
const s = (p) =>
  `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;

export const icones = {
  jacare: s(`<path d="M4 28c4-6 10-8 18-8h14l8 3-8 3H22"/><path d="M8 28c2 4 6 6 12 6h18"/><circle cx="33" cy="20" r="1.4" fill="currentColor"/><path d="M14 34l-2 5M24 34l-1 5M32 34l1 5"/><path d="M26 26h2M30 26h2"/>`),
  chip: s(`<rect x="13" y="13" width="22" height="22" rx="3"/><rect x="19" y="19" width="10" height="10" rx="1"/><path d="M19 8v5M24 8v5M29 8v5M19 35v5M24 35v5M29 35v5M8 19h5M8 24h5M8 29h5M35 19h5M35 24h5M35 29h5"/>`),
  dna: s(`<path d="M15 6c0 12 18 12 18 24s-18 6-18 12"/><path d="M33 6c0 12-18 12-18 24s18 6 18 12"/><path d="M18 12h12M17 24h14M18 36h12"/>`),
  crianca: s(`<circle cx="24" cy="13" r="6"/><path d="M14 42V30a10 10 0 0 1 20 0v12"/><path d="M14 30l-5-6M34 30l5-6"/>`),
  virus: s(`<circle cx="24" cy="24" r="10"/><path d="M24 6v8M24 34v8M6 24h8M34 24h8M11 11l6 6M31 31l6 6M37 11l-6 6M11 37l6-6"/><circle cx="21" cy="22" r="1.6" fill="currentColor"/><circle cx="27" cy="27" r="1.6" fill="currentColor"/>`),
  termometro: s(`<path d="M20 28V9a4 4 0 0 1 8 0v19a8 8 0 1 1-8 0z"/><circle cx="24" cy="34" r="3" fill="currentColor"/><path d="M24 31V16"/>`),
  familia: s(`<circle cx="16" cy="13" r="5"/><circle cx="32" cy="13" r="5"/><circle cx="24" cy="27" r="3.5"/><path d="M8 40v-9a8 8 0 0 1 12-7M40 40v-9a8 8 0 0 0-12-7M18 42v-4a6 6 0 0 1 12 0v4"/>`),
  seringa: s(`<path d="M30 6l12 12M36 12l-20 20-6-6 20-20M10 38l6-6M6 42l4-4"/><path d="M22 18l3 3M18 22l3 3"/>`),
  escudo: s(`<path d="M24 5l15 6v11c0 10-6.5 17-15 21C15.5 39 9 32 9 22V11z"/><path d="M17 24l5 5 9-10"/>`),
  ouvido: s(`<path d="M14 20a10 10 0 0 1 20 0c0 6-4 8-6 11s-2 9-8 9a6 6 0 0 1-6-6"/><path d="M19 20a5 5 0 0 1 10 0c0 3-3 4-3 7"/>`),
  roda: s(`<circle cx="24" cy="10" r="4"/><circle cx="10" cy="30" r="4"/><circle cx="38" cy="30" r="4"/><path d="M17 40c2-3 4-4 7-4s5 1 7 4"/><circle cx="24" cy="30" r="3"/><path d="M15 17l-3 6M33 17l3 6"/>`),
  qr: s(`<rect x="7" y="7" width="13" height="13" rx="1.5"/><rect x="28" y="7" width="13" height="13" rx="1.5"/><rect x="7" y="28" width="13" height="13" rx="1.5"/><path d="M28 28h5v5h-5zM36 36h5v5h-5zM28 38v3M36 28h5"/>`),
  check: s(`<path d="M10 25l9 9 19-20"/>`),
  x: s(`<path d="M13 13l22 22M35 13L13 35"/>`),
  link: s(`<path d="M20 28l8-8M17 22l-4 4a6 6 0 0 0 9 9l4-4M31 26l4-4a6 6 0 0 0-9-9l-4 4"/>`),
};
