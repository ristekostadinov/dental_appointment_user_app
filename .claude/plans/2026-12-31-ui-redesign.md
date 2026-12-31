# Redesign the patient app (UI only)

**Status:** in progress on `ui-redesign`. Steps 1 to 5 and 8 (My appointments) are done; next is step 6 (schedule).
**Mockups:** `../screenshots/user_frontend_mockup/`, next to this repo (HTML and PNG for each screen). They are not in git.

**Goal:** give every existing page the look of `user_frontend_mockup`, on phone and desktop. Pages keep their current text, steps, URLs and behaviour. Only the header and footer take the mockup's text.

## Rules
- Changes stay in templates, styles and Tailwind config. Page component code, services, routes and API calls are not touched.
- Current text and its Macedonian translations stay word for word. Where the mockup says something else ("See times", "Book 10:30"), the app's text wins.
- Mockup features the app doesn't have are left out: city list and search, category panel, week strip and calendar, day counts, appointment summary, login while booking, "booked" page.

## Steps
1. **Foundation:** new branch from `master` once the current fix branch is merged. Add the mockup's colours, corner sizes and the Onest font (self-hosted, with Cyrillic) to Tailwind, plus shared button, field and card styles.
2. **Header and footer:** curved navy shapes, tooth logo and the mockup's links: Home, Register, Log in, or My appointments and Log out when logged in. New text gets Macedonian translations.
3. **Home:** the same location and category selects and Search button, in a white card on the pale blue background. On desktop the mockup's map of Macedonia sits beside it as a picture; on phones it's hidden, as in the mockup. It isn't clickable, so the dots get no hover effect. Its ten city names get Macedonian translations.
4. **Services:** the current cards become the mockup's white rows, keeping the ID line and "Select Service".
5. **Providers:** full-width rows with name, description, address, price and "Schedule Appointment", in the current order.
6. **Schedule:** clinic details card, the same date field, and free times as the mockup's time buttons (still radio buttons underneath). The 30-minute heading and late-cancellation warning stay.
7. **Login and register:** the mockup's form card and fields, with the same fields, validation and buttons. Insurance stays a select.
8. **My appointments:** the mockup's rows with "Cancel" or "To cancel, please call the clinic."
9. **Modal, error, empty and loading states:** same text, new colours. The mockups don't show these, so I'll follow their style.
10. **Finish:** update `CLAUDE.md` and add session notes.

## Small exceptions to "no new behaviour"
- **Phone menu:** the current menu button doesn't open anything, so phone users can't reach Login. The new header needs it to work.
- **Required-field messages:** they show only after a field is skipped or the form is submitted, not on page load. Done on home; login and register get the same in step 7.
- **Footer links:** they do nothing today. The mockup's links need to work and to know whether someone is logged in.

## Fix: `$localize` showing in the login error
- **Cause:** `$localize` only works in TypeScript. In a template, `title="..."` is plain text, so the word `$localize` and its backticks are shown to users. The `i18n-title` beside it already does the translating.
- **Where:** only the title and message of the login error popup. The `$localize` calls in `.ts` files are correct and stay.
- **In Macedonian:** the text is translated, but both translations end in a stray backtick.
- **Fix:** use `title="Sign In Failed" i18n-title` and the same for the message. This changes their translation IDs, so I'll update both entries in `messages.mk.xlf` and remove the backticks. Translations keep working.

## Checks
- The 21 passing specs still pass without edits, and no new failures appear. The 6 failing ones are a separate job.
- The login error shows clean text in both languages, and the `mk` build reports no new missing translations.
- The diff shows no changes to page component code, apart from the header and footer.
- Screenshots of every page at phone and desktop widths, in English and Macedonian, compared with the mockups for style. Keyboard focus and contrast checked too.
- One booking and one cancellation against the local backend, to confirm nothing changed.
