# Legato: the evening of 23 December

> Legato, its operators and everyone named here are fictional. Prices and times are invented for this workshop.

Read this page before you choose a path.

## The client

Legato makes software that gets travellers home when a journey breaks, across air, rail, ferry and coach. Its AI agent is **Oleg**. Oleg finds alternatives and books whatever policy allows. Human advisors approve what Oleg proposes beyond policy.

## What happened

At 17:55 on Wednesday 23 December, Avela Air cancels flight AV 418 from Amsterdam to Berlin. A technical fault grounds the aircraft. 180 travellers are booked on it.

By 18:02, Oleg has found every alternative on partner services and matched seats to travellers under policy.

| | Seats | Notes |
|---|---|---|
| Tonight | 60 | 52 standard seats on a late flight, a night train and an overnight coach. 8 sleeper berths, which count as an upgrade. |
| Tomorrow | 132 | Two flights and a day train. Travelling tomorrow means a hotel tonight. |
| Not available | 40 | Polar Jet flies to Berlin at 21:10 with 40 empty seats. Polar Jet is not a partner, so nobody at Legato can book them. |

120 travellers will not get home tonight.

## Two people

**Hanna Vogel, traveller.** She is 41 and lives in Amsterdam. She is flying home to Berlin with her son Milo, who is 7. At 18:06 Oleg offers her two seats on the overnight coach and holds them for ten minutes.

**Daan Bakker, advisor.** He is 29 and has worked at Legato's support hub in Amsterdam for three years. He is on the late shift. On a normal shift he approves about 30 requests. Tonight, 25 arrive in the first twenty minutes.

## The moment

Oleg knows who is stranded, which seats exist and what policy allows.

Oleg does not know who must travel tonight and who would accept tomorrow with a hotel. It cannot spend beyond policy without an advisor.

Hanna closes the first gap. Daan closes the second.

## The policy

`policy.md` sets the edges in three zones: what Oleg grants, what an advisor approves and what is not available. It states limits and gives no reasons.

## Your paths

| Path | You design for | Your folder |
|---|---|---|
| Customer experience | Hanna, as she meets Oleg's proposal | `customer/` |
| Advisor experience | Daan, as the requests reach him | `advisor/` |
