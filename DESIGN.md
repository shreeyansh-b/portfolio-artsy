---
name: Personal Archive
description: A quiet editorial system built around photographs, notes, and software experiments.
colors:
  cream: "#f2f0e8"
  ink: "#211e18"
  plum: "#332c25"
  magenta: "#a23626"
  rule: "#b8b3a5"
  photo-paper: "#e7e3d8"
  media-placeholder: "#d1cdbf"
typography:
  display:
    fontFamily: 'Didot, "Bodoni 72", "Times New Roman", serif'
    fontSize: "clamp(3.25rem, 7.7vw, 8.5rem)"
    lineHeight: 0.88
    letterSpacing: "-0.045em"
  section:
    fontFamily: 'Didot, "Bodoni 72", "Times New Roman", serif'
    fontSize: "clamp(2.5rem, 5vw, 5rem)"
    lineHeight: 1
    letterSpacing: "-0.04em"
  reading:
    fontFamily: '"Helvetica Neue", Arial, sans-serif'
    fontSize: "1.125rem"
    lineHeight: 1.8
  eyebrow:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, Liberation Mono, Courier New, monospace"
    fontSize: "10px"
    fontWeight: 500
    letterSpacing: "0.2em"
  photo-caption:
    fontFamily: 'Didot, "Bodoni 72", "Times New Roman", serif'
    fontSize: "1.15rem"
    lineHeight: 1.1
rounded:
  square: "0px"
spacing:
  page-inline: "1.25rem"
  page-inline-md: "2rem"
  editorial-gap: "1.5rem"
  media-gap: "2rem"
components:
  action-link:
    textColor: "{colors.ink}"
    rounded: "{rounded.square}"
    padding: "0.5rem 0.875rem"
  action-link-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.cream}"
  mobile-nav:
    backgroundColor: "{colors.plum}"
    textColor: "{colors.cream}"
    padding: "2rem 1.5rem"
  note-tag:
    textColor: "{colors.ink}"
    rounded: "{rounded.square}"
    padding: "0.25rem 0.5rem"
  photo-mount:
    rounded: "{rounded.square}"
  indexed-row:
    padding: "2rem 1.25rem"
---

# Design System: Personal Archive

## Overview

**Creative North Star: "The Independent Gallery"**

The site feels like a small independent exhibition laid out on uncoated paper. The photographs and project imagery command the room; the type gives each piece a title, a label, and enough space to be looked at on its own.

The visual rhythm comes from switching between asymmetric spreads, quiet catalogue rows, and narrow reading columns. Grain and edge shadows make the photo mounts feel tangible. Navigation keeps to the edges, while a few precise interactions reward a closer look.

**Key Characteristics:**

- Warm paper, near-black ink, and sparing brick-red accents.
- Large, tightly set serif titles; compact labels and comfortable prose.
- Square picture edges, fine rules, and asymmetry with a clear reading order.
- Tactile depth around photographs; flat surfaces everywhere else except where contrast marks a change of pace.

## Colors

A warm, low-chroma frame for photographs and project imagery. The site uses light surfaces by default, with dark exceptions for deliberate changes of pace.

### Primary

- **Gallery Ink** (`ink`): Body text, controls, and the solid layer of the action-link wipe. Lower-opacity versions serve secondary text and light borders.
- **Warm Charcoal** (`plum`): Display titles and the dark backgrounds of the mobile menu and Featured Note.

### Secondary

- **Brick Red** (`magenta`): A small editorial mark for indexes, rules on interactive text, the Archive quote mark, selection, and custom focus outlines. The source token name is historical; the color reads red.
- The indexed-row outline still uses a separate translucent pink stroke (`rgb(193 58 131 / .45)`). Treat it as a local effect, not a second general-purpose accent.

### Neutral

- **Gallery Paper** (`cream`): Main page ground and light text on dark surfaces.
- **Print Stock** (`photo-paper`): Textured home photo spread only. The Archive introduction remains on plain Gallery Paper.
- **Pencil Rule** (`rule`): Thin section dividers and project figure captions.
- **Matte Placeholder** (`media-placeholder`): Behind media while it loads.

**The Accent as Annotation Rule.** Use red to mark a label, state, or detail. Let the photographs and project media supply the large areas of color.

## Typography

**Display:** Didot, Bodoni 72, then Times New Roman and the browser serif. This is a system-font stack, not a bundled Didot; expect the letterforms and line breaks to vary by device. **Body:** Helvetica Neue, then Arial and the browser sans. **Labels:** The system monospace stack for eyebrows and indexes; sans serif for navigation, action text, and metadata.

