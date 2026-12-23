# @pabloborrego/ui

Design tokens and React components. Used only inside this repository, not published to npm. See them at [pabloborrego.dev/styleguide](https://pabloborrego.dev/styleguide/).

```tsx
import { Button, CodeEditor } from "@pabloborrego/ui";
import "@pabloborrego/ui/styles.css";
```

- `src/tokens.css`: color, type, spacing and sizes, for the dark and light themes
- `src/components.css`: the `pb-*` classes, usable without React
- `src/*.tsx`: the components
- `src/fonts/`: IBM Plex Sans and Mono, under the SIL Open Font License (`LICENSE.txt`)

The theme is the `data-theme` attribute (`dark` or `light`) of the `html` element.

This code is the source of truth. The first version came from a Claude Design project: if that project is used again, sync it from this package first.

The rules for using the components are in the Design section of [CLAUDE.md](../../CLAUDE.md).
