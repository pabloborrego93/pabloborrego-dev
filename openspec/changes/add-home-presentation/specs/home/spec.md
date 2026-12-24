# home Specification

## Purpose

The first page of the site: says who makes it and leads to the tools and projects.

## ADDED Requirements

### Requirement: Presentation

The home page SHALL show the name of the author, what they do, and links to the tools and to their LinkedIn profile.

#### Scenario: Opening the site

- **WHEN** a visitor opens `https://pabloborrego.dev/`
- **THEN** the main heading is "Pablo Borrego", followed by a short text and the links "Open the tools" and "LinkedIn"

#### Scenario: Going to the tools

- **WHEN** the visitor selects "Open the tools"
- **THEN** `/tools/` opens

### Requirement: Presentation as a token

The home page SHALL show a valid JWT and its decoded payload, with the same data as the presentation.

#### Scenario: Decoding the token

- **WHEN** a visitor copies the token and decodes it with any JWT tool
- **THEN** the payload is the one shown on the page, with `"name": "Pablo Borrego"`

#### Scenario: Verifying the token

- **WHEN** a visitor verifies it with HS256 and the secret `pabloborrego.dev`
- **THEN** the signature is valid

#### Scenario: Non-ASCII text

- **WHEN** a value contains `Gutiérrez`
- **THEN** the decoded token shows `Gutiérrez`

### Requirement: Selected projects

The home page SHALL list selected projects with their name, a one-line description and main language. Each one SHALL link to its public repository.

#### Scenario: Opening a project

- **WHEN** a visitor selects "meshtra"
- **THEN** `https://github.com/pabloborrego93/meshtra` opens

### Requirement: Home works without JavaScript

All the content and links of the home page SHALL be present in its HTML.

#### Scenario: Scripts do not run

- **WHEN** a visitor or a search engine opens the home page without running scripts
- **THEN** the presentation, the token and the projects are shown
