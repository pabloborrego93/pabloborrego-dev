# tool-controls Specification

## Purpose

Behavior shared by every tool, so that learning one is enough to use the rest.

## Requirements

### Requirement: Copy with confirmation

A copy button SHALL copy plain text and confirm the result in the button itself for 2 seconds, also to screen readers.

#### Scenario: Copied

- **WHEN** the visitor copies the output `SGVsbG8=`
- **THEN** the clipboard contains exactly `SGVsbG8=` and the button says "Copied"

#### Scenario: The browser refuses

- **WHEN** the browser does not allow access to the clipboard
- **THEN** the button says "Not copied"

#### Scenario: Nothing to copy

- **WHEN** there is no output
- **THEN** the button is disabled

### Requirement: Code editor

The code editor SHALL show line numbers and highlight the text, while undo, search, selection and screen readers keep working as in a normal text field.

#### Scenario: Leaving the editor

- **WHEN** the focus is in the editor and the visitor presses Tab
- **THEN** the focus moves to the next control and the text does not change

#### Scenario: Text is kept exactly

- **WHEN** the visitor pastes `{"name": "Ñandú 🦤 <b>"}`
- **THEN** the editor holds and shows exactly that text, and `<b>` is not interpreted as HTML

#### Scenario: Empty editor

- **WHEN** the editor is empty
- **THEN** it shows its placeholder and line number 1

#### Scenario: Line with an error

- **WHEN** a tool reports an error in line 3
- **THEN** line 3 is marked, and the message below the editor gives the line and the column and is announced to screen readers

### Requirement: Result views

Tabs SHALL switch between views of the same result and work with the keyboard.

#### Scenario: Arrow keys

- **WHEN** the focus is on the first of two tabs and the visitor presses the right arrow
- **THEN** the second tab is selected and its content is shown

#### Scenario: Last tab

- **WHEN** the focus is on the last tab and the visitor presses the right arrow
- **THEN** the first tab is selected

### Requirement: Touch and motion preferences

Controls SHALL adapt to the device and preferences of the visitor.

#### Scenario: Touch screen

- **WHEN** the site is used with a touch screen
- **THEN** controls are at least 44px high, fields use 16px text and keyboard shortcuts are hidden

#### Scenario: Reduced motion

- **WHEN** the visitor has asked the system to reduce motion
- **THEN** no animation is shown
