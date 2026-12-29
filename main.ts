import { readdirSync, readFileSync, writeFileSync } from "node:fs";

// The input directory holds exactly one file, named <id>.in, and the
// answer goes to /output/<id>.out. Work on the raw bytes: the six
// bracket characters are ASCII, so none of them can appear inside a
// multi-byte UTF-8 sequence, and every other byte is ignored.
const fileName = readdirSync("/input")[0];
const data = readFileSync("/input/" + fileName);

const verdicts = [];
// The closing bracket expected for each bracket still open on the
// current line, innermost last. A plain array holds any depth.
const expected = [];
let balanced = true;

for (let index = 0; index < data.length; index++) {
  const byte = data[index];
  if (byte === 10) {
    verdicts.push(balanced && expected.length === 0 ? "true" : "false");
    expected.length = 0;
    balanced = true;
  } else if (!balanced) {
    // The line is already known to be unbalanced; only its line
    // feed matters now.
    continue;
  } else if (byte === 40) {
    expected.push(41); // ( waits for )
  } else if (byte === 91) {
    expected.push(93); // [ waits for ]
  } else if (byte === 123) {
    expected.push(125); // { waits for }
  } else if (byte === 41 || byte === 93 || byte === 125) {
    if (expected.pop() !== byte) {
      balanced = false;
    }
  }
}

// A final line with no trailing line feed still gets its verdict.
if (data.length > 0 && data[data.length - 1] !== 10) {
  verdicts.push(balanced && expected.length === 0 ? "true" : "false");
}

const answer = verdicts.length === 0 ? "" : verdicts.join("\n") + "\n";
writeFileSync("/output/" + fileName.replace(/\.in$/, ".out"), answer);
