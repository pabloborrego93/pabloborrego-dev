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
