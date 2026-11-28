# Legato design system

> Legato is a fictional company created for a design workshop.

Tokens, type, components and rules for building Legato product screens. Read `brand.md` first.

Written for people and for coding agents. An agent that follows this file produces a screen that reads as Legato from the first prompt.

## How to read this file

Every value carries its basis:

- **Measured:** read off the marketing page in `brand/index.html`.
- **Extended:** a new decision for product screens, made to fit what the page shows. The marketing page has no tables, forms or status colours, so those are extended.

## 1. Tokens

Copy this block into any screen.

```css
:root {
  /* Colour: core (measured) */
  --paper: #EFEDE6;
  --ink: #16181D;
  --off-white: #F4F2EC;
  --cream: #FBF9F2;
  --graphite: #3A3C41;
  --slate: #5A5C61;

  /* Colour: lines (measured) */
  --rule: rgba(22, 24, 29, 0.14);
  --card-border: #E4E1D6;
  --row-divider: #EEEBE1;
  --idle: #D9D5C8;

  /* Colour: people (measured) */
  --navy: #2E4A7A;
  --terracotta: #A9552F;
  --sand: #E9D2BE;

  /* Colour: states (extended) */
  --done: #2F6B4F;
  --done-tint: #DDEBE2;
  --waiting: #2E4A7A;
  --waiting-tint: #DCE5F2;
  --held: #7A4E0E;
  --held-tint: #F3E3C8;
  --problem: #8C4424;
  --problem-tint: #F2DDD2;
  --unavailable: #5A5C61;
  --unavailable-tint: #E6E3DA;

  /* Type */
  --serif: "Geist Serif", Georgia, serif;
  --sans: "Geist", system-ui, sans-serif;

  /* Space (extended, on a 4px base) */
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 24px;
  --space-6: 32px;
  --space-7: 48px;
  --space-8: 72px;
  --space-9: 96px;

  /* Radius (measured) */
  --radius-card: 16px;
  --radius-panel: 28px;
  --radius-bubble: 30px;
  --radius-pill: 999px;

  /* Shadow (measured). Only for a bubble floating on a sky. */
  --shadow-float: 0 18px 40px rgba(14, 20, 38, 0.22);

  /* Motion (measured) */
  --ease-rise: cubic-bezier(0.2, 0.7, 0.2, 1);
  --duration-rise: 550ms;
  --duration-item: 400ms;
  --duration-tick: 300ms;
}
```

### Skies (measured)

```css
.sky-dusk {
  background:
    radial-gradient(110% 55% at 80% 108%, rgba(240, 190, 130, 0.9) 0%, rgba(240, 190, 130, 0) 62%),
    radial-gradient(80% 45% at 8% 104%, rgba(196, 132, 110, 0.6) 0%, rgba(196, 132, 110, 0) 66%),
    linear-gradient(180deg, #1A2440 0%, #33415F 42%, #6B778B 70%, #B9AFA8 90%, #DDBF9C 100%);
}
.sky-dawn {
  background:
    radial-gradient(100% 50% at 20% 108%, rgba(244, 196, 160, 0.95) 0%, rgba(244, 196, 160, 0) 60%),
    radial-gradient(70% 40% at 92% 100%, rgba(226, 158, 140, 0.55) 0%, rgba(226, 158, 140, 0) 66%),
    linear-gradient(180deg, #5E7396 0%, #8FA0B8 40%, #C3C6CC 68%, #E8D2BC 100%);
}
.sky-night {
  background:
    radial-gradient(60% 30% at 50% 110%, rgba(232, 170, 110, 0.75) 0%, rgba(232, 170, 110, 0) 70%),
    radial-gradient(90% 60% at 100% 0%, rgba(70, 92, 140, 0.55) 0%, rgba(70, 92, 140, 0) 60%),
    linear-gradient(180deg, #0E1426 0%, #18223C 50%, #2C3A58 82%, #5B5E73 100%);
}
```

### Fonts

```css
@font-face {
  font-family: "Geist";
  src: url("../../brand/fonts/Geist-Variable.woff2") format("woff2");
  font-weight: 100 900;
}
@font-face {
  font-family: "Geist Serif";
  src: url("../../brand/fonts/GeistSerif-Regular.woff2") format("woff2");
  font-weight: 400;
}
```

Adjust the path to where the screen sits.

## 2. Type styles

