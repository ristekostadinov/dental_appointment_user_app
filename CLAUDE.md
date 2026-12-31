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

6 of 27 tests fail: the `AppComponent` (3), `CardComponent`, `NavigationComponent` and `ProvidersComponent` specs. These are unmodified CLI scaffolds: most lack an `ActivatedRoute` provider, and some render before their inputs exist. The appointment, profile, schedule and auth guard specs are real tests; follow their style.

## Architecture

**Booking flow is driven by the URL.** Each step adds an ID to the path, and there is no shared booking state:

`/` (pick location and category) → `categories/:category/locations/:location/services` → `…/services/:service/providers` → `…/providers/:provider/schedule`

`withComponentInputBinding()` binds route params to `@Input()`s of the same name, so renaming a param in `app.routes.ts` means renaming the input too. Every page except home is lazy-loaded. Each page refetches what it needs by ID through the services in `src/app/services`.

**Terminology:** the UI's "provider" is the backend's "resource" (`/resources/:id`, `resourceId`, `resourceName`). The service for dental services is the class `DentalServiceManager`; `DentalService` is the domain interface.

**API:** base URLs are hardcoded in each service; there are no environment files. `/api/public/**` is unauthenticated, `/api/my-appointments` needs a token and identifies the patient from it, so requests never include the patient, and sign-in/sign-up are under `/api/v1/auth/`.

**Auth:** the sign-in response, including `token`, is stored as JSON in localStorage under `authenticatedPatient`. `AuthService` exposes it as the `currentUser` observable, and `authInterceptor` reads localStorage directly to add the Bearer header, skipping `/api/public/` URLs. `AuthGuard` protects `/profile` using the same key and redirects to `/login` with a `returnUrl` query param, which the login page currently ignores.

**Scheduling:** the server decides which slots are free and whether an appointment can still be cancelled online (`cancellable`). Slot times arrive as clinic time with an offset (`2027-01-11T09:00:00+01:00`). Display them by slicing the string and send `fromDateTime` back unchanged; converting through `Date` would shift them to the browser's time zone.

## i18n

Translation happens at build time with `@angular/localize`: English is the source locale and Macedonian (`mk`) the only target. Mark template text with `i18n` and use `$localize` in TypeScript. After changing text, re-extract and add the matching `<trans-unit>` with a `<target>` to `src/assets/i18n/messages.mk.xlf` by hand. Missing translations only produce a build warning and fall back to English.

The root `messages.xlf` is an outdated extract that the build does not use; running `extract-i18n` without `--output-path` overwrites that one.

## Session notes

`.claude/sessions/` holds one file per working session, named `YYYY-MM-DD-topic.md`, with the sections Done, Decisions, State at the end, and Open. Read the latest one for unfinished work. At the end of a session that changed the repo, add a new file; never include credentials or patient data.
