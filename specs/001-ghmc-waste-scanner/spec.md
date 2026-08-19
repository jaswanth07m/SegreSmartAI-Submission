# Feature Specification: GHMC Waste Scanner

## User Story

As a Hyderabad resident, I want to scan a waste item with my phone camera so that I can identify the correct GHMC segregation category and disposal action.

## Functional Requirements

- The app must request camera access only when the scanner screen is active.
- The app must capture a frame only when the user taps the scan button.
- The AI response must include `item`, `category`, `color`, `disposal`, `tips`, and `ghmc_note`.
- The result UI must show the category, disposal instruction, tips, and GHMC note.
- The app must show a clear error when the Gemini API key is missing.

## Acceptance Criteria

- Given camera permission is granted, the scanner preview becomes visible.
- Given a valid API key and scan response, the result sheet displays GHMC-aware disposal guidance.
- Given the API key is missing, the app shows the missing-key message without crashing.

## Edge Cases

- Camera permission denied
- Mobile browser requiring HTTPS
- Model returns malformed JSON
- User scans before video metadata is ready
