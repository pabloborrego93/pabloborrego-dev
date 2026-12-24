# tool-directory Specification

## Purpose

The page at `/tools/`: lets a developer find a tool in seconds and see what it does before opening it.

## Requirements

### Requirement: List of tools

The home page SHALL list every tool with its name, a short description and its path. Tools that are not available yet SHALL be marked "Soon" and SHALL NOT be links.

#### Scenario: Available tool

- **WHEN** a visitor selects a tool that is available
- **THEN** its page opens

#### Scenario: Tool that is not available yet

- **WHEN** the list shows "Decode JWT" and that tool has not been published
- **THEN** it is marked "Soon", its example can be seen and it does not lead to a missing page

### Requirement: Filter

The home page SHALL filter the list while the visitor types, by name and related words, ignoring case, accents and surrounding spaces.

#### Scenario: Related word

- **WHEN** the visitor types `token`
- **THEN** only "Decode JWT" is listed

#### Scenario: Case, accents and spaces

- **WHEN** the visitor types ` JSÓN `
- **THEN** "Compare JSON" is listed

#### Scenario: No matches

- **WHEN** the visitor types `zzz`
- **THEN** the page says that no tool matches "zzz" and offers a "Clear filter" button

#### Scenario: Empty filter

- **WHEN** the visitor clears the filter
- **THEN** every tool is listed

### Requirement: Keyboard navigation

The list SHALL be usable with the keyboard alone.

#### Scenario: Jump to the filter

- **WHEN** the visitor presses `/` while not typing in a field
- **THEN** the focus moves to the filter and no `/` is typed

#### Scenario: Move through the list

- **WHEN** the focus is on the filter and the visitor presses the down arrow
- **THEN** the focus moves to the first tool, and up, down, Home and End move through the list

### Requirement: Example of the selected tool

The home page SHALL show an example, with input and output, of the tool that has the focus or the pointer over it.

#### Scenario: Focus on a tool

- **WHEN** the focus moves to "Convert Base64"
- **THEN** the example shows a text and its Base64 form

### Requirement: Usable without JavaScript

The list of tools and its links SHALL be present in the HTML of the page.

#### Scenario: Scripts do not run

- **WHEN** a visitor or a search engine opens the home page without running scripts
- **THEN** every tool is listed and the available ones can be opened
