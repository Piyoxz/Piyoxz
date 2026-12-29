import { mkdir, writeFile } from "node:fs/promises";

// warna: [atas, kiri, kanan]
const yellow = ["#FFD25A", "#D99A0C", "#F0B01F"];
const rust = ["#FF7A52", "#A8330F", "#D2451D"];
const ink = ["#51463b", "#1d1a16", "#332c25"];
const cream = ["#FFF8E6", "#D3C08C", "#E9DAAE"];
const BG = { yellow: "#FFC531", rust: "#C4441C", ink: "#1d1a16", cream: "#FFF8E6" };
const FONT = "'Helvetica Neue',Helvetica,Arial,sans-serif";

// proyeksi isometrik
const n = (v) => +v.toFixed(1);
const P = (x, y, z) => `${n((x - y) * 12)},${n((x + y) * 6 - z * 13)}`;
const poly = (pts, fill, inner = "") =>
  `<polygon points="${pts.join(" ")}" fill="${fill}" stroke="${fill}" stroke-width=".6" stroke-linejoin="round">${inner}</polygon>`;
const box = (x, y, z, w, d, h, [top, left, right]) => {
  const [X, Y, Z] = [x + w, y + d, z + h];
  return (
    poly([P(x, Y, Z), P(X, Y, Z), P(X, Y, z), P(x, Y, z)], left) +
    poly([P(X, y, Z), P(X, Y, Z), P(X, Y, z), P(X, y, z)], right) +
    poly([P(x, y, Z), P(X, y, Z), P(X, Y, Z), P(x, Y, Z)], top)
  );
};
const shadow = (x, y, w, d) =>
  `<g opacity=".18">${poly([P(x, y, 0), P(x + w, y, 0), P(x + w, y + d, 0), P(x, y + d, 0)], "#000")}</g>`;
const bob = (svg, lift, dur = 3, offset = 0) =>
  `<g><animateTransform attributeName="transform" type="translate" values="0 0;0 ${-lift};0 0" keyTimes="0;.5;1" calcMode="spline" keySplines=".4 0 .6 1;.4 0 .6 1" dur="${dur}s" begin="${-offset}s" repeatCount="indefinite"/>${svg}</g>`;

