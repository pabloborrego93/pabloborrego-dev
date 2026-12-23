export type Theme = "dark" | "light";
export interface ColorToken {
  name: string;
  dark: string;
  light: string;
}

/** Reads the color tokens of both themes from the text of tokens.css. */
export function parseColors(css: string): ColorToken[] {
  const read = (selector: string) => {
    const block = css.split(selector)[1]?.split("}")[0] ?? "";
    return new Map(
      [...block.matchAll(/--([\w-]+):\s*(#[0-9a-f]{6})/g)].map((m) => [
        m[1]!,
        m[2]!,
      ]),
    );
  };
  const light = read('[data-theme="light"]');
  return [...read('[data-theme="dark"]')].map(([name, dark]) => ({
    name,
    dark,
    light: light.get(name)!,
  }));
}

/** WCAG contrast ratio between two #rrggbb colors. */
export function contrast(a: string, b: string): number {
  const luminance = (hex: string) => {
    const [r, g, b] = [1, 3, 5].map((i) => {
      const c = parseInt(hex.slice(i, i + 2), 16) / 255;
      return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    }) as [number, number, number];
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const [dark, light] = [luminance(a), luminance(b)].sort((x, y) => x - y) as [
    number,
    number,
  ];
  return (light + 0.05) / (dark + 0.05);
}
