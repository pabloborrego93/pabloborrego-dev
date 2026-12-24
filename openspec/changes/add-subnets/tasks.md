# Tasks

## 1. Logic, tests first

- [x] 1.1 Read a network: valid, incomplete, out of range and not aligned, with the suggested correction
- [x] 1.2 Tree: split, merge, name, list of subnets, percentage in use
- [x] 1.3 Usable addresses, with and without the AWS rules
- [x] 1.4 Text to copy

## 2. Interface, tests first

- [x] 2.1 Map with selection, by touch and with the keyboard
- [x] 2.2 Panel of the selected block: name, split, merge, undo
- [x] 2.3 List of subnets and copy button
- [x] 2.4 Page `/subnets/` and its entry in the list of tools

## 3. Verification

- [x] 3.1 `npm run check` passes
- [x] 3.2 Check every scenario in a real browser: both themes, 1280px and 390px wide, touch screen, reduced motion, no Content-Security-Policy errors
- [x] 3.3 On a phone screen the map and the Split button fit without scrolling
- [x] 3.4 Compare the sizes with another subnet calculation for every prefix from /0 to /32
