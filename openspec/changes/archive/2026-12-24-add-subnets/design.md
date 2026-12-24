# Design

A clickable prototype was reviewed before writing this. The code is written again with the components of `packages/ui`.

## The plan is a tree without addresses

Each node is either a block, with an optional name, or two halves. The addresses are calculated from the network and the position in the tree.

- Splitting and merging change one node, so two blocks can never overlap and no address can be lost.
- Changing `10.0.0.0/16` to `172.31.0.0/16` keeps the whole plan.
- Undo keeps the previous trees, up to 100 steps.

Addresses are plain numbers. They fit exactly in a JavaScript number, but not in its 32-bit operators (`<<`, `&`), which give negative values from `128.0.0.0` up. The logic uses multiplication and remainder instead.

## The map is nested boxes, not positions

A split is a flex container with two equal halves, side by side or one above the other, alternating at each level. No coordinates are needed, so there are no `style` attributes, which the Content-Security-Policy blocks. Container queries choose how much text fits in each block.

- Blocks are buttons, in address order. The list shows the same data as text and selects the same block, which also helps when a block is too small to touch.
- Color separates used from free, and never alone: free blocks have a dashed border and the word "free".

## Limits

- 256 subnets: enough for real plans, and the map is unreadable beyond that.
- With the AWS rules on, blocks outside /16 to /28 are allowed but marked. Stopping them would make it impossible to start from a /8 and divide it.
