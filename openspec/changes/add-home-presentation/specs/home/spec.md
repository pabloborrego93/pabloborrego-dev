# home Specification

## Purpose

The first page of the site: says who makes it, shows how it is built and leads to the tools.

## ADDED Requirements

### Requirement: Presentation

The home page SHALL show the name and role of the author, and links to the tools and to their LinkedIn profile.

#### Scenario: Opening the site

- **WHEN** a visitor opens `https://pabloborrego.dev/`
- **THEN** the main heading is "Pablo Borrego", followed by "Solutions Architect", a short text and the links "Open the tools" and "LinkedIn"

#### Scenario: Going to the tools

- **WHEN** the visitor selects "Open the tools"
- **THEN** `/tools/` opens

### Requirement: How the site works

The home page SHALL explain, in order, the pieces involved in opening a page and in changing the site, with the reason for each one.

#### Scenario: Opening a page

- **WHEN** a visitor reads "When you open a page"
- **THEN** it lists "Your browser", "CloudFront" and "S3", in that order, and says that what is pasted stays in the browser

#### Scenario: Changing the site

- **WHEN** a visitor reads "When I change something"
- **THEN** it lists "Pull request", "GitHub Actions" and "CloudFormation", in that order

#### Scenario: Checking it

- **WHEN** a visitor selects "Read the decisions" or "See the infrastructure"
- **THEN** the public repository opens at the decision records or at the infrastructure template

### Requirement: Home works without JavaScript

All the content and links of the home page SHALL be present in its HTML.

#### Scenario: Scripts do not run

- **WHEN** a visitor or a search engine opens the home page without running scripts
- **THEN** the presentation and both explanations are shown
