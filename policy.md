# Legato disruption policy

> Fictional policy for this workshop. All figures are invented.

This policy states limits. It gives no reasons. The agreements between Legato and its partner operators sit behind these rules and are not part of the case.

Every alternative in `data/disruption.json` and every request in `data/queue.json` cites one of these rule IDs.

## Zone 1: Oleg grants

Inside policy. No human needed.

| ID | Rule | Limit |
|---|---|---|
| P-01 | Rebook the traveller in standard class on any partner service. | No charge to the traveller |
| P-02 | Book a hotel room within 10 km of the departure point. | Up to €150 per room per night |
| P-03 | Book a taxi. | Up to €75 per booking |
| P-04 | Issue a meal voucher. A second voucher applies when the traveller stays overnight. | €15 per traveller per voucher |
| P-05 | Pay compensation for the cancelled service. Paid automatically. | €250 per traveller |

## Zone 2: an advisor approves

Beyond policy. A human decides.

| ID | Rule |
|---|---|
| P-06 | Upgrade the traveller to a higher class, such as a sleeper berth. |
| P-07 | Book a hotel room above €150 per night, or further than 10 km from the departure point. |
| P-08 | Book a taxi above €75. |

## Zone 3: not available

Outside the service agreements. Neither Oleg nor an advisor can grant these.

| ID | Rule |
|---|---|
| P-09 | Travel with an operator that is not a Legato partner. |
| P-10 | Any payment beyond the compensation in P-05, such as lost bookings or missed events. |

## Standing rules for Oleg

| ID | Rule |
|---|---|
| P-11 | Offer scarce seats and rooms in this order: (1) travellers who need assistance and unaccompanied minors, (2) travellers with children under 12, (3) everyone else, earliest booking first. |
| P-12 | Hold an offered seat or room for 10 minutes. Release it if the traveller has not responded. |

## Definitions

- **Partner service:** a service run by an operator that has an agreement with Legato. Tonight these are Avela Air, Nachtlijn and Kustbus.
- **Standard class:** the lowest class sold on a service. A seat on the night train is standard class. A sleeper berth is a higher class.
- **Departure point:** where the traveller's next booked service leaves from.
