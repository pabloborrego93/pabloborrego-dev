# website Specification

## ADDED Requirements

### Requirement: Main navigation

Every page SHALL have a header with links to the home page, the tools, the source code and the LinkedIn profile of the author.

#### Scenario: Order of the links

- **WHEN** a visitor opens any page
- **THEN** the header shows the logo, "Tools", "Source" and "LinkedIn", in that order

#### Scenario: Current page

- **WHEN** a visitor is on `/tools/`
- **THEN** "Tools" is marked as the current page, also for screen readers

#### Scenario: LinkedIn

- **WHEN** a visitor selects "LinkedIn"
- **THEN** `https://www.linkedin.com/in/pabloborregogutierrez/` opens
