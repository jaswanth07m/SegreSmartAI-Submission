# SegreSmart AI Constitution

## Core Principles

### I. GHMC-Localized Guidance

All classification behavior must stay specific to Hyderabad, India, and GHMC-style segregation guidance. Waste results must include item name, category, color, disposal instruction, tips, and a GHMC note.

### II. Privacy-First Camera Use

Camera access must remain browser-local until a user intentionally scans. The app must not persist captured images or expose API keys in committed files.

### III. Stable AI Response Contract

The waste segregator prompt must require JSON-only responses matching the frontend contract. Changes to response fields require matching UI and test updates.

### IV. Verified JavaScript Delivery

Every release must pass formatting, linting, type checking, tests, coverage, build, dependency audit, and secret scanning.

### V. Specification Before Behavior Changes

Changes to waste categories, disposal rules, camera behavior, model prompts, or user-facing scan flows must update the relevant files under `specs/`.

## Governance

This constitution governs specification, planning, task generation, and implementation work. Amendments require updating `.specify/templates/*`, relevant specs, and `CHANGELOG.md` when user-visible behavior changes.