- **Display:** The home title uses the fluid `display` role, with italics reserved for its second line. Archive, Notes, Work, and About use italic heads at `clamp(3.75rem, 6vw, 6rem)`, typically with `.82` leading and `-.05em` tracking. Project Story titles use the home display family at `clamp(3.25rem, 7vw, 7.75rem)` with a `15ch` measure.
- **Sections and titles:** Ruled editorial section heads use `section`. Indexed titles are italic with compact `.9` leading, moving from `2.25rem` to `3rem` at the desktop breakpoint. Photo titles use the italic `photo-caption` role; the plain byline below is `.6875rem` with `.08em` tracking.
- **Reading:** Note prose uses the looser `reading` role, with `1.5rem` between blocks. Page introductions and Project Story summaries remain sans serif with relaxed leading.
- **Labels:** The `eyebrow` role is uppercase. Ruled project captions use uppercase, semibold sans serif at `.6875rem` with `.09em` tracking. The lowercase italic wordmark and footer line stay in the display family.

## Layout

- The shared page frame caps at `80rem`; inline padding increases from `1.25rem` to `2rem` at `768px`. The header and footer keep the same inset rhythm.
- Below `768px`, editorial spreads and catalogue sections stack. The Archive retains two photo columns, and its desktop composition uses a 12-column grid with asymmetric spans and a tall portrait mount.
- At desktop width, the home hero uses a `4:6` copy-to-photo split, the home photo spread uses `7:4`, and the illustrated Project Story uses a `1:2` text-to-media split. Project Stories without a hero use a `45rem` text-only layout instead of an empty frame.
- Notes use a centered `48rem` reading column. The list rows in Notes and Work use a shared ruled frame and desktop grid; allow long titles to wrap in their own column.
- Keep section gaps generous and local label gaps tight. Archive Themes separate by `4.5rem` on mobile and `7rem` on desktop; photo titles sit `.8rem` below the mount.

## Elevation & Depth

Most surfaces are flat. Use a rule or tonal boundary for separation. Grain appears as a faint site-wide overlay, with a stronger monochrome paper layer on the home photo spread. Photographs have a radial vignette; the lightbox uses a radial mask over a dark backdrop.

**Shadow Vocabulary.** Photo mounts rest on a hard offset (`4px 4px 0 rgb(33 30 24 / .16)`). Hover and keyboard focus lift the photo up-left by `2px` and increase the offset to `7px 7px 0 rgb(33 30 24 / .18)`. This treatment belongs to photo mounts, not to generic UI surfaces.

## Shapes

Use square corners for outline links, photo mounts, controls, and tags. Clip media within the picture edge, not with a decorative rounded mask. Hairline rules separate sections and index entries; they do not need to form a box around each entry.

## Components

- **Outline action link:** A compact uppercase label with a visible one-pixel ink border and `44px` minimum height. Hover and keyboard focus reveal an ink layer with its own cream label via a `.42s` directional wipe; the duplicate label is hidden from assistive technology. Keep the existing red focus outline.
- **Site navigation:** A lowercase italic wordmark with small uppercase desktop links. Below `768px`, the bordered menu control opens a dark panel with large italic route names, numbered labels, and fine row dividers.
- **Indexed row:** One link per entry. The small index stays visible; an oversized hollow echo fades and scales in behind the content on hover. The action label shifts slightly and gains a red underline. The echo is decorative and never replaces the readable number.
- **Photo mount:** A cropped square or rectangular image with a vignette, offset shadow, italic title, and small byline. Archive mounts are buttons that open the lightbox, with an accessible description and a visible focus outline. Home mounts reuse the look; only the cover is a link.
- **Archive lightbox:** The photograph takes the stage against a deep tinted backdrop, with the title and byline centered near the bottom. Controls have thin outlines. Small screens hide side arrows and reduce the toolbar control; swipe and keyboard navigation remain available.
- **Note tag:** A noninteractive square outline around uppercase metadata. Do not style it as a filter or imply it is clickable.

## Do's and Don'ts

### Do:

- Do frame images with fine rules, breathing room, or the existing photo mount instead of ornamental cards.
- Do keep long reading in sans serif and reserve tight display leading for headings.
- Do use motion to reveal or acknowledge interaction: the existing photo lift, outline wipe, and subtle page transition are the reference. Keep scroll-linked parallax feature-gated and respect reduced motion.
- Do keep photo titles, bylines, and accessible descriptions distinct.

### Don't:

- Don't add rounded cards, soft drop shadows, or filled accent panels as defaults.
- Don't duplicate the textured home spread behind the Archive introduction.
- Don't use hollow numerals, hover effects, or color alone to communicate information.
- Don't assume the same system serif renders on every device; check wrapping and spacing at desktop and mobile widths.
