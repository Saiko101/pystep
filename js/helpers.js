// Shared helpers used by the lesson files.
const LESSONS = [];

// True when the source code matches a pattern.
const has = (code, pattern) => pattern.test(code);

// Deep equality for plain values, lists and dictionaries (key order ignored).
function same(a, b) {
  if (a === b) return true;
  if (typeof a !== "object" || typeof b !== "object" || !a || !b) return false;
  const keys = Object.keys(a);
  if (keys.length !== Object.keys(b).length) return false;
  return keys.every(k => same(a[k], b[k]));
}

// Ignores spacing differences that don't change the meaning of printed text:
// extra or trailing spaces, and spaces next to symbols ("2+3 =" matches "2 + 3 =").
// Spaces between two words or numbers still count.
const tidy = line => line.trim().replace(/\s+/g, " ").replace(/ ?([^A-Za-z0-9 ]) ?/g, "$1");

// True when these lines appear next to each other in the output.
const printed = (x, ...lines) =>
  ("\n" + x.out.map(tidy).join("\n") + "\n").includes("\n" + lines.map(tidy).join("\n") + "\n");

// Adds every lesson in a section to the course.
function section(name, lessons) {
  lessons.forEach(lesson => LESSONS.push({ section: name, ...lesson }));
}