const art = {
  bot: () =>
    shadow(-4, 0, 8, 1.6) +
    box(-3.2, 0, 1, 1.6, 1.6, 1, cream) +
    box(-4, 0, 2, 8, 1.6, 5, cream) +
    [-2.6, -0.5, 1.6].map((x, i) => bob(box(x, 1.6, 4, 1, 0.4, 1, i === 1 ? rust : ink), 9, 1.2, 1.2 - i * 0.2)).join(""),

  tools: () => {
    const mats = [yellow, cream, rust];
    let out = shadow(-3.4, -3.4, 6.8, 6.8);
    for (let i = 0; i < 3; i++)
      for (let j = 0; j < 3; j++)
        out += bob(box(-3.4 + i * 2.4, -3.4 + j * 2.4, 0, 2, 2, 1.4, mats[(i + 2 * j) % 3]), 26, 2.8, 2.8 - (i + j) * 0.3);
    return out;
  },

  store: () =>
    shadow(-4.4, -3.9, 9, 8) +
    box(-4, -3.5, 0, 8, 7, 0.3, ink) +
    box(-3, -2.5, 0.3, 6, 4, 3.4, cream) +
    box(-2.4, 1.5, 0.3, 1.6, 0.1, 2.3, ink) +
    box(0, 1.5, 1.2, 2.4, 0.1, 1.3, yellow) +
    [0, 1, 2, 3, 4, 5].map((i) => box(-3 + i, 1.5, 3, 1, 1.3, 0.5, i % 2 ? cream : yellow)).join("") +
    box(-3.2, -2.7, 3.7, 6.4, 4.4, 0.4, ink) +
    bob(box(1.6, 2, 0.3, 1.3, 1.3, 1.1, yellow), 10, 1.4),

  cv: () => {
    const sheet = (z, m) => box(-3, -4, z, 6, 8, 0.25, m);
    const z = 2.95;
    const line = (y, w) => box(-2.3, y, z, w, 0.4, 0.02, ink);
    return (
      shadow(-3, -4, 6, 8) +
      sheet(0, ink) +
      bob(sheet(0.9, rust), 8) +
      bob(sheet(1.8, cream), 16) +
      bob(sheet(2.7, cream) + box(-2.3, -3.3, z, 1.7, 1.7, 0.02, rust) + box(0, -3, z, 2.2, 0.5, 0.02, ink) +
        line(-0.8, 4.5) + line(0.2, 4.5) + line(1.2, 3.2) + line(2.2, 4), 24)
    );
  },

  download: () =>
    shadow(-4.4, -4.4, 9, 9) +
    box(-4, -4, 0, 8, 8, 0.5, ink) +
    box(-3, -3, 0.5, 6, 6, 0.1, yellow) +
    bob(
      box(-0.8, -0.5, 1, 1.6, 1, 0.8, rust) + box(-1.6, -0.5, 1.8, 3.2, 1, 0.8, rust) +
      box(-2.4, -0.5, 2.6, 4.8, 1, 0.8, rust) + box(-0.8, -0.5, 3.4, 1.6, 1, 2.4, rust), 22, 1.8),

  library: () => {
    const books = [[1.2, 4, rust], [0.9, 4.6, yellow], [1.4, 3.6, cream], [1, 4.4, rust], [1.2, 3.9, yellow], [0.9, 4.7, cream], [1.3, 4, rust]];
    let x = -4;
    let out = box(-4.5, -1.5, 0, 9, 3, 0.4, cream);
    books.forEach(([w, h, m], i) => {
      const b = box(x, -1, 0.4, w - 0.08, 2.1, h, m);
      out += i === 3 ? bob(b, 28, 3.4) : b;
      x += w;
    });
    return out;
  },

  secret: () =>
    shadow(-2.6, -0.9, 5.2, 1.8) +
    box(-2.6, -0.9, 0, 5.2, 1.8, 4, ink) +
    box(-0.4, 0.9, 1.2, 0.8, 0.1, 1.6, yellow) +
    box(-1.9, -0.4, 4, 0.8, 0.8, 1.6, rust) + box(1.1, -0.4, 4, 0.8, 0.8, 1.6, rust) +
    bob(box(-1.9, -0.4, 4.6, 0.8, 0.8, 1.2, rust) + box(1.1, -0.4, 4.6, 0.8, 0.8, 1.2, rust) +
      box(-1.9, -0.4, 5.8, 3.8, 0.8, 0.8, rust), 7, 2.4),

  flix: () => {
    const bar = (x) => [P(-3.7, 0.9, 2), P(x, 0.9, 2), P(x, 0.9, 1.7), P(-3.7, 0.9, 1.7)];
    return (
      shadow(-2.4, -1.2, 5, 3.4) +
      box(-2, -0.8, 0, 4, 2.4, 0.3, yellow) +
      box(-0.8, 0, 0.3, 1.6, 0.8, 0.9, ink) +
      box(-4.5, 0, 1, 9, 0.8, 5.2, ink) +
      poly([P(-4.1, 0.8, 5.8), P(4.1, 0.8, 5.8), P(4.1, 0.8, 1.4), P(-4.1, 0.8, 1.4)], cream[0]) +
      poly([P(-1, 0.9, 5.1), P(1.4, 0.9, 3.9), P(-1, 0.9, 2.7)], rust[2]) +
      poly(bar(3.7), yellow[1], `<animate attributeName="points" values="${bar(-3.6).join(" ")};${bar(3.7).join(" ")}" dur="6s" repeatCount="indefinite"/>`)
    );
  },
};

