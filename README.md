# From user insight to a better AI prototype

A two-hour design workshop. You design one moment in an AI agent: the point where the agent knows enough to help and not enough to decide.

You work alone, on the same case as everyone else, with a coding agent beside you.

> Legato, Oleg, the operators and every person in this repo are fictional. Prices and times are invented.

## Before you start

You need three things:

- A laptop with a browser
- Claude Code, or the coding agent you prefer, installed and signed in
- Git

Clone the repo and open the folder in your coding agent:

```
git clone https://github.com/iniabiodun/legato-workshop.git
cd legato-workshop
```

## Start

Type `start`.

Your agent asks you to choose one path. From there it walks you through the workshop one step at a time.

## The case in brief

**Legato** makes software that gets travellers home when a journey breaks. Its AI agent is **Oleg**.

At 17:55 on 23 December, a flight from Amsterdam to Berlin is cancelled. 180 travellers are stranded and 60 seats are left tonight.

- **Customer experience:** you design for Hanna Vogel, travelling home with her seven-year-old, as she meets Oleg's proposal.
- **Advisor experience:** you design for Daan Bakker, the advisor who approves what Oleg proposes beyond policy, as 25 requests reach him in twenty minutes.

`overview.md` has the full picture on one page. Read it before you choose. `brief.md` says what Legato wants from you.

## Your nine steps

| # | Step | The question | Minutes | You produce |
|---|---|---|---|---|
| 1 | Read | Who is this person, and what is happening to them? | 5 | |
| 2 | Locate | Where on the journey is the moment that matters? | 3 | One stage of the journey, named |
| 3 | Frame | Which finding does this screen answer? | 4 | One finding, chosen |
| 4 | Rule | Which rules of the design system does your screen need, and what is missing? | 10 | `design-rules.md` |
| 5 | Diverge | What are four different directions that answer the finding? | 7 | Four directions in `directions.md` |
| 6 | Choose | Which two are worth prototyping, and why those two? | 3 | Two directions, with a reason |
| 7 | Build | Prototype both, on brand from the first prompt. | 25 | `version-a/` and `version-b/` |
| 8 | Judge | Which version serves the research better, and what would you show the client? | 9 | One version, chosen and checked against your rules |
| 9 | Revise and hand off | The twist arrives. What still holds, and what must survive? | 10 | Your chosen version, revised, and `handoff.md` |

Your facilitator calls time. After step 9 you show your work in your office room and explain one trade-off. Two people then share with everyone, and we take questions.

## What is in the repo

| Location | Contents |
|---|---|
| `overview.md` | The evening, the two people and what Oleg does. One page. |
| `brief.md` | What Legato is asking for: the problem, what success looks like and the questions they can't answer. One page. |
| `policy.md` | The limits, in three zones: what Oleg grants, what an advisor approves and what is not available. |
| `brand/` | Legato's logo, its marketing page, `brand.md` and `design-system.md`. |
| `data/` | The cancelled flight, the alternatives, the advisor's queue and the twist. |
| `customer/` | The customer path: a baseline screen, research and three templates. |
| `advisor/` | The advisor path: the same set. |

Inside your path folder:

| File | What it is |
|---|---|
| `baseline/index.html` | A working first version, built straight from the data. |
| `research/journey.md` | Your person's evening, stage by stage. |
| `research/interviews.md` | What people like them said. |
| `research/findings.md` | Five findings drawn from the interviews. |
| `directions.md` | Where you write your four directions and your choice. |
| `design-rules.md` | Where you write the rules your agent follows. |
| `handoff.md` | Where you write what must survive. |

## How the screens work

- Open any `index.html` by double-clicking it. There is nothing to install and no server to run.
- Each baseline has a **Load 19:10** switch. It swaps in the twist. Leave it alone until step 9.
- Each time is its own snapshot of the evening, so switching redraws the screen from that time's data. Anything you accepted, approved or declined is cleared, in both directions. The screens don't save choices.
- Leave `baseline/` as it is. Build in `version-a/` and `version-b/` so you can open all three side by side.
- The screens read `data/*.js`. Those files are copies of the JSON beside them. Leave the data as it is.

## Using another coding agent

`CLAUDE.md` holds the instructions your agent follows. `AGENTS.md` points other agents to the same file. If your agent reads neither, tell it: "Read CLAUDE.md and follow it."

## Credits

Workshop by ÌníOlúwa Abíódún and Xinran Ma. The brand page is set in Geist and Geist Serif, used under the SIL Open Font Licence in `brand/fonts/`.

Four habits in `CLAUDE.md` are adapted from Jakub Krehel's agent skills at [github.com/jakubkrehel/skills](https://github.com/jakubkrehel/skills), used under the MIT licence: naming each direction for what it is, comparing versions by "right when" and "costs" without marking a favourite, recording where each rule comes from, and setting tone by the stakes.
