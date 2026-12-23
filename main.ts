// Manacher, Line by Line -- longest palindromic substring length
// for each input line, characters compared exactly as written
// (case, spaces and punctuation all count). Reads the single
// file in /input, writes one integer per line to the matching
// /output/<id>.out. Manacher's algorithm is linear, so lines of
// 5,000 characters and files of 20,000 lines stay far inside the
// time caps; an empty line answers 0.
import * as fs from "node:fs";
import * as path from "node:path";

function longestPalindrome(s: string): number {
  const n = s.length;
  if (n === 0) return 0;
  // d1[i]: radius count of odd palindromes centred at i.
  const d1 = new Int32Array(n);
  let l = 0, r = -1, best = 1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 1 : Math.min(d1[l + r - i], r - i + 1);
    while (i - k >= 0 && i + k < n && s[i - k] === s[i + k]) k++;
    d1[i] = k;
    if (2 * k - 1 > best) best = 2 * k - 1;
    if (i + k - 1 > r) { l = i - k + 1; r = i + k - 1; }
  }
  // d2[i]: radius count of even palindromes centred between i-1, i.
  const d2 = new Int32Array(n);
  l = 0; r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 0 : Math.min(d2[l + r - i + 1], r - i + 1);
    while (i - k - 1 >= 0 && i + k < n && s[i - k - 1] === s[i + k]) k++;
    d2[i] = k;
    if (2 * k > best) best = 2 * k;
    if (i + k - 1 > r) { l = i - k; r = i + k - 1; }
  }
  return best;
}

const inDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = fs.readdirSync(inDir).sort()[0];
const text = fs.readFileSync(path.join(inDir, name), "utf8");
const lines = text.split("\n");
if (lines.length && lines[lines.length - 1] === "") lines.pop();
const answers = lines.map((line) => String(longestPalindrome(line)));
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(
  path.join(outDir, name.replace(/\.in$/, "") + ".out"),
  answers.join("\n") + (answers.length ? "\n" : ""));