const svg = (w, h, bg, fg, label, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">
<defs><clipPath id="c"><rect width="${w}" height="${h}" rx="14"/></clipPath>
<pattern id="g" width="48" height="24" patternUnits="userSpaceOnUse"><path d="M0 12L24 0L48 12L24 24Z" fill="none" stroke="${fg}" stroke-opacity=".07"/></pattern></defs>
<g clip-path="url(#c)" font-family="${FONT}" fill="${fg}"><rect width="${w}" height="${h}" fill="${bg}"/><rect width="${w}" height="${h}" fill="url(#g)"/>
${body}</g></svg>`;

const card = ({ title, lines, foot, bg, draw }) => {
  const fg = bg === "ink" || bg === "rust" ? BG.cream : BG.ink;
  return svg(600, 300, BG[bg], fg, `${title}. ${lines.join(" ")}`,
    `<text x="32" y="60" font-size="36" font-weight="800">${title}</text>
<g font-size="20">${lines.map((l, i) => `<text x="32" y="${98 + i * 27}">${l}</text>`).join("")}</g>
<text x="32" y="268" font-size="17" font-weight="600">${foot}</text>
<g transform="translate(462 218) scale(1.12)">${art[draw]()}</g>`);
};

const stack = () => {
  const towers = [
    ["Languages", ["Java", "Python", "PHP", "TypeScript", "JavaScript", "Rust"]],
    ["Frontend", ["Tailwind CSS", "Next.js", "Vue", "React"]],
    ["Backend", ["Laravel", "Express", "Node.js"]],
    ["Data and tools", ["Git", "Docker", "MongoDB", "MySQL", "PostgreSQL"]],
  ];
  const mats = [rust, yellow, cream];
  const h = 2.6;
  const body = towers.map(([name, items], t) => {
    const slabs = items.map((item, i) => {
      const m = mats[(i + t) % 3];
      const [tx, ty] = P(0.8, 3, i * h + 0.75).split(",");
      return bob(
        box(0, 0, i * h, 13, 3, h - 0.12, m) +
        `<text transform="matrix(.894 .447 0 1 ${tx} ${ty})" font-size="20" font-weight="700" fill="${m === rust ? BG.cream : BG.ink}">${item}</text>`,
        i * 2.5, 4, t * 0.6);
    }).join("");
    return `<text x="${74 + t * 285}" y="54" font-size="22" font-weight="700">${name}</text><g transform="translate(${110 + t * 285} 318)">${slabs}</g>`;
  }).join("");
  return svg(1200, 440, BG.ink, BG.cream, towers.map(([k, v]) => `${k}: ${[...v].reverse().join(", ")}`).join(". "), body);
};

const repoStats = async (repo) => {
  try {
    const token = process.env.GITHUB_TOKEN;
    const res = await fetch(`https://api.github.com/repos/${repo}`, { headers: token ? { authorization: `Bearer ${token}` } : {} });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const r = await res.json();
    return `, ${r.stargazers_count} stars, ${r.forks_count} forks`;
  } catch (e) {
    console.warn(`Stats ${repo} dilewati: ${e.message}`);
    return "";
  }
};

const cards = {
  piyobot: { title: "Piyobot", lines: ["WhatsApp bot for groups", "and private chats"], foot: `Node.js${await repoStats("IndonesianDev/whatsapp-bot")}`, bg: "yellow", draw: "bot" },
  tools: { title: "Piyo-Tools", lines: ["Everyday utilities", "for developers"], foot: "React, Node.js", bg: "ink", draw: "tools" },
  store: { title: "Piyo Store", lines: ["Online store for", "buying and selling"], foot: "React, Next.js", bg: "rust", draw: "store" },
  cv: { title: "CV Generator", lines: ["Fill in a form, pick a", "template, get a CV"], foot: "React, PDF.js", bg: "yellow", draw: "cv" },
  downloader: { title: "Piyo Downloader", lines: ["Saves videos from", "social platforms"], foot: "Node.js, Express", bg: "cream", draw: "download" },
  library: { title: "Perpustakaan Digital", lines: ["Book search and", "online loans"], foot: "PHP, MySQL", bg: "ink", draw: "library" },
  secreto: { title: "Secreto v2", lines: ["Encrypted storage for", "private notes"], foot: "Encryption", bg: "yellow", draw: "secret" },
  piyoflix: { title: "Piyoflix", lines: ["Netflix-style interface", "for browsing movies"], foot: "React", bg: "rust", draw: "flix" },
};

await mkdir("assets", { recursive: true });
for (const [name, c] of Object.entries(cards)) await writeFile(`assets/card-${name}.svg`, card(c));
await writeFile("assets/stack.svg", stack());
console.log("Selesai: 8 kartu + stack.svg");
