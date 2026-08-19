# Implementation Plan: GHMC Waste Scanner

## Technical Context

Language/Version: JavaScript with React 19
Primary Dependencies: Vite, Tailwind CSS, Lucide React, Gemini API
Testing: Vitest, V8 coverage, ESLint, TypeScript no-emit checks
Target Platform: Mobile-first browser app

## Constitution Check

- GHMC-localized guidance is required in the prompt and result UI.
- Camera use remains user-initiated and browser-local until scan.
- AI response contract is JSON-only and covered by tests.
- Required checks must pass before release.

## Verification

- `npm run format`
- `npm run lint`
- `npm run type_check`
- `npm run test`
- `npm run coverage`
- `npm run audit`
- `npm run build`
