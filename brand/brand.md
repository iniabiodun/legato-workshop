# Legato brand

> Legato is a fictional company created for a design workshop.

This file sets out who Legato is, how it looks and how it speaks. `design-system.md` turns it into tokens and components for product screens.

Everything here comes from Legato's logo and marketing page in `brand/`.

## 1. Who we are

Legato gets travellers home when a journey breaks, across air, rail, sea and road. Our agent, Oleg, watches every leg of a journey and steps in the moment one fails. When a decision goes beyond what Oleg can agree to alone, a human advisor makes it.

**Our promise:** getting you there, legato.

## 2. The name

In music, legato means you play the notes joined up, with no gaps between them. On the page it is a single curved line, drawn over the notes it ties together.

That is the job. A journey is a run of legs, and we keep them joined.

Three things sit inside the name:

| Layer | What it gives us |
|---|---|
| The meaning | Joined, with no gaps. The standard we hold a journey to. |
| The word inside it | Legato contains "leg". A journey is made of legs. |
| The agent inside it | The letters of Legato rearrange into "Oleg at". Hence: Oleg, at every leg. |

## 3. Character

Legato meets people on a bad day. The brand is the calm person at the desk who already has a plan.

| We are | We are not |
|---|---|
| Calm | Cheerful about bad news |
| Plain | Clever |
| On your side | On the operator's side |
| Specific: times, names, what happens next | Vague: "shortly", "our team", "as soon as possible" |
| Quietly confident | Loud |

## 4. Logo

The mark is the legato line: one curve joining two stops. The wordmark is "Legato" set in Geist Serif.

| File | Use |
|---|---|
| `brand/logo.svg` | Mark and wordmark in Ink. For light backgrounds. |
| `brand/logo-light.svg` | Mark and wordmark in Off-white. For dark backgrounds and skies. |
| `brand/mark.svg` | The curve alone. For small spaces, such as Oleg's avatar. |

Rules:

- Keep clear space around the logo equal to the height of the "L".
- Do not set the logo smaller than 24px high. Below that, use the mark alone.
- Use Ink or Off-white only. Never tint the logo.
- Never stretch, rotate, outline or add a shadow to it.
- Never redraw the wordmark in another typeface.
- On a sky, place the logo where the sky is dark enough for Off-white to read.

## 5. Colour

Legato is two neutrals and a sky. There is no bright accent colour and no red.

### Core

| Name | Hex | Where |
|---|---|---|
| Paper | `#EFEDE6` | The page |
| Ink | `#16181D` | Headlines, primary text, dark sections, primary buttons |
| Off-white | `#F4F2EC` | Text and buttons on Ink and on skies |
| Cream | `#FBF9F2` | Cards and message bubbles that sit on a sky or on Paper |
| Graphite | `#3A3C41` | Body text |
| Slate | `#5A5C61` | Labels and captions |

### People

| Name | Hex | Where |
|---|---|---|
| Navy | `#2E4A7A` | Oleg's name |
| Terracotta | `#A9552F` | A traveller's name |
| Sand | `#E9D2BE` | A traveller's avatar |

### Skies

A sky is a vertical gradient that runs from a dark top to a warm horizon. It carries the feeling of a journey at the edge of the day. Skies are the only place colour gets loud.

| Sky | From top to horizon | Use |
|---|---|---|
| Dusk | `#1A2440`, `#33415F`, `#6B778B`, `#B9AFA8`, `#DDBF9C` | Bad news that is being handled. The hero uses a deeper version that starts at `#141C33`. |
| Dawn | `#5E7396`, `#8FA0B8`, `#C3C6CC`, `#E8D2BC` | A choice. The next day. |
| Night | `#0E1426`, `#18223C`, `#2C3A58`, `#5B5E73` | Waiting. Overnight travel. |

Each sky has a soft glow at the horizon in amber `rgb(240, 190, 130)` or rose `rgb(196, 132, 110)`.

### Proportions

On any screen, aim for about 70% Paper or Cream, 20% Ink and 10% sky. A sky is a backdrop for one thing. Never put a table, a form or long text on a sky.

## 6. Type

Two families, both open source and shipped in `brand/fonts/`.

| Family | Role |
|---|---|
| **Geist Serif**, regular | Headlines, large figures and anything Oleg or a person says |
| **Geist** | Everything else: body text, labels, buttons, data |

Rules:

- Geist Serif has one weight. Never fake a bold or an italic.
- Set headlines tight: line height near 1 and slightly negative tracking.
- Headlines are in sentence case and end with a full stop.
- Never set Geist Serif below 17px. It is a display face and its thin strokes break down when small.
- Never use a third typeface.

## 7. Shape

| Element | Shape |
|---|---|
| The curve | A single arc between two round stops. Use it once per view at most. |
| Buttons | Fully rounded pills |
| Panels and bubbles | Large, soft corners: 28px to 30px |
| Cards inside a bubble | 16px corners, a hairline border |
| Dividers | Hairlines in Ink at 14% opacity |

Legato has no hard corners, no heavy borders and no drop shadows on flat surfaces. Only a bubble floating on a sky casts a shadow.

## 8. Imagery

- Skies stand in for photography.
- Product moments are shown as conversations with Oleg: two or three overlapping bubbles on a sky.
- A journey is drawn as a line of arcs between stops.
- Never use stock photography, illustrated people, icons of planes or trains, or maps.

## 9. Voice

Legato speaks to someone who is standing in a terminal with a bag and a problem.

### How we write

1. **Short sentences.** One idea in each.
2. **Say what happened, then what happens next.** "The 14:10 ferry isn't sailing. I've moved you to the 19:45."
3. **Be specific.** Give the time, the name and the number.
4. **Speak to "you".** Legato is "we". Oleg is "I".
5. **Calm when it counts.** Good news can be warm. A refusal, an error or a wait is plain, with no jokes and no exclamation marks.
6. **British English.** Traveller, cancelled, licence.

### Legato and Oleg

| | Legato, the company | Oleg, the agent |
|---|---|---|
| Person | "We" | "I" |
| Where | Headlines, pages, labels | Messages to one traveller |
| Sounds like | "When it takes a person, you get one." | "That one needs a yes from a colleague, so I've asked Mirjam." |
| Contractions | Sparingly | Freely: I've, you'll, isn't |

Oleg is always "Oleg". Never "he", "she" or "it", and never "the assistant" or "the bot".

### Words

| We say | We don't say |
|---|---|
| Traveller | Passenger, customer, user |
| Leg | Segment, sector |
| Advisor | Agent, representative, our team |
| Isn't sailing, is cancelled | Has been disrupted, is experiencing delays |
| On us | Complimentary, at no additional cost |
| You'll hear by 19:10 | Shortly, as soon as possible |
| Sorry | We apologise for any inconvenience |

## 10. How Oleg behaves

The three conversations on the marketing page show four habits. They are part of the brand.

1. **Oleg acts first on what is certain, then tells you.** The ferry is moved and the cabin kept before the traveller has read the board.
2. **Oleg asks one question when the answer depends on you.** "Which matters more to you?" Then Oleg offers the routes as plain choices.
3. **Oleg says who decides and by when.** "I've asked Mirjam. You'll hear by 19:10."
4. **What you hold stays yours while you wait.** "Your seats are safe until then."
