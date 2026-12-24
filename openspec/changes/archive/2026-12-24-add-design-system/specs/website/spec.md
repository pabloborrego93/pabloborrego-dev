# Spec Delta

## ADDED Requirements

### Requirement: Dark and light themes

Every page SHALL be available in a dark and a light theme. Dark is the default, and the visitor's choice SHALL be remembered on that device.

#### Scenario: First visit

- **WHEN** a visitor opens the site for the first time
- **THEN** it is shown in the dark theme

#### Scenario: Choice is remembered

- **WHEN** a visitor selects "Light theme" and opens another page or comes back later
- **THEN** the page is shown in the light theme from the first paint, without a flash of the dark one

#### Scenario: Storage is not available

- **WHEN** the browser blocks local storage and the visitor selects "Light theme"
- **THEN** the current page changes to the light theme and no error is shown

### Requirement: Readable text in both themes

Text SHALL have a contrast of at least 4.5:1 with its background in both themes.

#### Scenario: Secondary text

- **WHEN** secondary text is shown on a panel
- **THEN** its contrast is at least 4.5:1 in the dark and in the light theme

### Requirement: No third-party resources

Pages SHALL load every resource, fonts included, from `https://pabloborrego.dev`.

#### Scenario: Opening a page

- **WHEN** a visitor opens any page with an empty cache
- **THEN** the browser makes no request to any other domain
