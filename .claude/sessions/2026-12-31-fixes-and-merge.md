# 2026-12-31: CLAUDE.md, two fixes and a merge conflict

Branch: `fix/password-logging-and-booking-timezone`

## Done

- Added `CLAUDE.md`.
- Removed the `console.log` that printed sign-in credentials in `login.component.ts` (`5c1e438`).
- Fixed bookings using today's UTC offset instead of the appointment date's (`d7fa971`). Superseded by the merge below.
- Merged `origin/master` (PR #3) into the branch and resolved the conflict in `schedule-appointment.component.ts`.

## Decisions

- Kept master's version of `schedule-appointment.component.ts`. The server now sends slots with their UTC offset and the app returns them unchanged, so the offset fix is not needed.

## State at the end

- Production `mk` build passes. Tests: 21 pass, 6 fail (`AppComponent`, `CardComponent`, `NavigationComponent`, `ProvidersComponent` specs).
- The merge commit has not been pushed.

## Open

- Fix the 6 failing specs.
- The profile page shows appointment times in the browser's time zone, but the booking page shows clinic time.
- Appointments booked across a daylight saving change before PR #3 may be stored an hour off; check the backend data.
- "Free slots for" has no Macedonian translation.
- The login page ignores the `returnUrl` that `AuthGuard` sends.
