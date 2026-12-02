#!/usr/bin/env node
/**
 * Generates the placeholder illustrations in /public/images/illustrations.
 * Every image shares one frame, palette and geometric pattern so the set looks
 * consistent. To use real photography instead, drop a file into /public/images
 * and change its entry in src/content/images.ts — nothing else needs to change.
 *
 *   npm run placeholders
 */
import { mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const C = {
  ink: "#0B3B36",
  teal: "#0F5A50",
  tealMid: "#2E8577",
  tealSoft: "#CFE3DD",
  gold: "#C9A24B",
  goldSoft: "#E9D29A",
  ivory: "#FBF8F1",
  sand: "#F2EAD9",
};

/* ---------- motifs: drawn in a 400×400 box ---------- */
const M = {
  mosque: `
    <circle cx="300" cy="92" r="26" fill="${C.goldSoft}"/><circle cx="312" cy="84" r="24" fill="${C.sand}"/>
    <rect x="96" y="212" width="208" height="128" rx="6" fill="${C.teal}"/>
    <path d="M118 214 Q118 122 200 102 Q282 122 282 214 Z" fill="${C.tealMid}"/>
    <path d="M200 102 V70" stroke="${C.gold}" stroke-width="5" stroke-linecap="round"/><circle cx="200" cy="64" r="7" fill="${C.gold}"/>
    <rect x="58" y="150" width="26" height="190" rx="5" fill="${C.ink}"/><path d="M53 154 L71 110 L89 154 Z" fill="${C.gold}"/>
    <rect x="316" y="150" width="26" height="190" rx="5" fill="${C.ink}"/><path d="M311 154 L329 110 L347 154 Z" fill="${C.gold}"/>
    <path d="M176 340 V284 Q176 254 200 248 Q224 254 224 284 V340 Z" fill="${C.gold}"/>
    <path d="M124 300 V268 Q124 252 138 248 Q152 252 152 268 V300 Z" fill="${C.goldSoft}"/>
    <path d="M248 300 V268 Q248 252 262 248 Q276 252 276 268 V300 Z" fill="${C.goldSoft}"/>
    <rect x="36" y="338" width="328" height="10" rx="5" fill="${C.ink}" opacity=".25"/>`,
  book: `
    <path d="M200 132 Q148 104 86 118 V284 Q148 270 200 298 Z" fill="${C.ivory}" stroke="${C.teal}" stroke-width="7" stroke-linejoin="round"/>
    <path d="M200 132 Q252 104 314 118 V284 Q252 270 200 298 Z" fill="${C.ivory}" stroke="${C.teal}" stroke-width="7" stroke-linejoin="round"/>
    <g stroke="${C.tealMid}" stroke-width="5" stroke-linecap="round" opacity=".55">
      <path d="M110 156 Q150 146 180 160"/><path d="M110 186 Q150 176 180 190"/><path d="M110 216 Q150 206 180 220"/>
      <path d="M220 160 Q250 146 290 156"/><path d="M220 190 Q250 176 290 186"/><path d="M220 220 Q250 206 290 216"/>
    </g>
    <path d="M200 132 V300" stroke="${C.teal}" stroke-width="7"/>
    <path d="M232 118 V168 L244 158 L256 168 V112" fill="${C.gold}"/>
    <path d="M112 300 L288 362 M288 300 L112 362" stroke="${C.gold}" stroke-width="14" stroke-linecap="round"/>`,
  // Six abstract, letter-like strokes (not real glyphs) on tiles.
  letters: `
    ${[
      (x, y) => `<path d="M${x + 44} ${y + 18} Q${x + 38} ${y + 46} ${x + 42} ${y + 72}"/>`,
      (x, y) => `<path d="M${x + 14} ${y + 34} Q${x + 14} ${y + 56} ${x + 40} ${y + 56} Q${x + 66} ${y + 56} ${x + 66} ${y + 34}"/><circle cx="${x + 40}" cy="${y + 74}" r="5" stroke="none" fill="${C.goldSoft}"/>`,
      (x, y) => `<path d="M${x + 26} ${y + 22} L${x + 54} ${y + 48} Q${x + 56} ${y + 62} ${x + 22} ${y + 62}"/>`,
      (x, y) => `<path d="M${x + 16} ${y + 38} Q${x + 18} ${y + 70} ${x + 40} ${y + 70} Q${x + 62} ${y + 70} ${x + 64} ${y + 38}"/><circle cx="${x + 40}" cy="${y + 26}" r="5" stroke="none" fill="${C.goldSoft}"/>`,
      (x, y) => `<circle cx="${x + 46}" cy="${y + 34}" r="12"/><path d="M${x + 34} ${y + 38} Q${x + 30} ${y + 60} ${x + 32} ${y + 76}"/>`,
      (x, y) => `<path d="M${x + 18} ${y + 26} H${x + 52} Q${x + 30} ${y + 40} ${x + 30} ${y + 56} Q${x + 30} ${y + 72} ${x + 60} ${y + 70}"/>`,
    ]
      .map((draw, i) => {
        const x = 70 + (i % 3) * 92;
        const y = 108 + Math.floor(i / 3) * 100;
        const fill = i % 2 ? C.teal : C.tealMid;
        return `<rect x="${x}" y="${y}" width="80" height="88" rx="16" fill="${fill}"/>
          <g stroke="${C.ivory}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round">${draw(x, y)}</g>`;
      })
      .join("")}
    <rect x="70" y="318" width="260" height="10" rx="5" fill="${C.gold}"/>`,
  tajweed: `
    <rect x="120" y="170" width="120" height="150" rx="12" fill="${C.teal}"/>
    <rect x="132" y="182" width="96" height="126" rx="8" fill="none" stroke="${C.gold}" stroke-width="4"/>
    <path d="M180 210 l14 24 l-14 24 l-14 -24 z" fill="${C.gold}"/>
    <g fill="none" stroke="${C.tealMid}" stroke-width="9" stroke-linecap="round">
      <path d="M262 196 Q282 230 262 264"/><path d="M286 172 Q322 230 286 288"/><path d="M310 148 Q362 230 310 312"/>
    </g>
    <circle cx="180" cy="120" r="22" fill="${C.goldSoft}"/>`,
  pen: `
    <path d="M86 300 Q150 220 220 262 T340 214" stroke="${C.teal}" stroke-width="16" fill="none" stroke-linecap="round"/>
    <circle cx="112" cy="324" r="8" fill="${C.tealMid}"/><circle cx="142" cy="318" r="5" fill="${C.tealMid}"/>
    <g transform="rotate(-40 230 170)">
      <rect x="160" y="156" width="170" height="28" rx="8" fill="${C.gold}"/>
      <path d="M160 156 L118 170 L160 184 Z" fill="${C.ink}"/>
      <rect x="290" y="156" width="10" height="28" fill="${C.goldSoft}"/>
    </g>
    <path d="M276 312 h60 v-30 q0 -22 -30 -22 q-30 0 -30 22 z" fill="${C.ink}"/>`,
  lantern: `
    <path d="M200 64 V96" stroke="${C.gold}" stroke-width="6" stroke-linecap="round"/><circle cx="200" cy="58" r="10" fill="none" stroke="${C.gold}" stroke-width="6"/>
    <path d="M150 128 L200 96 L250 128 Z" fill="${C.teal}"/>
    <path d="M142 128 H258 L280 196 L258 300 H142 L120 196 Z" fill="${C.tealMid}"/>
    <path d="M176 288 V196 Q176 160 200 150 Q224 160 224 196 V288 Z" fill="${C.goldSoft}"/>
    <path d="M200 176 q14 22 0 48 q-14 -26 0 -48 z" fill="${C.gold}"/>
    <path d="M142 300 H258 L240 330 H160 Z" fill="${C.teal}"/>
    <rect x="186" y="330" width="28" height="14" rx="4" fill="${C.gold}"/>`,
  minbar: `
    <path d="M220 104 Q220 70 262 60 Q304 70 304 104 Z" fill="${C.gold}"/>
    <rect x="226" y="104" width="10" height="236" fill="${C.ink}"/><rect x="288" y="104" width="10" height="236" fill="${C.ink}"/>
    <path d="M96 340 V300 H136 V260 H176 V220 H216 V180 H298 V340 Z" fill="${C.teal}"/>
    <path d="M96 300 L216 180" stroke="${C.gold}" stroke-width="8" stroke-linecap="round"/>
    <path d="M240 340 V262 Q240 236 262 230 Q284 236 284 262 V340 Z" fill="${C.goldSoft}"/>`,
  mats: `
    ${[0, 1, 2]
      .map((i) => {
        const x = 64 + i * 96;
        const fill = [C.teal, C.tealMid, C.ink][i];
        return `<path d="M${x} 330 V170 Q${x} 120 ${x + 40} 110 Q${x + 80} 120 ${x + 80} 170 V330 Z" fill="${fill}"/>
          <path d="M${x + 14} 316 V176 Q${x + 14} 140 ${x + 40} 132 Q${x + 66} 140 ${x + 66} 176 V316 Z" fill="none" stroke="${C.gold}" stroke-width="4"/>
          <path d="M${x + 40} 190 l12 20 l-12 20 l-12 -20 z" fill="${C.goldSoft}"/>`;
      })
      .join("")}`,
  branch: `
    <path d="M300 92 a70 70 0 1 0 0 116 a56 56 0 1 1 0 -116 z" fill="${C.goldSoft}"/>
    <path d="M70 330 Q170 300 230 200 T330 120" stroke="${C.teal}" stroke-width="8" fill="none" stroke-linecap="round"/>
    ${[
      [118, 312, -20],
      [160, 280, 30],
      [196, 244, -30],
      [226, 206, 25],
      [264, 170, -35],
      [298, 140, 20],
    ]
      .map(([x, y, r], i) => `<ellipse cx="${x}" cy="${y}" rx="30" ry="12" transform="rotate(${r} ${x} ${y})" fill="${i % 2 ? C.tealMid : C.teal}"/>`)
      .join("")}
    <rect x="50" y="338" width="300" height="8" rx="4" fill="${C.ink}" opacity=".2"/>`,
  hands: `
    <path d="M200 176 C200 136 146 126 146 170 C146 204 200 230 200 230 C200 230 254 204 254 170 C254 126 200 136 200 176 Z" fill="${C.gold}"/>
    <path d="M60 280 Q120 236 180 256 L214 270 Q230 280 214 292 L170 290 M60 280 V340 H190 Q220 340 250 316 L330 256 Q346 240 326 234 Q312 230 296 240 L246 276" fill="${C.teal}" stroke="${C.teal}" stroke-width="10" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="M340 290 Q280 250 226 268" stroke="${C.tealMid}" stroke-width="10" fill="none" stroke-linecap="round" opacity=".6"/>`,
  donation: `
    <circle cx="200" cy="150" r="54" fill="${C.gold}"/><circle cx="200" cy="150" r="38" fill="none" stroke="${C.goldSoft}" stroke-width="6"/>
    <path d="M200 140 c0 -16 -22 -18 -22 0 c0 12 22 26 22 26 c0 0 22 -14 22 -26 c0 -18 -22 -16 -22 0 z" fill="${C.ivory}"/>
    <path d="M70 300 Q110 240 170 250 H240 Q262 252 258 272 Q254 288 232 288 H182 M70 300 V350 H210 Q240 350 270 326 L338 268 Q352 252 334 244 Q318 238 300 252 L254 290" fill="${C.teal}" stroke="${C.teal}" stroke-width="10" stroke-linejoin="round" stroke-linecap="round"/>`,
  school: `
    <path d="M200 66 L330 140 H70 Z" fill="${C.teal}"/>
    <path d="M200 66 V40" stroke="${C.ink}" stroke-width="5"/><path d="M200 40 h34 l-8 10 l8 10 h-34 z" fill="${C.gold}"/>
    <rect x="84" y="140" width="232" height="200" rx="4" fill="${C.tealMid}"/>
    ${[0, 1, 2]
      .map((i) => {
        const x = 110 + i * 64;
        return `<path d="M${x} 340 V244 Q${x} 214 ${x + 22} 208 Q${x + 44} 214 ${x + 44} 244 V340 Z" fill="${i === 1 ? C.gold : C.goldSoft}"/>`;
      })
      .join("")}
    <circle cx="200" cy="176" r="16" fill="${C.goldSoft}"/>
    <rect x="60" y="338" width="280" height="10" rx="5" fill="${C.ink}" opacity=".25"/>`,
  children: `
    <circle cx="146" cy="130" r="38" fill="${C.gold}"/>
    <path d="M86 330 V236 Q86 184 146 184 Q206 184 206 236 V330 Z" fill="${C.teal}"/>
    <circle cx="262" cy="150" r="34" fill="${C.goldSoft}"/>
    <path d="M206 330 L222 250 Q232 200 262 200 Q292 200 302 250 L318 330 Z" fill="${C.tealMid}"/>
    <rect x="60" y="328" width="280" height="10" rx="5" fill="${C.ink}" opacity=".2"/>`,
  bank: `
    <path d="M200 70 L340 150 H60 Z" fill="${C.teal}"/>
    <circle cx="200" cy="124" r="14" fill="${C.gold}"/>
    ${[0, 1, 2, 3]
      .map((i) => `<rect x="${92 + i * 62}" y="168" width="30" height="140" rx="4" fill="${C.tealMid}"/>`)
      .join("")}
    <rect x="70" y="152" width="260" height="14" rx="3" fill="${C.ink}"/>
    <rect x="60" y="310" width="280" height="16" rx="3" fill="${C.ink}"/>
    <rect x="44" y="328" width="312" height="14" rx="3" fill="${C.gold}"/>`,
  gift: `
    <rect x="96" y="176" width="208" height="164" rx="12" fill="${C.teal}"/>
    <rect x="84" y="140" width="232" height="50" rx="10" fill="${C.tealMid}"/>
    <rect x="186" y="140" width="28" height="200" fill="${C.gold}"/>
    <path d="M200 140 C170 92 120 104 140 132 C150 146 200 140 200 140 C200 140 250 146 260 132 C280 104 230 92 200 140 Z" fill="none" stroke="${C.gold}" stroke-width="10" stroke-linejoin="round"/>`,
  cards: `
    <rect x="80" y="130" width="220" height="140" rx="18" fill="${C.tealMid}" transform="rotate(-10 190 200)"/>
    <rect x="104" y="160" width="220" height="140" rx="18" fill="${C.teal}"/>
    <rect x="104" y="190" width="220" height="24" fill="${C.ink}"/>
    <rect x="124" y="236" width="44" height="32" rx="6" fill="${C.gold}"/>
    <rect x="190" y="248" width="110" height="10" rx="5" fill="${C.goldSoft}"/>`,
};

/* ---------- frame ---------- */
const pattern = (id) => `
  <pattern id="${id}" width="80" height="80" patternUnits="userSpaceOnUse">
    <g fill="none" stroke="${C.gold}" stroke-width="1.2" opacity=".35">
      <rect x="22" y="22" width="36" height="36"/>
      <rect x="22" y="22" width="36" height="36" transform="rotate(45 40 40)"/>
      <circle cx="0" cy="0" r="6"/><circle cx="80" cy="0" r="6"/><circle cx="0" cy="80" r="6"/><circle cx="80" cy="80" r="6"/>
    </g>
  </pattern>`;

function svg({ w, h, motif, scale }) {
  const s = scale ?? Math.min(w, h) / 400 * 0.82;
  const tx = (w - 400 * s) / 2;
  const ty = (h - 400 * s) / 2;
  const r = Math.min(w, h) * 0.42;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${C.ivory}"/><stop offset="1" stop-color="${C.sand}"/></linearGradient>
    ${pattern("p")}
  </defs>
  <rect width="${w}" height="${h}" fill="url(#bg)"/>
  <rect width="${w}" height="${h}" fill="url(#p)"/>
  <circle cx="${w / 2}" cy="${h / 2}" r="${r}" fill="${C.tealSoft}" opacity=".6"/>
  <g transform="translate(${tx.toFixed(1)} ${ty.toFixed(1)}) scale(${s.toFixed(3)})">${M[motif]}</g>
</svg>
`.replace(/\n\s+/g, "\n");
}

const SCENE = { w: 1200, h: 800 };
const TILE = { w: 600, h: 600 };

const files = {
  "hero-mosque": { ...SCENE, motif: "mosque" },
  "adults-quran-class": { ...SCENE, motif: "book" },
  "adults-quran-lantern": { ...SCENE, motif: "lantern" },
  "jummah-prayer": { ...SCENE, motif: "mosque" },
  "funeral-advice": { ...SCENE, motif: "branch" },
  "funeral-documents": { ...SCENE, motif: "book" },
  volunteering: { ...SCENE, motif: "hands" },
  madrasa: { ...SCENE, motif: "school" },
  donation: { ...SCENE, motif: "donation" },
  "bank-transfer": { ...TILE, motif: "bank" },
  justgiving: { ...TILE, motif: "gift" },
  "card-payments": { ...TILE, motif: "cards" },
  "subject-qaida": { ...TILE, motif: "letters" },
  "subject-quran": { ...TILE, motif: "book" },
  "subject-tajweed": { ...TILE, motif: "tajweed" },
  "subject-arabic": { ...TILE, motif: "pen" },
  "subject-islamic-studies": { ...TILE, motif: "lantern" },
  khutba: { ...TILE, motif: "minbar" },
  jamaah: { ...TILE, motif: "mats" },
  "boys-and-girls": { ...TILE, motif: "children" },
};

const dir = fileURLToPath(new URL("../public/images/illustrations/", import.meta.url));
await mkdir(dir, { recursive: true });
for (const [name, opts] of Object.entries(files)) {
  await writeFile(dir + name + ".svg", svg(opts));
}
console.log(`wrote ${Object.keys(files).length} illustrations to ${dir}`);
