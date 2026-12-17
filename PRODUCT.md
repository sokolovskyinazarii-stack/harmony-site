# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: parents (and legal representatives) of children with special educational needs in Boryslav and Lviv oblast — looking for a school, rehabilitation, psychological-pedagogical support and a clear way to enrol.
Secondary: parents and specialists/partners who want to understand the centre's directions, rehabilitation and support services; the wider community.

## Product Purpose

A static informational website for КЗ ЛОР «Багатопрофільний навчально-реабілітаційний центр «ГАРМОНІЯ»» (Boryslav) that explains in plain words what the centre offers, to whom, and how to reach it. Main action for parents: call or write to learn about admission and services. Success: a visitor understands within the first screen that help exists here and knows how to contact the centre.

## Positioning

A multidisciplinary educational-rehabilitation centre in Boryslav: early help, preschool, special school (I–III levels), rehabilitation department, boarding and extended-day groups in one place — a municipal institution of Lviv Oblast Council.

## Operating Context

Static Next.js export (no CRUD, no admin, no database, no forms with storage). Content is edited in typed data files. Real facts come from the centre's official site nrcharmony.xyz, statute and ISUO registry.

## Capabilities and Constraints

- Multi-page static site: home (about + a day at the centre), directions & services (with a separate page for each of the four directions), admission (statement, four steps, documents), video & photo; contacts live in a shared footer on every page.
- No CRUD, no backend, no database; catalog is pre-filled static data.
- No invented prices, reviews, ratings or statistics. Statistical figures (75 учнів, 16 класів, 57 працівників, 6 підрозділів) are superfluous and are left out (user decision).
- Ukrainian language only.
- Motion per skills: hero entrance once, one–two dealt moments, restrained hover/press; no scroll-reveals on cards, no counters, no auto-playing background video; video plays on click; prefers-reduced-motion respected.
- Real photos and video of children from the centre's public site/channel are allowed.

## Brand Commitments

- Official name: КЗ ЛОР «Багатопрофільний навчально-реабілітаційний центр «ГАРМОНІЯ»»; short: НРЦ «ГАРМОНІЯ».
- Client logo (yellow arch with blue circles, book and bell) — kept as is.
- Real contacts: вул. Івана Миколайчука, 6, Борислав; +38 (03248) 4-96-59; +38 (03248) 4-96-99; bssi@ukr.net; Facebook group; YouTube channel «Моя ГАРМОНІЯ».
- Wanted feeling in the first five seconds: "Нам тут допоможуть" — calm, humanity, clarity.

## Evidence on Hand

- Research: `Соколовський/дослідження/02_сайт_ГАРМОНІЯ_опис.md`, `pages.json`, `media_manifest.json`.
- Media: 144 page photos + 97 gallery photos + 9 sliders + logo + 12 PDFs + 3 videos (invite, clubs, school), copied/optimized in `harmony-site/public`.
- Statute-stated divisions: центр ранньої допомоги, дошкільне відділення, спеціальна школа, реабілітаційне відділення, пансіон, групи подовженого дня.
- 8 physiotherapy procedures (UHF, electrophoresis, sauna, pressotherapy, vortex bath, tube-quartz, inhalations, electromyostimulation); 4 clubs; 4 projects; 8 excursions; 2 specialists; admission documents list.

## Product Principles

1. Calm clarity first: a parent understands what this place is and how to get help without reading a manual.
2. Show the real centre: real photos, real people, real words — nothing staged or invented.
3. One clear action: call or write.
4. Dignity, not pity: children are shown as learners, makers and performers.

## Accessibility & Inclusion

Keyboard access, focus rings, contrast ≥ 4.5:1, alt text on photos, semantic headings, reduced motion fallback, responsive 1440 → 320.
