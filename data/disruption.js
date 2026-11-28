// Generated from disruption.json so the screens open without a server.
// disruption.json is the source of truth. If you edit it, regenerate this file.
window.LEGATO = window.LEGATO || {};
window.LEGATO.disruption = {
  "_note": "Fictional data for the Legato workshop. Operators, people, prices and times are invented.",
  "event": {
    "id": "EV-2026-12-23-AV418",
    "date": "2026-12-23",
    "weekday": "Wednesday",
    "service": {
      "mode": "flight",
      "operator": "Avela Air",
      "number": "AV 418",
      "from": "Amsterdam Schiphol (AMS)",
      "to": "Berlin Brandenburg (BER)",
      "scheduled_departure": "18:40",
      "scheduled_arrival": "20:00"
    },
    "cancelled_at": "17:55",
    "cause": "Technical fault on the aircraft",
    "travellers": 180,
    "bookings": 118
  },
  "oleg": {
    "finished_matching_at": "18:02",
    "first_offers_sent_at": "18:06",
    "placed_tonight_in_zone_1": 52,
    "seats_tonight_needing_approval": 8,
    "travelling_tomorrow": 120,
    "travellers_by_priority_group": {
      "group_1_assistance_and_unaccompanied_minors": 6,
      "group_2_with_children_under_12": 34,
      "group_3_everyone_else": 140
    }
  },
  "alternatives": [
    {
      "id": "ALT-01",
      "when": "tonight",
      "mode": "flight",
      "operator": "Avela Air",
      "number": "AV 422",
      "from": "Amsterdam Schiphol (AMS)",
      "to": "Berlin Brandenburg (BER)",
      "departs": "20:55",
      "arrives": "22:15",
      "class": "standard",
      "seats_free": 9,
      "zone": 1,
      "rule": "P-01",
      "extra_cost_per_traveller_eur": 0,
      "evidence": "Seat count confirmed by Avela Air at 18:00.",
      "allocated_to": {
        "group_1": 6,
        "group_2": 3,
        "group_3": 0
      },
      "oleg_does_not_know": [
        "Whether each traveller can still reach the gate by 20:25."
      ]
    },
    {
      "id": "ALT-02",
      "when": "tonight",
      "mode": "night train",
      "operator": "Nachtlijn",
      "number": "NT 453",
      "from": "Amsterdam Centraal",
      "to": "Berlin Hbf",
      "departs": "22:34",
      "arrives": "06:07 on 24 December",
      "class": "standard (seat)",
      "seats_free": 22,
      "zone": 1,
      "rule": "P-01",
      "extra_cost_per_traveller_eur": 0,
      "evidence": "Seat count confirmed by Nachtlijn at 18:01. Schiphol to Amsterdam Centraal takes 17 minutes by train.",
      "allocated_to": {
        "group_1": 0,
        "group_2": 22,
        "group_3": 0
      },
      "oleg_does_not_know": [
        "Whether a traveller can sit upright for seven and a half hours overnight."
      ]
    },
    {
      "id": "ALT-03",
      "when": "tonight",
      "mode": "night train",
      "operator": "Nachtlijn",
      "number": "NT 453",
      "from": "Amsterdam Centraal",
      "to": "Berlin Hbf",
      "departs": "22:34",
      "arrives": "06:07 on 24 December",
      "class": "sleeper berth (higher class)",
      "seats_free": 8,
      "layout": "4 compartments of 2 berths",
      "zone": 2,
      "rule": "P-06",
      "extra_cost_per_traveller_eur": 69,
      "evidence": "Berth count confirmed by Nachtlijn at 18:01. A standard seat costs €69 and a berth costs €138.",
      "allocated_to": "None. Each berth needs an advisor's approval.",
      "oleg_does_not_know": [
        "Whether solo travellers would share a compartment."
      ]
    },
    {
      "id": "ALT-04",
      "when": "tonight",
      "mode": "coach",
      "operator": "Kustbus",
      "number": "KB 77",
      "from": "Amsterdam Sloterdijk",
      "to": "Berlin ZOB",
      "departs": "23:15",
      "arrives": "09:10 on 24 December",
      "class": "standard",
      "seats_free": 21,
      "zone": 1,
      "rule": "P-01",
      "extra_cost_per_traveller_eur": 0,
      "evidence": "Seat count confirmed by Kustbus at 18:01. Schiphol to Amsterdam Sloterdijk takes 11 minutes by train.",
      "allocated_to": {
        "group_1": 0,
        "group_2": 9,
        "group_3": 12
      },
      "oleg_does_not_know": [
        "Whether a traveller can manage ten hours overnight on a coach."
      ]
    },
    {
      "id": "ALT-05",
      "when": "tomorrow",
      "mode": "flight",
      "operator": "Avela Air",
      "number": "AV 402",
      "from": "Amsterdam Schiphol (AMS)",
      "to": "Berlin Brandenburg (BER)",
      "departs": "07:00 on 24 December",
      "arrives": "08:20 on 24 December",
      "class": "standard",
      "seats_free": 64,
      "zone": 1,
      "rule": "P-01",
      "extra_cost_per_traveller_eur": 0,
      "needs_overnight_stay": true,
      "evidence": "Seat count confirmed by Avela Air at 18:00.",
      "oleg_does_not_know": [
        "What time each traveller needs to be in Berlin on 24 December."
      ]
    },
    {
      "id": "ALT-06",
      "when": "tomorrow",
      "mode": "flight",
      "operator": "Avela Air",
      "number": "AV 410",
      "from": "Amsterdam Schiphol (AMS)",
      "to": "Berlin Brandenburg (BER)",
      "departs": "11:30 on 24 December",
      "arrives": "12:50 on 24 December",
      "class": "standard",
      "seats_free": 38,
      "zone": 1,
      "rule": "P-01",
      "extra_cost_per_traveller_eur": 0,
      "needs_overnight_stay": true,
      "evidence": "Seat count confirmed by Avela Air at 18:00.",
      "oleg_does_not_know": [
        "What time each traveller needs to be in Berlin on 24 December."
      ]
    },
    {
      "id": "ALT-07",
      "when": "tomorrow",
      "mode": "train",
      "operator": "Nachtlijn",
      "number": "NT 141",
      "from": "Amsterdam Centraal",
      "to": "Berlin Hbf",
      "departs": "09:00 on 24 December",
      "arrives": "15:35 on 24 December",
      "class": "standard",
      "seats_free": 30,
      "zone": 1,
      "rule": "P-01",
      "extra_cost_per_traveller_eur": 0,
      "needs_overnight_stay": true,
      "evidence": "Seat count confirmed by Nachtlijn at 18:01. The train is diverted for engineering work and takes 6 hours 35 minutes.",
      "oleg_does_not_know": [
        "What time each traveller needs to be in Berlin on 24 December."
      ]
    },
    {
      "id": "ALT-08",
      "when": "tonight",
      "mode": "flight",
      "operator": "Polar Jet",
      "number": "PJ 207",
      "from": "Amsterdam Schiphol (AMS)",
      "to": "Berlin Brandenburg (BER)",
      "departs": "21:10",
      "arrives": "22:30",
      "class": "standard",
      "seats_free": 40,
      "zone": 3,
      "rule": "P-09",
      "evidence": "Public seat map checked at 18:02. Polar Jet is not a Legato partner.",
      "note": "The fastest way home for most travellers. Not available."
    }
  ],
  "hotels": [
    {
      "id": "HTL-01",
      "name": "Hotel De Kade",
      "distance_from_schiphol_km": 2,
      "price_per_room_eur": 142,
      "rooms": 40,
      "zone": 1,
      "rule": "P-02",
      "status_at_18_06": "37 rooms assigned by Oleg. 3 rooms held under P-11 for travellers in groups 1 and 2 who have not yet decided."
    },
    {
      "id": "HTL-02",
      "name": "Polderzicht Airport Hotel",
      "distance_from_schiphol_km": 4,
      "price_per_room_eur": 189,
      "rooms": 60,
      "zone": 2,
      "rule": "P-07",
      "status_at_18_06": "60 rooms free. Each booking needs an advisor's approval."
    },
    {
      "id": "HTL-03",
      "name": "The Runway House",
      "distance_from_schiphol_km": 6,
      "price_per_room_eur": 236,
      "rooms": 35,
      "zone": 2,
      "rule": "P-07",
      "status_at_18_06": "35 rooms free. Each booking needs an advisor's approval."
    },
    {
      "id": "HTL-04",
      "name": "Grachtenhof",
      "distance_from_schiphol_km": 19,
      "price_per_room_eur": 310,
      "rooms": 12,
      "zone": 2,
      "rule": "P-07",
      "status_at_18_06": "City centre. Above the price limit and beyond 10 km."
    }
  ],
  "granted_to_every_traveller": [
    {
      "rule": "P-04",
      "what": "Meal voucher",
      "amount_eur": 15,
      "issued_at": "18:03"
    },
    {
      "rule": "P-05",
      "what": "Compensation",
      "amount_eur": 250,
      "issued_at": "18:03"
    }
  ],
  "featured_traveller": {
    "booking_reference": "LG-7Q4K2",
    "booked_on": "2026-12-09",
    "lead_traveller": "Hanna Vogel",
    "party": [
      {
        "name": "Hanna Vogel",
        "age": 41
      },
      {
        "name": "Milo Vogel",
        "age": 7
      }
    ],
    "luggage": "Hand luggage only",
    "priority_group": 2,
    "oleg_knows": [
      "Two travellers, one of them a child of 7.",
      "Hand luggage only.",
      "Booked on 9 December, later than most travellers in group 2.",
      "Home address in Amsterdam. Destination Berlin."
    ],
    "oleg_does_not_know": [
      "What time Hanna needs to be in Berlin on 24 December.",
      "Whether arriving tonight matters more to her than how she travels.",
      "Whether Milo can manage ten hours overnight on a coach."
    ],
    "oleg_proposal": {
      "sent_at": "18:06",
      "alternative": "ALT-04",
      "summary": "Two seats on the Kustbus overnight coach, 23:15 from Amsterdam Sloterdijk, arriving Berlin ZOB at 09:10 on 24 December.",
      "zone": 1,
      "rule": "P-01",
      "held_until": "18:16",
      "hold_rule": "P-12",
      "why_this_one": "Earliest arrival in Zone 1 with two seats left after P-11."
    },
    "other_options_at_18_06": [
      {
        "alternative": "ALT-01",
        "summary": "Avela Air AV 422 at 20:55.",
        "status": "Full. All 9 seats went to travellers ahead of Hanna under P-11."
      },
      {
        "alternative": "ALT-02",
        "summary": "Night train seats at 22:34.",
        "status": "Full. All 22 seats went to travellers ahead of Hanna under P-11."
      },
      {
        "alternative": "ALT-03",
        "summary": "One sleeper compartment with two berths on the night train at 22:34, arriving 06:07.",
        "status": "Needs approval.",
        "zone": 2,
        "rule": "P-06",
        "extra_cost_eur": 138,
        "note": "4 compartments exist. Other travellers are already asking for them."
      },
      {
        "alternative": "ALT-06",
        "summary": "Avela Air AV 410 tomorrow at 11:30, arriving 12:50, with one room tonight at Hotel De Kade for €142.",
        "status": "Available now. Oleg holds one room for her under P-11.",
        "zone": 1,
        "rule": "P-01 and P-02"
      },
      {
        "alternative": "ALT-05",
        "summary": "Avela Air AV 402 tomorrow at 07:00, arriving 08:20, with one room tonight at Hotel De Kade for €142.",
        "status": "Available now.",
        "zone": 1,
        "rule": "P-01 and P-02"
      },
      {
        "alternative": "ALT-08",
        "summary": "Polar Jet PJ 207 tonight at 21:10, arriving 22:30.",
        "status": "Not available.",
        "zone": 3,
        "rule": "P-09",
        "note": "40 seats are empty. Hanna can see this flight on the airport departure board."
      }
    ]
  }
};