| Style | Family | Size | Line height | Tracking | Weight | Basis |
|---|---|---|---|---|---|---|
| Display | Geist Serif | 52px to 104px, fluid | 0.94 | -0.035em | 400 | Measured |
| Headline | Geist Serif | 36px to 54px, fluid | 1.02 | -0.03em | 400 | Measured |
| Figure | Geist Serif | 44px | 1 | -0.03em | 400 | Measured |
| Screen title | Geist Serif | 28px | 1.1 | -0.02em | 400 | Extended |
| Spoken | Geist Serif | 19px, 17px on a phone | 1.28 | -0.01em | 400 | Measured |
| Lead | Geist | 19px | 1.5 | 0 | 400 | Measured |
| Body | Geist | 17px | 1.5 | 0 | 400 | Measured |
| Control | Geist | 14px | 1.3 | 0 | 500 | Measured |
| Data | Geist | 14px | 1.4 | 0 | 400 | Measured |
| Label | Geist | 13px | 1.4 | 0 | 400 | Measured |

Rules:

- Use **Spoken** for anything Oleg or a person says. Use **Body** for everything Legato states.
- Use tabular numbers for times, prices and counts: `font-variant-numeric: tabular-nums`.
- Write times in the 24-hour clock: 19:45. Write prices with the euro sign first: €150.
- Never set Geist Serif below 17px.

## 3. Colour in use

### Text on surfaces (contrast measured)

| Text | On | Ratio | Use |
|---|---|---|---|
| Ink | Paper | 15.2 | Headlines and primary text |
| Graphite | Paper | 9.4 | Body text |
| Slate | Paper | 5.7 | Labels |
| Ink | Cream | 16.9 | Text in cards and bubbles |
| Slate | Cream | 6.4 | Labels in cards |
| Navy | Cream | 8.4 | Oleg's name |
| Terracotta | Cream | 5.0 | A traveller's name. Use on Cream only. |
| Off-white | Ink | 15.9 | Text in dark sections |
| Off-white | Dusk, top half | 5.4 to 15.1 | Text on a sky |

Off-white fails on the lower third of a sky, where the ratio falls to 2.2. Keep text in the upper two thirds, or put it in a Cream bubble.

### States (extended)

Legato has no red. A state is carried by a label and a shape first, and by colour second.

| State | Means | Text | Tint | Ratio | Shape |
|---|---|---|---|---|---|
| Done | Booked, approved, confirmed | `--done` | `--done-tint` | 5.1 | Filled dot with a tick |
| Waiting | A person is deciding | `--waiting` | `--waiting-tint` | 7.0 | Ring, part filled |
| Held | Yours for a limited time | `--held` | `--held-tint` | 5.7 | Dot with a clock hand |
| Problem | Something failed and needs the reader to act | `--problem` | `--problem-tint` | 5.4 | Dot with a bar |
| Unavailable | Cannot be offered | `--unavailable` | `--unavailable-tint` | 5.2 | Empty ring |

Never show a state by colour alone. Every state has its word beside it.

## 4. Layout

| Token | Value | Basis |
|---|---|---|
| Page width | 1120px maximum | Measured |
| Page gutter | 28px | Measured |
| Section padding | 96px, or 72px on a phone | Measured |
| Two-column split | 5 to 6, with a 72px gap | Measured |
| Phone breakpoint | 820px and below: one column | Measured |
| Phone screen width | Design at 390px. Hold at 320px. | Extended |
| Minimum touch target | 44px by 44px | Extended |

- A phone screen has one column and one primary action.
- A desk screen may be dense. Keep the gutter and let tables use the full width.

## 5. Components

### Button

A fully rounded pill. Basis: measured.

| Part | Value |
|---|---|
| Padding | 12px 22px |
| Radius | `--radius-pill` |
| Text | Control style |
| Primary | Ink fill, Off-white text |
| On dark or sky | Off-white fill, Ink text |
| Secondary (extended) | No fill, 1px Ink border, Ink text |
| Disabled (extended) | `--unavailable-tint` fill, Slate text |
| Focus (extended) | 2px Ink outline, 2px offset. Off-white outline on dark. |

- Start the label with a verb: "Hold these seats", "Ask an advisor".
- One primary button per view.
- Never use "OK", "Yes" or "No" as a label.

### Label

A small line above a headline or a group. Label style, Slate. Sentence case. Basis: measured.

### Hairline

1px in `--rule`. Use between sections and between columns of figures. Basis: measured.

### Sky panel

A rounded panel with a sky background that holds one conversation or one message. Basis: measured.

| Part | Value |
|---|---|
| Radius | `--radius-panel`, or 22px on a phone |
| Padding | 56px 28px, or 36px 14px on a phone |
| Minimum height | 500px on a desk |
| Contents | Bubbles only |

Use one sky panel per view. Never put a table or a form on it.

### Message bubble

Something Oleg or a person says. Basis: measured.

| Part | Value |
|---|---|
| Fill | Cream |
| Radius | `--radius-bubble` |
| Padding | 16px 22px 18px 16px |
| Shadow | `--shadow-float`, only on a sky |
| Avatar | 36px circle, 12px from the text |
| Name | Control style. Navy for Oleg, Terracotta for a traveller. |
| Message | Spoken style, Ink |

