# Next publish (one deploy for everything below)

This branch collects every site change waiting for the next publish, so the site deploys once
(Netlify builds only `main`; this branch costs no deploy credits). Nothing here is live.

## What is in it

*Sun 11/22's batch published (commit 0505d5c). Fri 11/27: the Episode 3 guide wording fix and the
publish checker fix were folded into `main` (commit 6ae90e8, not live yet); they go out with the
next publish from `main`. The list starts fresh below.*

1. **Booking buttons open Cristina's 10-minute consultation directly** (Wed 12/02): on the EMDR and
   Women's Trauma pages, every "New Clients" / "Request an appointment" button now opens the booking
   window already set to Cristina and her 10-minute phone consultation, so a visitor's next click is
   choosing in person or video. Before, the popup opened on "choose a clinician" (or, for the plain
   links, her old SimplePractice homepage, where they had to click "Request appointment" again). Uses
   SimplePractice's own widget settings (`data-spwidget-clinician-id`, `data-spwidget-cpt-code-id`, the
   same clinician ID the Team page's "Schedule with Cristina" button already uses); the link behind each
   button, used if the popup script fails, goes straight to the same step in the client portal. The
   booking script itself and the Existing Clients links are unchanged. Files: `services/emdr.html`,
   `services/trauma-therapy-for-women.html`.
2. **Booking button wording matches the ad** (Wed 12/02): on the same two pages the main button now
   reads "Book your 10-minute phone consultation" ("Book a 10-minute call" on phones, where the long
   version would not fit), the bottom band's button says "Book a 10-minute call", and the menu's
   "New Clients · Book" says "Book a 10-minute call". The ad promises a 10-minute phone consultation,
   so the page now says the same thing. The header's "New Clients" button keeps its wording. Never
   "free" (Florida 456.062). Files: the same two pages.
3. **Cristina's photo near the top** (Wed 12/02): both pages showed no face, only a stock mug photo. The
   hero now has a small portrait with "Cristina Ally, LMHC · Winter Park and telehealth in Florida",
   right above the booking button. It is a 17 KB square crop of her Team page portrait
   (`assets/team/cristina-portrait-240.jpg`, new file; the original is untouched), same alt text as the
   About and Team pages, so the page stays fast. Files: the same two pages plus the new image.
4. **More chances to book** (Wed 12/02): a booking button right after "A little about me" on both
   pages, plus a slim "Book a 10-minute call" bar along the bottom of the screen on phones only. The
   bar tucks away while the top button, the bottom booking band or the footer is on screen, so it never
   sits over the footer, and it does not slide for visitors who have reduced motion turned on. Reuses
   the site's existing button styles; the new styling lives only on these two pages. Files: the same
   two pages.
5. **EMDR page: the unconfirmed $370 double-session line is gone** (Wed 12/02): removed "EMDR is often
   scheduled as an extended (double) session at $370" from the practical details, "and EMDR is often
   scheduled as a double session" from the insurance answer (visible FAQ and its search data), and the
   matching $370 entry in the page's search data. Nobody had confirmed with Crissy that EMDR is often a
   double session. The page still says $185 per 50-minute session; the Rates page is untouched.
   File: `services/emdr.html`.

## How to add a change

Commit on `drafts/next-publish` (pull first). Keep each change its own commit with a plain message,
and add one line to the list above.

## How Crissy reviews it (for her Codex)

Read this whole file first. Then, one change at a time, unhurried (she may be between clients; it is fine
to stop after any change and pick up later):

1. Show her the before and after in plain words (`git diff main..drafts/next-publish -- <file>`): what a
   visitor will see differently, and why it helps people find her.
2. Ask: keep it, change the wording, or drop it. Her words and her facts only.
3. Commit any edit she wants on this branch, message ending `[skip ci]`, and push this branch.

Never publish, merge into `main`, open a pull request, or deploy from this branch. When she is done,
tell her Claude and Kevin will publish everything together in one deploy.
