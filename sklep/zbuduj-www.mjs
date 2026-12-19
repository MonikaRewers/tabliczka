// Buduje folder www/ dla aplikacji sklepowej z głównego pliku ../index.html.
// Czcionki są dołączone do aplikacji (działa bez internetu), zamiast pobierania z Google Fonts.
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "..");
const www = join(here, "www");
rmSync(www, { recursive: true, force: true });
mkdirSync(join(www, "fonts"), { recursive: true });

const FONTS = [
  ["Baloo 2", "baloo-2", [600, 800]],
  ["Chakra Petch", "chakra-petch", [600, 700]],
  ["Nunito", "nunito", [600, 800]],
];
const RANGES = {
  latin: "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD",
  "latin-ext": "U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF",
};
let css = "";
for (const [family, pkg, weights] of FONTS) {
  for (const w of weights) {
    for (const [sub, range] of Object.entries(RANGES)) {
      const file = `${pkg}-${sub}-${w}-normal.woff2`;
      copyFileSync(join(here, "node_modules/@fontsource", pkg, "files", file), join(www, "fonts", file));
      css += `@font-face{font-family:"${family}";font-style:normal;font-weight:${w};font-display:swap;src:url(${file}) format("woff2");unicode-range:${range}}\n`;
    }
  }
}
writeFileSync(join(www, "fonts", "fonts.css"), css);

let html = readFileSync(join(root, "index.html"), "utf8");
const before = html;
html = html
  .replace(/<link rel="preconnect" href="https:\/\/fonts\.googleapis\.com">\n?/, "")
  .replace(/<link rel="stylesheet" href="https:\/\/fonts\.googleapis\.com[^"]*">/, '<link rel="stylesheet" href="fonts/fonts.css">')
  .replace(/<link rel="manifest"[^>]*>\n?/, "");
if (html === before || html.includes("fonts.googleapis.com")) throw new Error("Nie udało się podmienić czcionek w index.html");
writeFileSync(join(www, "index.html"), html);
for (const f of ["icon-180.png", "icon-192.png", "icon-512.png", "app-store-badge.svg", "google-play-badge.svg"]) copyFileSync(join(root, f), join(www, f));
console.log("Gotowe: www/ zbudowane z index.html");
