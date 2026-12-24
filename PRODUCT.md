# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Curious visitors and creative peers. They come to explore at their own pace and can start with a photograph, a note, or a software experiment.

## Product Purpose

The Personal Archive is where shreeyansh keeps photographs from the road, short writing, and software made out of curiosity. A worthwhile visit can be as simple as finding one thing worth a closer look.

## Positioning

An authored personal archive, not a hiring-first portfolio. Photographs, writing, and technical experiments belong in the same collection. A Project Story can show what was built, while a related Note can tell a different part of the story: what it was like to make it.

## Operating Context

Visitors can enter from the home page or land directly on a Note or Project Story. The site serves prerendered pages through Firebase Hosting without requiring a server runtime. Content is maintained in the repository: typed entries for photographs and projects, Markdown for Notes.

## Capabilities and Constraints

- **Archive:** Photographs are organized into Archive Themes by scene, not by itinerary. Each can be opened in a lightbox. Public bylines use country, season, and year; keep precise locations and capture dates private by default.
- **Work:** Project Stories explain the experiment, identify the role and tools, and link to source code. Use selected project visuals where available; link related Notes where they exist.
- **Notes:** Short, dated Markdown entries that can stand alone or link back to a Project Story.
- **About:** A short introduction with links to GitHub and LinkedIn.

## Brand Commitments

Use `shreeyansh` in lowercase as the public wordmark and home page title. Keep the name mostly to the site identity. Use an editorial voice that leaves something to discover: an introduction should offer a way into the work, not list what the visitor can already see. Keep labels and navigational copy clear.

## Evidence on Hand

- The Archive’s travel photographs and public bylines are in `public/images/archive/` and `src/content/archive.ts`.
- Project details, source links, and available visuals are recorded in `src/content/work.ts` for Loggo, A room full of lights, and Meme generator.
- Published Notes and their project relationships are in `src/content/notes/` and `src/content/notes.ts`.

## Product Principles

- Let people follow their curiosity. The archive does not need a prescribed reading order.
- Publish from the work itself. Use real photographs, working source links, and firsthand notes; leave gaps instead of inventing evidence.
- Give context without overexplaining. Introductions should add something the images or titles don’t already say.
- Treat privacy as part of editing. Share enough to situate a photograph without reconstructing the trip.

## Accessibility & Inclusion

Keep photograph descriptions distinct from expressive titles. Preserve keyboard access to the lightbox, readable contrast, and support for reduced motion.
