import { highlightJson, plain, type CodeLine } from "@pabloborrego/ui";

export interface Tool {
  id: string;
  name: string;
  description: string;
  /** Extra words for the filter. */
  words: string;
  /** Has a page. The others are listed as "Soon". */
  available: boolean;
  example: { label: string; lines: CodeLine[] }[];
}

const numbered = (tokens: CodeLine["tokens"], i: number): CodeLine => ({
  mark: String(i + 1),
  tokens,
});
const json = (...lines: string[]) =>
  lines.map((l, i) => numbered(highlightJson(l), i));
const text = (...lines: string[]) => lines.map((l, i) => numbered(plain(l), i));
const pairs = (...rows: [string, string][]) =>
  rows.map(([key, value], i) =>
    numbered([{ text: key.padEnd(14), kind: "key" }, { text: value }], i),
  );

export const tools: Tool[] = [
  {
    id: "subnets",
    name: "Split a network",
    description: "Divide a CIDR block into subnets on a map",
    words: "cidr subnet vpc aws ip ipv4 address mask",
    available: true,
    example: [
      { label: "Network", lines: text("10.0.0.0/16") },
      {
        label: "Subnets",
        lines: pairs(
          ["private-a", "10.0.0.0/18"],
          ["private-b", "10.0.64.0/18"],
          ["private-c", "10.0.128.0/18"],
          ["public-a", "10.0.192.0/20"],
        ),
      },
    ],
  },
  {
    id: "json-diff",
    name: "Compare JSON",
    description: "Differences between two documents, by line or by path",
    words: "diff differences changes",
    available: false,
    example: [
      { label: "Original", lines: json('{ "port": 8080, "tls": false }') },
      { label: "Modified", lines: json('{ "port": 8443, "tls": false }') },
      {
        label: "Differences",
        lines: [
          { tokens: plain("{") },
          { mark: "−", state: "del", tokens: plain('  "port": 8080,') },
          { mark: "+", state: "add", tokens: plain('  "port": 8443,') },
          { tokens: plain('  "tls": false') },
          { tokens: plain("}") },
        ],
      },
    ],
  },
  {
    id: "base64",
    name: "Convert Base64",
    description: "Encode text or decode a string, with UTF-8",
    words: "encode decode text",
    available: false,
    example: [
      { label: "Text", lines: text("Hello, wörld 👋") },
      { label: "Base64", lines: text("SGVsbG8sIHfDtnJsZCDwn5GL") },
    ],
  },
  {
    id: "jwt",
    name: "Decode JWT",
    description: "Header, payload and dates of a token",
    words: "token payload claims",
    available: false,
    example: [
      {
        label: "Token",
        lines: [
          {
            mark: "1",
            tokens: [
              { text: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9", kind: "key" },
              { text: "." },
            ],
          },
          {
            tokens: [
              { text: "eyJzdWIiOiI0MiIsImlhdCI6MTc5ODA2MTI4MH0", kind: "str" },
              { text: "." },
            ],
          },
          {
            tokens: [
              {
                text: "YudN6wnNgL5PFwmx8Uyuqzbd10ejgbq9CNm6LHxIlPQ",
                kind: "lit",
              },
            ],
          },
        ],
      },
      { label: "Header", lines: json('{ "alg": "HS256", "typ": "JWT" }') },
      { label: "Payload", lines: json('{ "sub": "42", "iat": 1798061280 }') },
    ],
  },
  {
    id: "pem",
    name: "Read PEM certificate",
    description: "Subject, issuer, expiry and fingerprint",
    words: "tls ssl x509 fingerprint date",
    available: false,
    example: [
      {
        label: "PEM",
        lines: text(
          "-----BEGIN CERTIFICATE-----",
          "MIIBgTCCASegAwIBAgIUFhY5rX95JuNYPXrkz3SXXyLGJYAwCgYIKoZIzj0EAwIw",
          "…",
          "-----END CERTIFICATE-----",
        ),
      },
      {
        label: "Certificate",
        lines: pairs(
          ["subject", "CN=example.dev"],
          ["issuer", "CN=example.dev"],
          ["valid until", "2027-12-23T22:01:26Z"],
          ["sha-256", "75:75:00:99:5D:8C:3C:9E:94:71:02:02:…"],
        ),
      },
    ],
  },
  {
    id: "timestamp",
    name: "Convert timestamp",
    description: "From Unix seconds to an ISO date and back",
    words: "unix epoch date time iso",
    available: false,
    example: [
      { label: "Unix", lines: json("1798061280") },
      {
        label: "Date",
        lines: pairs(
          ["utc", "2026-12-23T21:28:00Z"],
          ["madrid", "2026-12-23T22:28:00+01:00"],
        ),
      },
    ],
  },
];

const fold = (s: string) =>
  s
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "");

/** Tools whose name or related words contain the text, ignoring case and accents. */
export const filterTools = (list: Tool[], query: string) =>
  list.filter((t) => fold(`${t.name} ${t.words}`).includes(fold(query)));
