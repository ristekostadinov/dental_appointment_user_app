# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Patient-facing Angular 22 app for booking dental appointments. Standalone components, zone.js change detection, Tailwind 3, no state library. The backend is a separate service expected at `http://localhost:8080`.

## Commands

```bash
npm start                                  # dev server on http://localhost:4200 (English)
npx ng serve --configuration mk            # dev server in Macedonian
npm run build                              # production build to dist/
npx ng build --configuration production,mk # optimized Macedonian build (mk alone is unoptimized)
npx ng test --watch=false --browsers=ChromeHeadless
npx ng test --watch=false --browsers=ChromeHeadless --include='**/login.component.spec.ts'  # single spec
npx ng extract-i18n --output-path src/assets/i18n   # regenerate messages.xlf
```

No linter or e2e runner is configured. Tests use Karma/Jasmine; if Chrome isn't installed, set `CHROME_BIN` to another Chromium browser such as Edge.

### Known test failures

- `ng test` currently fails to compile, even with `--include`, because `auth.guard.spec.ts` imports a functional `authGuard` while `auth.guard.ts` exports the class `AuthGuard`.
- With that spec excluded, 7 of the other 19 tests fail. Most specs are unmodified CLI scaffolds: some lack an `ActivatedRoute` provider, and some render before their data or inputs exist.

## Architecture

**Booking flow is driven by the URL.** Each step adds an ID to the path, and there is no shared booking state:

`/` (pick location and category) → `categories/:category/locations/:location/services` → `…/services/:service/providers` → `…/providers/:provider/schedule`

`withComponentInputBinding()` binds route params to `@Input()`s of the same name, so renaming a param in `app.routes.ts` means renaming the input too. Every page except home is lazy-loaded. Each page refetches what it needs by ID through the services in `src/app/services`.

**Terminology:** the UI's "provider" is the backend's "resource" (`/resources/:id`, `resourceId`, `resourceName`). The service for dental services is the class `DentalServiceManager`; `DentalService` is the domain interface.

**API:** base URLs are hardcoded in each service; there are no environment files. `/api/public/**` is unauthenticated, `/api/appointments/**` needs a token, and sign-in/sign-up are under `/api/v1/auth/`.

**Auth:** the sign-in response, including `token`, is stored as JSON in localStorage under `authenticatedPatient`. `AuthService` exposes it as the `currentUser` observable, and `authInterceptor` reads localStorage directly to add the Bearer header, skipping `/api/public/` URLs. `AuthGuard` is not attached to any route, and it checks a different localStorage key (`currentUser`), so it would reject logged-in users if wired up as is.

**Scheduling:** `ScheduleAppointmentComponent` holds a hardcoded list of 30-minute slots and disables those that are past or overlap the booked slots fetched for the chosen date. Appointment times are sent as local time with an explicit UTC offset (`2025-11-08T09:00:00+01:00`).

## i18n

Translation happens at build time with `@angular/localize`: English is the source locale and Macedonian (`mk`) the only target. Mark template text with `i18n` and use `$localize` in TypeScript. After changing text, re-extract and add the matching `<trans-unit>` with a `<target>` to `src/assets/i18n/messages.mk.xlf` by hand. Missing translations only produce a build warning and fall back to English.

The root `messages.xlf` is an outdated extract that the build does not use; running `extract-i18n` without `--output-path` overwrites that one.
