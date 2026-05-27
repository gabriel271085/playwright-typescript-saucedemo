# Playwright TypeScript SauceDemo Framework

## Project Overview

This project is an end-to-end automation framework built with Playwright and TypeScript using modern automation testing practices and scalable architecture principles.

The framework automates multiple user flows of the SauceDemo application, including authentication, cart management, and checkout functionality.

The main objective of this project is to demonstrate:

- Page Object Model (POM) architecture
- Reusable and maintainable test design
- Custom Playwright fixtures
- Test data separation
- Structured reporting with `test.step()`
- Scalable automation framework organization

---

## Tech Stack

- Playwright
- TypeScript
- Node.js
- Page Object Model (POM)
- Custom Fixtures
- Git & GitHub
- Playwright HTML Reports
- GitHub Actions (CI/CD)

---

## Framework Architecture

This framework follows the Page Object Model (POM) design pattern to separate UI interactions from test logic.

### Main Architectural Concepts

- Reusable Page Objects
- Centralized locators
- Separation of test data
- Custom Playwright fixtures
- Independent and isolated tests
- Readable E2E scenarios
- Structured reporting using `test.step()`

### Implemented Components

#### Page Objects

All UI interactions are encapsulated inside dedicated page classes.

Example:

- LoginPage
- InventoryPage
- CartPage
- CheckoutInformationPage
- CheckoutOverviewPage
- CheckoutCompletePage

#### Fixtures

Custom fixtures are used to inject reusable Page Object instances automatically into the tests.

This reduces boilerplate code and improves test maintainability.

#### Test Data

Static test data is separated from the test logic.

Example:

- users.ts
- products.ts
- checkoutData.ts
- errorMessages.ts

---

## Folder Structure

```text
project-root/
│
├── pages/
├── tests/
├── fixtures/
├── test-data/
├── playwright-report/
├── test-results/
├── playwright.config.ts
├── package.json
└── README.md