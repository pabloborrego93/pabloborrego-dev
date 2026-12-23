export interface Token {
  text: string;
  /** Key, string, number or literal (true, false, null). */
  kind?: "key" | "str" | "num" | "lit";
}

export const plain = (line: string): Token[] => [{ text: line }];

/**
 * Colors one line of JSON. JSON strings cannot span lines, so each line can be
 * read on its own. It also accepts invalid JSON: it never fails or drops text.
 */
export function highlightJson(line: string): Token[] {
  const tokens: Token[] = [];
  const add = (text: string | undefined, kind?: Token["kind"]) => {
    if (text) tokens.push(kind ? { text, kind } : { text });
  };
  let last = 0;
  for (const m of line.matchAll(
    /("(?:[^"\\]|\\.)*")(\s*:)?|(-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)|\b(?:true|false|null)\b/g,
  )) {
    add(line.slice(last, m.index));
    if (m[1]) {
      add(m[1], m[2] ? "key" : "str");
      add(m[2]);
    } else {
      add(m[0], m[3] ? "num" : "lit");
    }
    last = m.index + m[0].length;
  }
  add(line.slice(last));
  return tokens;
}
