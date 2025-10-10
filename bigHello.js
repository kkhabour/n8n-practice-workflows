// hello_big.js
// Prints "HELLO WORLD" (or custom text) in big ASCII using only console.log.
//
// Run:
//   node hello_big.js
//   node hello_big.js "FINAMAZE"   // optional custom text

const B = "#"; // block char; change to '█' if you prefer
const _ = " "; // space

// 5x7 letter glyphs (only what we need for "HELLO WORLD" + basics)
const GLYPHS = {
  A: [` ${B}${B}${B} `, `${B}   ${B}`, `${B}   ${B}`, `${B}${B}${B}${B}${B}`, `${B}   ${B}`, `${B}   ${B}`, `${B}   ${B}`],
  D: [`${B}${B}${B}${B} `, `${B}   ${B}`, `${B}   ${B}`, `${B}   ${B}`, `${B}   ${B}`, `${B}   ${B}`, `${B}${B}${B}${B} `],
  E: [`${B}${B}${B}${B}${B}`, `${B}     `, `${B}     `, `${B}${B}${B}${B} `, `${B}     `, `${B}     `, `${B}${B}${B}${B}${B}`],
  H: [`${B}   ${B}`, `${B}   ${B}`, `${B}   ${B}`, `${B}${B}${B}${B}${B}`, `${B}   ${B}`, `${B}   ${B}`, `${B}   ${B}`],
  L: [`${B}     `, `${B}     `, `${B}     `, `${B}     `, `${B}     `, `${B}     `, `${B}${B}${B}${B}${B}`],
  O: [`${B}${B}${B}${B}${B}`, `${B}   ${B}`, `${B}   ${B}`, `${B}   ${B}`, `${B}   ${B}`, `${B}   ${B}`, `${B}${B}${B}${B}${B}`],
  R: [`${B}${B}${B}${B} `, `${B}   ${B}`, `${B}   ${B}`, `${B}${B}${B}${B} `, `${B}  ${B} `, `${B}   ${B}`, `${B}   ${B}`],
  W: [`${B}   ${B}`, `${B}   ${B}`, `${B} ${_} ${B}`, `${B} ${_} ${B}`, `${B} ${_} ${B}`, `${B}${B} ${B}${B}`, `${B}   ${B}`],
  " ": [`     `, `     `, `     `, `     `, `     `, `     `, `     `],
  "!": [`  ${B}  `, `  ${B}  `, `  ${B}  `, `  ${B}  `, `  ${B}  `, `       `, `  ${B}  `],
  "?": [`${B}${B}${B}${B}${B}`, `    ${B}`, `    ${B}`, `  ${B}${B} `, `  ${B}   `, `       `, `  ${B}   `],
};

function renderBig(text = "HELLO WORLD") {
  console.log("[INFO] Rendering big text...");
  const lines = Array(7)
    .fill("")
    .map(() => []);

  const upper = text.toUpperCase();
  for (const ch of upper) {
    const glyph = GLYPHS[ch] || GLYPHS["?"];
    for (let row = 0; row < 7; row++) {
      lines[row].push(glyph[row]);
    }
  }

  // Join with two spaces between letters for readability
  const output = lines.map((rowArr) => rowArr.join("  ")).join("\n");
  console.log(output);
  console.log("[INFO] Done.");
}

const input = process.argv.slice(2).join(" ").trim() || "HELLO WORLD";
renderBig(input);
