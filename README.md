# Grant Swap by Semaform

> **Formerly Grant Swipe — now Grant Swap.** Same mission: helping changemakers
> find grants they are eligible for, and apply with confidence.

Grant Swap, by Semaform Foundation, is a web platform that helps changemakers —
nonprofits, social enterprises, community organisations and climate innovators —
find grants they are genuinely eligible for, build applications with AI and
volunteer support, and track each application. Funders can explore and review
grants. Administrators can moderate and review.

This repository is the front-end website for Grant Swap / Semaform Foundation.
It is a Next.js site. At the time this README was written, it is **front-end
only**: there is no database, no real sign-in, no backend API and no payment
system in this repository. Login, get-started and application flows shown here
are interface / demonstration flows. Nothing a visitor enters here is saved
or submitted to a funder.

## How Grant Swap works — as shown in this site

The “How it works” page sets out the intended journey:

1. **Onboard & verify** — complete a profile and upload registration,
   tax-exempt, proof-of-address, board and financial documents. The site
   describes simulated plain-language document checks and admin review
   awarding a Verified badge. This is a described / simulated step in the
   current site, not a live verification service.
2. **Geo-tag locations** — pin headquarters and programme sites by region.
3. **Match** — see grants matched by eligibility, region and focus area.
4. **Volunteer support** — volunteers can help with applications.
5. **Apply** — build and track an application.
6. **Milestones & Handshake Summit** — track progress and connect with the
   Handshake Summit & Awards, Semaform Foundation’s convening for
   changemakers, funders and partners.

The home page summarises the same idea in three steps: tell Grant Swap about
your mission, find grants that match your eligibility and region, and move
forward with AI and volunteer help on your application.

## Launch and Handshake Summit — what the videos show

The platform was launched under its former name, Grant Swipe, at the
Handshake Summit & Awards at the Ghana Pavilion (A270, Blue Zone) during
COP31 in Antalya, Türkiye, on 13 November 2026. The summit was presented
by Semaform Foundation and ConcordeApp, under the theme “Climate Finance,
AI Investment and Trade: Unlocking Climate Resilience Through Innovation,
Inclusive Finance and Clean Energy.”

The launch, as described in the summit recap video, was endorsed by
BudgIT Foundation, with Enebi Opaluwa leading the announcement. The same
video describes the platform as matching grassroots nonprofits with grants
and corporate pro bono experts, and records the keynote by Ayo Sotinrin
(Bank of Agriculture, Nigeria), the “Happy and Hungry” panel moderated by
Chaste Inegbedion, and the awards for 20 African climate leaders, with
momentum building toward the World Economic Forum in Davos in 2027.

Two YouTube links supplied by Francis on 2 December 2026 were checked
by reading their public titles and descriptions only; the full video
picture and audio were not watched, and no transcript was read:

- “COP31 Handshake Summit Recap: AI Grant Swipe Launch & 20 African
  Climate Leaders!” — https://youtu.be/zsuAFXFHdiE
- “SEMAFORM LAUNCHES AI GRANT PLATFORM, HONORS 20 AFRICAN CLIMATE
  LEADERS AT COP31” — https://youtu.be/MwUDysNgAKA (the public page
  returned almost no description beyond the title, so no further detail
  from this video is claimed in this README).

Use these videos as previous-event evidence for the Handshake Summit
page, with the launch name kept only as history: launched as Grant
Swipe, now Grant Swap. Do not claim a Davos partnership, user count,
launch date for public access, or how the matching system works from
these videos — none of those is established by the titles/descriptions
read. Press coverage of the same launch also noted that no signup
count, public-availability date, or matching-system detail had been
announced; keep the README and site consistent with that until Chaste
supplies them.

## What is in this repository

```
.
├── app/                        Next.js App Router pages
│   ├── page.tsx                Home page
│   ├── about/                  About
│   ├── explore/                Explore grants
│   ├── for-funders/            For funders
│   ├── for-volunteers/         For volunteers
│   ├── get-started/            Get started (front-end only)
│   ├── handshake-summit/       Handshake Summit & Awards
│   ├── how-it-works/           How it works
│   ├── login/                  Login (front-end only)
│   ├── our-team/               Team page
│   ├── layout.tsx              Site title: “Grant Swap by Semaform”
│   └── globals.css
├── components/                 Page components, Navbar, Footer, Logo
│   ├── ExploreGrantsClient.tsx Grant search, filtering and saved grants
│   ├── HowItWorksClient.tsx    The steps above
│   ├── HandshakeHubClient.tsx  Handshake Summit page
│   ├── GetStartedClient.tsx    Get-started flow (front-end only)
│   ├── LoginClient.tsx         Login flow (front-end only)
│   ├── OurTeamClient.tsx       Team listing — see “Open questions” below
│   ├── ForFundersClient.tsx
│   ├── ForVolunteersClient.tsx
│   ├── AboutClient.tsx
│   └── Navbar.tsx / Footer.tsx / Logo.tsx
├── data/
│   └── grantswipe-demo-grants.json
│                               Demo grant listings used by /explore.
│                               NOTE: the filename still uses the old
│                               name “grantswipe”. Rename it in a
│                               separate, careful change if Chaste
│                               approves — the import in
│                               ExploreGrantsClient.tsx must change too.
├── public/
│   ├── images/                 Logo, hero and team images
│   └── fonts/
├── package.json                Next.js 16, React 19, Tailwind CSS 4, pnpm
├── next.config.ts
├── tsconfig.json
└── eslint.config.mjs
```

