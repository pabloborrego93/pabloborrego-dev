# style-guide Specification

## Purpose

A public page with the real tokens and components, used to review the design and to build new tools consistently.

## Requirements

### Requirement: Style guide page

The site SHALL have a page at `/styleguide/` that shows the colors, type, spacing and every shared component with its states, using the same components as the tools.

#### Scenario: Checking a component

- **WHEN** a visitor opens the "Buttons" section of `/styleguide/`
- **THEN** it shows each kind of button in its normal, hover, focus and disabled states

#### Scenario: Both themes

- **WHEN** the visitor switches the theme on that page
- **THEN** every example changes with it
