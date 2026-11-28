# Amanah brand guide

Amanah keeps a mosque's money in the open. The treasurer records what comes in and goes out, a second committee member signs off on larger spending, and the jama'a can see every naira on a public page without logging in.

The look comes from Hausa mosque architecture: the laterite walls of Zaria and Kano, limewash, and carved geometric relief (zanko are the horn-shaped points on the roofline). It should feel calm, honest and local. It shouldn't look like a generic dashboard or a borrowed Middle-Eastern template.

## Principles

1. **Open by default.** The public ledger is the front door. Anything a member of the jama'a may see is shown without a login.
2. **Two signatures for money out.** Any expense above the limit shows who recorded it, who approved it and when. Nobody approves their own spending.
3. **Figures are the hero.** Amounts are large, in tabular figures, and always in naira (₦1,800,000, never 1.8M in tables).
4. **Pattern, never clip-art.** Geometry is used as quiet structure (the star mark, relief borders, section dividers), never as mosque or crescent illustrations.
5. **Respectful copy.** Plain English, with Hausa as a full second language. Arabic only where it belongs (Bismillah, du'a, Qur'an references), set in Amiri.

## Colour

Every colour is a token in `src/index.css`. Components use token names only, never raw hex values, so light and dark stay in step.

### Light

| Token       | Hex       | Use                                              |
| ----------- | --------- | ------------------------------------------------ |
| `page`      | `#F6F5F1` | Limewash. App background                         |
| `card`      | `#FFFFFF` | Cards, tables, sheets                            |
| `sunk`      | `#EEEAE3` | Inputs, progress tracks, table stripes           |
| `line`      | `#E1DBD1` | Borders and dividers                             |
| `ink`       | `#1D1A17` | Kohl. Main text, primary buttons, top bar        |
| `muted`     | `#5E5750` | Supporting text                                  |
| `laterite`  | `#A3472A` | The one brand accent: logo, progress, links, focus |
| `clay`      | `#D9B48A` | Laterite's soft partner, used on `ink` surfaces  |
| `approved`  | `#2F6B4F` | Approved, money in                               |
| `rejected`  | `#B4232C` | Rejected, errors                                 |
| `pending`   | `#8A5A00` | Waiting for a second signature                   |

### Dark

| Token       | Hex       |
| ----------- | --------- |
| `page`      | `#14110F` |
| `card`      | `#1D1916` |
| `sunk`      | `#26211D` |
| `line`      | `#352E28` |
| `ink`       | `#F3EFE8` |
| `muted`     | `#B3AAA0` |
| `laterite`  | `#E07A55` |
| `clay`      | `#D9B48A` |
| `approved`  | `#6CBF92` |
| `rejected`  | `#F08A82` |
| `pending`   | `#E2B04A` |

### Contrast (WCAG 2.1)

| Pair                         | Light | Dark  | Level |
| ---------------------------- | ----- | ----- | ----- |
| ink on page                  | 15.88 | 16.41 | AAA   |
| muted on page                | 6.51  | 8.21  | AA    |
| laterite on page             | 5.51  | 6.34  | AA    |
| approved on page             | 5.77  | 8.51  | AA    |
| rejected on page             | 5.98  | 7.76  | AA    |
| pending on page              | 5.43  | 9.44  | AA    |
| white on laterite (button)   | 6.01  |       | AA    |
| kohl on laterite (button)    |       | 5.84  | AA    |
| clay on kohl                 | 8.95  |       | AAA   |

### Rules

- Laterite is the only accent. One laterite element per view should be the obvious focus (the main progress bar or the main action).
- Status colours (`approved`, `rejected`, `pending`) are only for status, never decoration.
- Money in is `approved` with a `+`, money out is `ink` with a `−`. Never show expenses in red; spending isn't an error.

## Type

One family for the whole interface, plus a mono for figures and a naskh for Arabic.

| Role          | Font                  | Notes                                         |
| ------------- | --------------------- | --------------------------------------------- |
| Everything    | **Familjen Grotesk**  | 400 text, 500 labels, 600 buttons, 700 headings |
| Figures       | **Spline Sans Mono**  | 500. Amounts, reference numbers, dates in tables |
| Arabic        | **Amiri**             | 400/700. Right to left, only for Arabic text  |

### Scale

| Name      | Size / line height | Weight | Use                              |
| --------- | ------------------ | ------ | -------------------------------- |
| `display` | 56 / 1.0 (36 on phones) | 700 | Public page hero figure or title |
| `h1`      | 36 / 1.1 (28 on phones) | 700 | Page titles                      |
| `h2`      | 24 / 1.2           | 700    | Section titles                   |
| `h3`      | 18 / 1.3           | 600    | Card titles                      |
| `body`    | 16 / 1.55          | 400    | Paragraphs                       |
| `small`   | 14 / 1.5           | 400    | Table cells, helper text         |
| `label`   | 12 / 1, 0.12em tracking, uppercase | 600 | Eyebrows, column heads |

- Headings use `letter-spacing: -0.02em`.
- Minimum text size is 12px, everywhere.
- Figures always use `font-variant-numeric: tabular-nums` so columns line up.

## Shape and space

- **Spacing:** 4px base. Common steps 8, 12, 16, 24, 32, 48, 64.
- **Radii:** 6px inputs and buttons, 10px cards, 14px large panels. No pill buttons. Status chips are 4px.
- **Borders over shadows.** 1px `line` borders. One soft shadow only, for menus and dialogs.
- **Layout width:** 1200px max, 20px side gutter on phones, 32px on tablets and up.

## Components

- **Buttons:** primary is `ink` with `page` text; the decisive approve action is `laterite` with white text; secondary is a 1px `line` border. Height 44px, 16px side padding, 600 weight.
- **Status chips:** label style, 4px radius, tinted background (status colour at 12%) with the status colour as text, plus a symbol (✓, ✕, ◷) so colour is never the only signal.
- **Progress:** 10px track in `sunk`, fill in `laterite`, with raised and target amounts in mono beside it.
- **Ledger rows:** date, reference (`AMN/2026/0142`), description, recorded by, approved by, amount. Expandable for the receipt photo.
- **Signature pair:** every approved expense shows "Recorded by" and "Approved by" with names, roles and times, side by side.

## Signature elements

- **The star mark:** two overlapping laterite squares (the eight-point star) with a limewash square at the centre: a sealed box, money kept in trust.
- **Relief border:** a thin row of repeating triangles, taken from Hausa wall relief, used under the public page hero and between ledger months. Never louder than a 1px line.
- **Reference numbers:** `AMN/<year>/<number>` on every entry.
- **Photography:** real photos of Nigerian mosques and communities (Zaria, Kano, Abuja), warm daylight. No stock "praying hands" or desert photos.

## Voice

- Short and plain: "Recorded", "Approved by Malam Sani", "Waiting for a second signature".
- Name people and roles: Treasurer, Committee member, Imam, Secretary.
- Islamic phrases only where natural (Jumu'ah, sadaqah, zakat, waqf), never as decoration.

## Motion

Cards and sheets rise 6px and fade (0.2s). Progress bars fill once on view (0.8s). Approve shows a short check mark draw (0.4s). Everything respects `prefers-reduced-motion`.