## Demo data — read this before treating any listing as real

`/explore` reads `data/grantswipe-demo-grants.json`. Each listing has a
title, funder, summary, currency and amount range, regions / geography,
sectors, a source URL, a deadline and eligibility notes, and a `demo` flag
where applicable.

**Do not present these listings as verified, live grants without checking
each source URL, deadline and funder first.** The file is sample / demo data
for showing how search and filtering work. Amounts, deadlines and eligibility
notes in the file were not independently verified for this README.

## Getting started — run it locally

This project uses pnpm (see `packageManager` in `package.json`).

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000 in a browser. Edit `app/page.tsx` to change the
home page; the page updates as you edit it.

Other scripts in `package.json`:

```bash
pnpm build
pnpm start
pnpm lint
```

## The name: Grant Swap

**Grant Swap is the sole, official name going forward. Grant Swipe is the
legacy name**, per the Grant Swap Rebrand and Trademark Plan dated
28 November 2026. Use Grant Swipe in new public material only in the
announcement that the name has changed, and in legal or historical records.

The rebrand window in that plan was 28 November – 7 December 2026, with a
trademark filing deadline of 5 December 2026 for the CEO / Legal Team.
Filing status was not confirmed in the material reviewed for this README.
Do not add funding figures, user counts or country counts to the rebrand
banner — Chaste confirmed by email on 4 December 2026 that the Grant Swap
raise is $300,000 and the country count stays off the site until it can be
sourced (see below).

## Open questions — do not publish past these without an answer from Chaste

1. **Funding and scale figures — settled by Chaste on 4 December 2026.**
   Chaste confirmed by email that the Grant Swap raise is $300,000 and that
   the $200,000 / 20 countries figure in the pitch script and the $100,000 /
   10 countries figure in the 8-page product requirements document are
   superseded. The country count stays off the site until it can be sourced.
   No funding figure is used on the demo pages in this repository.
2. **Team / CTO — settled by Chaste on 4 December 2026.** Chaste confirmed
   by email that Francis (Ekah Francis Ayomide) is Managing Partner & CTO
   and that Kefas Longshak is a former CTO whose name comes out of the deck
   and the repository wherever it still appears. The team page in this
   repository has been updated to match.
3. **Contact details — settled by Chaste on 4 December 2026.** Chaste
   confirmed by email that semaformfoundation.org is correct and that
   semaform.org / hello@semaform.org in the old deck is stale and comes out.
   No semaform.org address appears in the code in this repository.
4. **Statistics in the pitch script and deck** (for example, unclaimed-grant
   totals and founder drop-off rates, and market-size figures) were stated
   in those files with no source supplied in the material reviewed. Do not
   use them as facts on the site or in a pitch video until a source is
   supplied.
5. **Proof, photos and ConcordeApp.** No verified count of organisations
   helped, no outcome examples, no real event gallery / previous-event links,
   and no single agreed ConcordeApp story were in the material reviewed.
   Use real photographs, not AI-generated imagery wording, for credibility
   with funders.

## What is not in this repository yet

- No backend, database, authentication or email sending.
- No real grant submission, funder review workflow, or admin dashboard
  backed by data. The funder / volunteer / admin journeys in the product
  requirements document are not yet built here.
- No direct grant payments, in-app messaging, automated legal review,
  offline mode or blockchain verification — all out of scope for the MVP
  in the product requirements document.
- No licence file was found in the repository at the time of writing.
  Confirm the intended licence before reusing code outside Semaform.

## Deployment

No deployment configuration was documented in this repository at the time
of writing. Confirm the hosting / deployment setup (including which
domain each deployment serves — grantswap.org and semaformfoundation.org
are separate live sites) before deploying from this repository. Do not
assume a deployment here updates either live site.

---

*Prepared 2 December 2026 from the repository files and the six Drive
documents reviewed that day. Figures quoted from the pitch script and
pitch deck are claims in those files and were not independently verified.*
