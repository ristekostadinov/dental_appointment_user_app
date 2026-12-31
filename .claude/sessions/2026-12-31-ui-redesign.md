# 2026-12-31: UI redesign

Branch: `ui-redesign`. Plan: `.claude/plans/2026-12-31-ui-redesign.md`

## Done

- Gave every page the look of the mockups, keeping the page text, steps and URLs.
- The phone menu and footer links now work.
- Fixed glued-together text on My appointments, providers and booking.
- Fixed `$localize` showing in the login error, and the missing "Free slots for" translation.
- Required-field messages show only after a field is skipped (on home, also after searching).
- The header no longer logs the signed-in user and token to the console.

## Decisions

- UI only: mockup features the app doesn't have (city list, week strip, appointment summary and so on) were left out.
- The map on home is a picture, shown from 1024 px wide.
- Prices stay unformatted ("50000 den").

## State at the end

- English and Macedonian builds pass without warnings. Tests: 27 pass, 5 fail (`AppComponent`, `CardComponent`, `ProvidersComponent` specs), all failing before.
- Registering, logging in, booking and cancelling were tested against the local backend. This left the patient `redesign-test@example.com` and one cancelled appointment in the local database.
- Not pushed.

## Open

- Fix the 5 failing specs.
- My appointments shows times in the browser's time zone, but booking shows clinic time.
- The login page ignores the `returnUrl` that `AuthGuard` sends.
- `UserIconComponent` is no longer used.
- The services page has no heading.
