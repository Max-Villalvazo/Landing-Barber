# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**Primary: returning clients.** People in the Villa de Álvarez / Colima area who already know the barber and want to book their next appointment quickly. Confirmed by the owner on 2026-12-24.

**Secondary: new local clients** who find the shop and check prices, work, reviews, hours and location before booking. This is inferred from the existing site content, not confirmed as a priority.

The site is offered in Spanish (default) and English. No specific English-speaking audience has been confirmed.

## Product Purpose

A one-page site for Urban Barber, a single-barber shop in Villa de Álvarez, Colima, Mexico. It lets a client choose a service, day and time, then opens WhatsApp with the request already written.

Success means a returning client can send a complete appointment request in a few taps, without an account and without explaining everything in chat.

## Positioning

Confirmed by the owner:

- **By appointment only, no waiting.** Each client has a reserved time.
- **The same barber every time.** The owner is the only barber and does every cut.
- **Personalized service, not generic haircuts.** The cut is adapted to each person.

## Operating Context

- **Booking:** the client picks service, day and time on the page and sends the prefilled WhatsApp message. The appointment is confirmed only when the shop replies.
- **Phone / WhatsApp:** 312 434 6300
- **Address:** Luis Arvizu Negrete #420, Col. Linda Vista, Villa de Álvarez
- **Hours:** Monday to Friday, 3:00 to 9:00 p.m., last appointment 7:00 p.m. Saturday, 8:00 a.m. to 4:00 p.m., last appointment 2:00 p.m. (assumed, not confirmed). Closed Sundays and official Mexican public holidays (`scripts/holidays.js`).
- **Policies:** appointment only; book at least 1 hour ahead; 15-minute late tolerance; cancel at least 1 hour ahead; pay by cash or bank transfer. The late, cancellation and payment policies are not yet shown on the site.
- **Instagram:** `urbanb_estudio`

## Capabilities and Constraints

**Services and prices (MXN)**

| Service | Price | Duration |
|---|---|---|
| Haircut | $200 | 45 min |
| Facial cleansing | $120 | undecided |
| Beard | $120 | undecided |
| Kids | $150 | undecided |
| Haircut + facial | $280 | about 1 h to 1 h 20 min |
| Haircut + beard | $300 | about 1 h to 1 h 20 min |
| Haircut + beard + facial | $350 | about 1 h to 1 h 20 min |

**Constraints**

- Static HTML, CSS and JavaScript with no build step or backend.
- The booking panel cannot see real availability. It must present a *request*, never a confirmed appointment.
- Booking stays on WhatsApp. Moving to a booking platform was considered and declined.
- Every visible string needs Spanish and English versions in `scripts/i18n.js`.
- `data-service` values in `index.html` must stay in sync with the service keys in `scripts/i18n.js`; `scripts/booking.js` uses both to build the message.
- Light and dark themes are both supported.

**Undecided or pending**

- Durations for beard, facial and kids.
- The barber's display name and photo.
- Photos of the shop interior.
- Facebook link, removed for now.
- The shop's Fresha listing still needs its phone and hours corrected by the owner, outside this repository.

## Brand Commitments

- **Name:** Urban Barber. The logo image is described on the site as "UB Estudio"; the relationship between the two names is not documented.
- **Logo files:** `images/logo.svg`, `images/ub_withe.png`, `images/ub_black.png`
- **Voice, from the existing site copy:** direct, professional and natural, without exaggeration.
- **"Since 2022"** appears on the site; the implementation plan still lists the year for confirmation.

## Evidence on Hand

- **Haircut photos:** 7 files in `images/haircuts/`. The owner confirmed on 2026-12-24 that all 7 may be published. They show fades, beard work and shaved hair designs. Three appear to show the same client. The site uses compressed copies in `images/catalogo/`.
- **Google rating:** 5.0 from 6 reviews, as shown on the site. Recheck before restating it.
- **Testimonials on the site:** Saúl Ruiz, Braulio Urzua and Angel Corona.
- **Research and plans:** `docs/propuesta-rediseno.md`, `docs/mejoras.md`, `docs/plan-implementacion.md`

**Do not use or invent**

- `images/barbershop.png` and `images/barbershop2.png` are not photos of this shop; the second shows another shop's sign.
- There are no shop interior photos, barber portrait, client counts, awards or years-of-experience claims on hand.

## Product Principles

1. **Rebooking comes first.** A returning client should reach and finish the booking request without passing through introductory content.
2. **Promise only what the shop controls.** A request is not a confirmation, and availability is never implied.
3. **One barber, one client, one reserved time.** Present the shop as personal, not as a team or a chain.
4. **Show real work and real facts.** Use the shop's own photos, prices, reviews and policies, or leave the space out.
5. **No extra steps.** No accounts, forms or intermediaries between the client and WhatsApp.

## Accessibility & Inclusion

- The project's own QA plan targets 4.5:1 text contrast, including text inside cards, in both themes.
- Reduced-motion and reduced-transparency preferences must keep working.
- The site must work in Spanish and English, on mobile and desktop.
