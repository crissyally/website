# Next publish (one deploy for everything below)

This branch collects every site change waiting for the next publish, so the site deploys once
(Netlify builds only `main`; this branch costs no deploy credits). Nothing here is live.

## What is in it (branch `drafts/online-therapy-1211`, for Cristina's read, Fri 12/11)

1. **New page: Online Therapy and EMDR in Florida** (`services/online-therapy-florida.html`). Built from lines already on the site. Sand tray is noted as in person only. Booking buttons open the portal with Cristina pre-selected (the person picks the service), the same as the trauma page; the two links worded "Request a 10-minute consultation through the client portal" open the consultation directly. No phone-call buttons. The EMDR extended-session line is NOT on this page (still question a below).
   One new sentence to confirm: "Online sessions are for clients in Florida, so you'll need to be in Florida at the time of your session."
2. **Links to it**: Services hub ("More about online therapy") and the EMDR page; sitemap entry; `/services/online-therapy-florida.html` redirect; the old `/telehealth-services` address now points to the new page (Kevin's ok 12/11).
3. **Trauma recovery page**: small "Trauma therapy in Winter Park, FL" label above the headline (headline unchanged), "(PTSD)" after post-traumatic stress, "a trauma therapist here in Winter Park" in the bio line, search descriptions say "Trauma therapy", and the about page links "trauma survivors" to the trauma page.

One publish after her yes. Nothing is live.

## Earlier bundle (published 12/07-12/08)

### What was in it

*Live already (published earlier): the ad-page booking-button counter (12/03) and the booking-link changes.
This bundle is on branch `drafts/bundle-1208`, built fresh from main on Mon 12/07 for Kevin's review.*

1. **Listener's guides 1-3, new design** (Cristina's mockup, 12/07): small print with the episode and page
   number on every page, "New episodes and email updates: sexologyexplained.com", and her contact card
   (photo, title, website, QR code to /contact). Files: `assets/podcasts/guides/sexology-explained-0{1,2,3}-guide.pdf`.
2. **Visitor counter on the 15 pages that never had it**: the two ad pages (EMDR, Women's Trauma), the other
   service pages, the services hub, the blog index and 7 posts. The same cookie-free Cloudflare Web Analytics
   snippet as every other page; visitors see no change. Lets us compare ad visits with booking presses.
3. **Podcast page link counts**: `js/podcast-clicks.js` sends only "podcasts" plus the kind of link pressed
   (guide-ep1..9, spotify, instagram, linkedin, subscribe, question-form) to the same counts-only tally. Needs the
   tally service update (flourish-clicks, crissy-finance commit 09e8c68) deployed at the same time, or the
   counts are rejected (harmlessly). Tested 12/07 in a browser: no script errors, correct labels.

Not in this bundle: the questions for Crissy below and the site-wide booking proposal (need her answers),
the draft online-therapy page and team roster (stale drafts).

## Questions for Crissy (not changes; nothing below has been edited)

These came up while preparing the ad landing pages. Each needs her answer before anything changes.

a. **EMDR page, "How we'll work together":** it says "protocol sessions are scheduled as extended
   sessions so we have room to finish." Is that still true for her? If not, we take the sentence out;
   if it is, it stays as written.
b. **EMDR page, "What EMDR can help with":** the list names addictions, pain disorders, body dysmorphic
   disorders and personality disorders alongside trauma. The ads are about trauma, so a shorter list
   (PTSD, panic, phobias, disturbing memories, complicated grief, the effects of sexual or physical
   abuse) would match what ad visitors came for. Keep the full list, shorten it, or her own wording?
c. **Every booking button site-wide:** should the rest of the site's "New Clients" / "Request an
   appointment" buttons also open straight on her 10-minute consultation (proposal below)?
d. **The booking window says "No Charge":** the consultation's name in her SimplePractice account is
   "Initial Phone Consultation - No Charge (10 minutes)", and every ad visitor now sees it on the first
   booking step. The website itself avoids "free" / "no charge" because of Florida 456.062. Does she want
   to rename the service in SimplePractice (for example "Initial Phone Consultation (10 minutes)")? That
   is a setting in her account, not a website change.

## Proposal (not done): the direct booking link everywhere

On every other page, "New Clients" and "Request an appointment" still open the booking window on
"choose a clinician", and the menu's "New Clients · Book", the footer's "Request Appointment" and the
"client portal" links in body text still go to her old SimplePractice homepage (a different look, "Live a
life you love..."), where a visitor has to click "Request appointment" again. If Crissy says yes to
question (c), the same change as item 1 above applies site-wide:

- Popup buttons: drop `data-spwidget-scope-global` and add `data-spwidget-channel="client_portal"
  data-spwidget-clinician-id="720922" data-spwidget-cpt-code-id="29901770"` (Cristina, then her
  10-minute consultation). Tested 12/02: the popup opens on "Select location" with both already chosen.
- Plain links: `https://flourish-counseling.clientsecure.me/request/service?clinicianId=720922&cptCodeId=29901770&preselected=true`
  (opens the same step in the client portal).
- Keep "Existing Clients" / sign-in links as they are. On the Team page, Luzelena's button should keep
  pointing at her own booking, and the IDs would need updating if Crissy ever renames or replaces the
  consultation service in SimplePractice (the official per-clinician links are under Settings >
  Scheduling and inquiries > Request and contact links in her account).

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
- **Thu 12/03, proposed (Kevin to decide after preview):** one quiet line under the bottom booking buttons on both ad landing pages, "Already know you'd like to start? Request your first 50-minute session.", opening the booking widget with Cristina and her 50-minute intake (cpt 35167798) pre-selected. The main buttons stay on the 10-minute consultation. Files: `services/emdr.html`, `services/trauma-therapy-for-women.html`.
- **Thu 12/03 (Kevin's rule):** general booking links on both ad landing pages (header "New Clients", menu "New Clients · Book", footer "Request Appointment") now open the booking widget with Cristina pre-selected and the service left open, so a new client can choose the 10-minute consultation or the 50-minute intake. Buttons labeled for the consultation still open the consultation. Files: `services/emdr.html`, `services/trauma-therapy-for-women.html`.
- **Thu 12/03 (Kevin, ahead of the intern's graduation before 12/11):** every general booking link site-wide ("New Clients", "New Clients · Book", "Request Appointment", "Request an appointment") opens booking with Cristina pre-selected and the service open (10-minute consultation or 50-minute intake). Links worded for the consultation open the consultation. Unchanged: the footer line for new and existing clients, Existing Clients sign-in links, and the team page's two "Schedule with" buttons. Luzelena's bio stays until Crissy removes it.