- Oleg's bubble sits to the left. A traveller's bubble sits to the right.
- Bubbles overlap by 10px when they follow each other.
- Off a sky, a bubble has no shadow and a 1px `--card-border`.

### Avatar

| Who | Fill | Content |
|---|---|---|
| Oleg | Ink | The mark, in Off-white |
| Traveller | Sand | Initials in `#7A4428`, 13px, weight 600 |
| Advisor (extended) | `--waiting-tint` | Initials in Navy |

### Step list

What Oleg has done or is doing, one line each. Sits inside Oleg's bubble. Basis: measured.

| Part | Value |
|---|---|
| Container | 1px `--card-border`, `--radius-card`, padding 6px 14px |
| Row | Data style, 8px vertical padding, 1px `--row-divider` between rows |
| Dot | 18px circle. Idle: `--idle`. Done: Ink with an Off-white tick. |
| Time | Label style, right-aligned, optional |

- Write each row as a finished fact: "Ferry moved to 19:45".
- A row that is still pending keeps its idle dot and says so in words.

### Choice card

One of two or three options the traveller picks between. Basis: measured.

| Part | Value |
|---|---|
| Container | 1px `--card-border`, `--radius-card`, padding 12px 14px |
| Title | Data style, weight 600 |
| Detail | Label style, Slate |
| Selected | 2px Ink border |
| Layout | Side by side on a desk, stacked on a phone |

- Title each card by what it gives the traveller: "Be there tonight", "Arrive rested".
- Put the cost of the choice in the detail: "You'd sit up, and arrive at 06:07."

### Status tag (extended)

A small pill that names a state.

| Part | Value |
|---|---|
| Padding | 4px 10px |
| Radius | `--radius-pill` |
| Text | Label style, weight 500, in the state's text colour |
| Fill | The state's tint |
| Shape | The state's dot, 8px, before the word |

Words: "Confirmed", "With an advisor", "Held until 18:16", "Not available".

### Card (extended)

A Cream surface for one thing: an option, a booking, a request.

| Part | Value |
|---|---|
| Fill | Cream |
| Border | 1px `--card-border` |
| Radius | `--radius-card` |
| Padding | `--space-4` on a phone, `--space-5` on a desk |
| Shadow | None |

### Table (extended)

For a desk screen with many rows.

| Part | Value |
|---|---|
| Header | Label style, Slate, left-aligned, 1px `--rule` below |
| Row | Data style, 12px vertical padding, 1px `--row-divider` below |
| Numbers | Tabular, right-aligned |
| Row on hover | `--cream` fill |
| Selected row | 2px Ink bar on the left edge |

- No vertical lines and no zebra stripes.
- Put the status tag in its own column.

### Field (extended)

| Part | Value |
|---|---|
| Fill | Cream |
| Border | 1px `--card-border`. Ink when focused. |
| Radius | 12px |
| Padding | 12px 14px |
| Text | Body style |
| Label | Label style, above the field |

### Notice (extended)

A plain message from Legato that is not part of a conversation.

| Part | Value |
|---|---|
| Fill | The state's tint |
| Radius | `--radius-card` |
| Padding | `--space-4` |
| Text | Body style, Ink. The first sentence states the fact. |

## 6. Motion

Basis: measured.

- New content rises 10px and fades in over `--duration-rise` with `--ease-rise`.
- Items in a list arrive in order, 300ms apart.
- A step ticks over `--duration-tick`.
- Nothing bounces, spins or pulses.
- Honour `prefers-reduced-motion`: show the finished state with no animation.
- Never use motion as the only sign that something changed. Leave a word or a shape behind.

## 7. Floor for every screen

- Text meets a contrast ratio of 4.5 to 1.
- Every control has a visible focus ring and works from the keyboard.
- Every control has a name that says what it does.
- Nothing clips or overlaps at 320px wide.
- No state is shown by colour alone.
- Every message that says something failed also says what the reader can do next.

## 8. Rules for agents

Follow these in order when you build a Legato screen.

1. Paste the token block. Use tokens for every colour, radius and space. Never write a raw hex value in a component.
2. Set the page on Paper. Put content on Paper or in Cream cards.
3. Use Geist Serif for headlines and for anything spoken. Use Geist for the rest.
4. Write headlines in sentence case with a full stop.
5. Use pills for buttons, with one primary button per view.
6. Use one sky per view at most, and only behind bubbles.
7. Show every state with a status tag: a shape, a word and the state's colour.
8. Write as `brand.md` sets out: short sentences, exact times and names, "you" for the reader, "I" for Oleg, "we" for Legato.
9. Never call Oleg "he", "she", "it" or "the bot".
10. Never use red, a drop shadow on a flat surface, a hard corner, a third typeface or an icon of a vehicle.
11. Check the screen against section 7 before you hand it over.
