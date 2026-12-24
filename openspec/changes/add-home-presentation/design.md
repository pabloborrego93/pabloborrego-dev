# Design

## The page

- Static HTML without React: nothing on it needs JavaScript.
- It uses the larger type styles of the design system (display, h2, body), which tools do not use. They were only in the style guide page, so they move to `packages/ui`.

## How this site works

- Each path is an ordered list with three steps. The arrows are decoration made with CSS: a screen reader gets the order from the list.
- Every step says why the piece is there, not only its name. The text is always visible, with nothing to click.
- On narrow screens the steps go one below the other.
- The texts describe the real infrastructure. A change in `infrastructure/` or in the pipeline that makes one false has to update it.
