#!/usr/bin/env node
/* Regenerate the inline data block in index.html from data/*.js.
   Source of truth: data/*.js. Run after editing any of them.
   Usage: node bundle.js                                       */
const fs = require("fs");
const path = require("path");

const DATA_FILES = ["books", "crawlers", "floors", "bestiary", "items"];
const START = "<!-- BUNDLED_DATA_START";
const END   = "<!-- BUNDLED_DATA_END -->";

const html = fs.readFileSync("index.html", "utf8");
const startIdx = html.indexOf(START);
const endIdx   = html.indexOf(END);
if (startIdx < 0 || endIdx < 0 || endIdx < startIdx) {
  console.error("Could not find BUNDLED_DATA_START/END markers in index.html.");
  process.exit(1);
}
const startLineEnd = html.indexOf("\n", startIdx) + 1;

const bundled = DATA_FILES.map(name => {
  const src = fs.readFileSync(path.join("data", name + ".js"), "utf8");
  return "<script>\n" + src + "\n</script>";
}).join("\n");

const before = html.slice(0, startLineEnd);
const after  = html.slice(endIdx);
const startMarker = "<!-- BUNDLED_DATA_START — generated from data/*.js by bundle.js -->\n";
const out = html.slice(0, startIdx) + startMarker + bundled + "\n" + after;
fs.writeFileSync("index.html", out);
console.log("Bundled. New size:", out.length, "bytes.");
console.log("Data files bundled:", DATA_FILES.join(", "));
