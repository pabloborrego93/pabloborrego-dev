# website Specification

## Purpose

The site that hosts the tools: what is true for every page, whatever tool it contains.

## Requirements

### Requirement: Data stays in the browser

Every page SHALL carry a Content-Security-Policy that makes the browser block network requests from scripts.

#### Scenario: A script tries to send data

- **WHEN** any script on a page calls `fetch`, `XMLHttpRequest`, `WebSocket` or `navigator.sendBeacon`
- **THEN** the browser blocks the request

### Requirement: One canonical address per page

The site SHALL serve each page only at `https://pabloborrego.dev/<path>/` and permanently redirect any variant.

#### Scenario: Missing trailing slash

- **WHEN** a visitor opens `https://pabloborrego.dev/base64`
- **THEN** they are redirected with status 301 to `https://pabloborrego.dev/base64/`

#### Scenario: www subdomain

- **WHEN** a visitor opens `https://www.pabloborrego.dev/base64`
- **THEN** they are redirected with status 301 to `https://pabloborrego.dev/base64/` in a single step

#### Scenario: Unencrypted address

- **WHEN** a visitor opens `http://pabloborrego.dev/`
- **THEN** they are redirected to `https://pabloborrego.dev/`

### Requirement: Clear answer for unknown addresses

The site SHALL answer unknown addresses with status 404 and a page that links to the home page.

#### Scenario: Unknown page

- **WHEN** a visitor opens `https://pabloborrego.dev/does-not-exist/`
- **THEN** the status is 404 and the page shows "Page not found" with a link to `/`

### Requirement: The site cannot be embedded

The site SHALL forbid other sites from showing its pages inside a frame.

#### Scenario: Another site embeds a page

- **WHEN** another site loads a page in an `iframe`
- **THEN** the browser refuses to show it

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
