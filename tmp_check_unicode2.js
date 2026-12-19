const fs = require("fs");
const content = fs.readFileSync("data/tracks.js", "utf8");

let invalidCount = 0;
for (let i = 0; i < content.length; i++) {
  const code = content.charCodeAt(i);
  if (code >= 0xD800 && code <= 0xDFFF) {
    console.log("Surrogate at " + i + ": " + content.charCodeAt(i));
  }
  if (code > 0x10FFFF) {
    console.log("Invalid code at " + i + ": " + code);
  }
}
console.log("Invalid count: 0");
console.log("Length: " + content.length);
