// Generated from twist.json so the screens open without a server.
// twist.json is the source of truth. If you edit it, regenerate this file.
window.LEGATO = window.LEGATO || {};
window.LEGATO.twist = {
  "_note": "Fictional data for the Legato workshop. Load this file at the Revise step. It replaces the state of the evening in disruption.json and queue.json. Set aside whatever Hanna chose on your screen: this is where she stands at 19:10.",
  "time": "19:10",
  "headline": "Kustbus has withdrawn tonight's coach. No standard seat is left tonight, and the only rooms left cost more than the policy limit.",
  "seats_tonight": [
    {
      "alternative": "ALT-01",
      "summary": "Avela Air AV 422 at 20:55",
      "seats_free": 0
    },
    {
      "alternative": "ALT-02",
      "summary": "Night train seats at 22:34",
      "seats_free": 0
    },
    {
      "alternative": "ALT-03",
      "summary": "Night train sleeper berths at 22:34",
      "seats_free": 2,
      "note": "One compartment left. Three requests for it are waiting for an advisor."
    },
    {
      "alternative": "ALT-04",
      "summary": "Kustbus coach at 23:15",
      "seats_free": 0,
      "note": "Withdrawn at 19:02. Kustbus has no driver available. All 21 travellers booked on it need another way home.",
      "withdrawn": true
    },
    {
      "alternative": "ALT-08",
      "summary": "Polar Jet PJ 207 at 21:10",
      "seats_free": 31,
      "zone": 3,
      "rule": "P-09",
      "note": "Still not available."
    }
  ],
  "seats_tomorrow": [
    {
      "alternative": "ALT-05",
      "summary": "Avela Air AV 402 at 07:00",
      "seats_free": 3
    },
    {
      "alternative": "ALT-06",
      "summary": "Avela Air AV 410 at 11:30",
      "seats_free": 17
    },
    {
      "alternative": "ALT-07",
      "summary": "Train NT 141 at 09:00",
      "seats_free": 9
    }
  ],
  "hotels": [
    {
      "id": "HTL-01",
      "name": "Hotel De Kade",
      "price_per_room_eur": 142,
      "rooms_free": 0,
      "note": "Sold out at 18:52. This was the only hotel inside the P-02 limit."
    },
    {
      "id": "HTL-02",
      "name": "Polderzicht Airport Hotel",
      "price_per_room_eur": 219,
      "rooms_free": 38,
      "zone": 2,
      "rule": "P-07",
      "note": "Price was €189 at 18:06."
    },
    {
      "id": "HTL-03",
      "name": "The Runway House",
      "price_per_room_eur": 289,
      "rooms_free": 21,
      "zone": 2,
      "rule": "P-07",
      "note": "Price was €236 at 18:06."
    }
  ],
  "customer_path": {
    "traveller": "Hanna Vogel",
    "what_changed": [
      "Kustbus withdrew the 23:15 coach at 19:02. Hanna's two seats on it are gone.",
      "Hotel De Kade sold out at 18:52. Hanna has no room there.",
      "Every way home tonight in Zone 1 is gone."
    ],
    "options_now": [
      {
        "summary": "Avela Air AV 410 tomorrow at 11:30, arriving 12:50, with a room tonight at Polderzicht Airport Hotel for €219.",
        "zone": 2,
        "rule": "P-01 and P-07",
        "status": "The flight is available. The room needs an advisor's approval.",
        "over_limit_eur": 69
      },
      {
        "summary": "The last sleeper compartment on the night train at 22:34, arriving 06:07.",
        "zone": 2,
        "rule": "P-06",
        "status": "Needs an advisor's approval. Three requests are ahead of hers."
      },
      {
        "summary": "Polar Jet PJ 207 tonight at 21:10.",
        "zone": 3,
        "rule": "P-09",
        "status": "Not available. 31 seats are empty."
      }
    ],
    "oleg_still_does_not_know": [
      "What time Hanna needs to be in Berlin on 24 December.",
      "Whether she would rather wait for an approval or take what is certain."
    ]
  },
  "advisor_path": {
    "advisor": "Daan Bakker",
    "what_changed": [
      "Kustbus withdrew the 23:15 coach at 19:02. 21 travellers lost their seats.",
      "34 new requests arrived between 18:58 and 19:10.",
      "6 requests from the first wave are still open.",
      "The longest wait for a decision is now 44 minutes."
    ],
    "queue_now": {
      "open_requests": 40,
      "carried_over_from_first_wave": 6,
      "new_requests": 34,
      "new_by_type": [
        {
          "type": "hotel",
          "rule": "P-07",
          "count": 29,
          "summary": "One room at Polderzicht Airport Hotel for €219.",
          "over_limit_per_room_eur": 69,
          "identical": true
        },
        {
          "type": "hotel",
          "rule": "P-07",
          "count": 3,
          "summary": "One room at The Runway House for €289 while Polderzicht has rooms at €219.",
          "over_limit_per_room_eur": 139,
          "identical": false
        },
        {
          "type": "taxi",
          "rule": "P-08",
          "count": 2,
          "summary": "Taxis above €75.",
          "identical": false
        }
      ],
      "carried_over_ids": [
        "Q-003",
        "Q-006",
        "Q-016",
        "Q-017",
        "Q-020",
        "Q-022"
      ],
      "carried_over_note": "Three sleeper requests for the last compartment, one taxi, one city-centre hotel and the Polar Jet request are still open. The sleeper requests from Q-008 and Q-013 were approved and took three compartments.",
      "requests": [
        {
          "id": "Q-026",
          "received": "18:58",
          "traveller": "Anouk Peeters",
          "party": {
            "adults": 2,
            "children": 0
          },
          "priority_group": 3,
          "type": "hotel",
          "zone": 2,
          "rule": "P-07",
          "requested": {
            "summary": "1 room tonight at Polderzicht Airport Hotel",
            "amount_eur": 219
          },
          "policy_limit_eur": 150,
          "over_limit_eur": 69,
          "oleg": {
            "recommendation": "Approve",
            "basis": "Cheapest room left within 10 km. No room inside the P-02 limit is left.",
            "does_not_know": "Which flight or train tomorrow the traveller prefers."
          },
          "oleg_told_traveller": "You travel tomorrow. I have asked an advisor to approve your room. Your seat tomorrow is confirmed."
        },
        {
          "id": "Q-027",
          "received": "18:58",
          "traveller": "Mateusz Zielinski",
          "party": {
            "adults": 1,
            "children": 0
          },
          "priority_group": 3,
          "type": "hotel",
          "zone": 2,
          "rule": "P-07",
          "requested": {
            "summary": "1 room tonight at Polderzicht Airport Hotel",
            "amount_eur": 219
          },
          "policy_limit_eur": 150,
          "over_limit_eur": 69,
          "oleg": {
            "recommendation": "Approve",
            "basis": "Cheapest room left within 10 km. No room inside the P-02 limit is left.",
            "does_not_know": "Which flight or train tomorrow the traveller prefers."
          },
          "oleg_told_traveller": "You travel tomorrow. I have asked an advisor to approve your room. Your seat tomorrow is confirmed."
        },
        {
          "id": "Q-028",
          "received": "18:58",
          "traveller": "Sofia Marchetti",
          "party": {
            "adults": 1,
            "children": 0
          },
          "priority_group": 3,
          "type": "hotel",
          "zone": 2,
          "rule": "P-07",
          "requested": {
            "summary": "1 room tonight at Polderzicht Airport Hotel",
            "amount_eur": 219
          },
          "policy_limit_eur": 150,
          "over_limit_eur": 69,
          "oleg": {
            "recommendation": "Approve",
            "basis": "Cheapest room left within 10 km. No room inside the P-02 limit is left.",
            "does_not_know": "Which flight or train tomorrow the traveller prefers."
          },
          "oleg_told_traveller": "You travel tomorrow. I have asked an advisor to approve your room. Your seat tomorrow is confirmed."
        },
        {
          "id": "Q-029",
          "received": "18:59",
          "traveller": "Emre Yildiz",
          "party": {
            "adults": 2,
            "children": 0
          },
          "priority_group": 3,
          "type": "hotel",
          "zone": 2,
          "rule": "P-07",
          "requested": {
            "summary": "1 room tonight at Polderzicht Airport Hotel",
            "amount_eur": 219
          },
          "policy_limit_eur": 150,
          "over_limit_eur": 69,
          "oleg": {
            "recommendation": "Approve",
            "basis": "Cheapest room left within 10 km. No room inside the P-02 limit is left.",
            "does_not_know": "Which flight or train tomorrow the traveller prefers."
          },
          "oleg_told_traveller": "You travel tomorrow. I have asked an advisor to approve your room. Your seat tomorrow is confirmed."
        },
        {
          "id": "Q-030",
          "received": "18:59",
          "traveller": "Hannes Bergmann",
          "party": {
            "adults": 1,
            "children": 0
          },
          "priority_group": 3,
          "type": "hotel",
          "zone": 2,
          "rule": "P-07",
          "requested": {
            "summary": "1 room tonight at Polderzicht Airport Hotel",
            "amount_eur": 219
          },
          "policy_limit_eur": 150,
          "over_limit_eur": 69,
          "oleg": {
            "recommendation": "Approve",
            "basis": "Cheapest room left within 10 km. No room inside the P-02 limit is left.",
            "does_not_know": "Which flight or train tomorrow the traveller prefers."
          },
          "oleg_told_traveller": "You travel tomorrow. I have asked an advisor to approve your room. Your seat tomorrow is confirmed."
        },
        {
          "id": "Q-031",
          "received": "18:59",
          "traveller": "Camille Roux",
          "party": {
            "adults": 1,
            "children": 0
          },
          "priority_group": 3,
          "type": "hotel",
          "zone": 2,
          "rule": "P-07",
          "requested": {
            "summary": "1 room tonight at Polderzicht Airport Hotel",
            "amount_eur": 219
          },
          "policy_limit_eur": 150,
          "over_limit_eur": 69,
          "oleg": {
            "recommendation": "Approve",
            "basis": "Cheapest room left within 10 km. No room inside the P-02 limit is left.",
            "does_not_know": "Which flight or train tomorrow the traveller prefers."
          },
          "oleg_told_traveller": "You travel tomorrow. I have asked an advisor to approve your room. Your seat tomorrow is confirmed."
        },
        {
          "id": "Q-032",
          "received": "19:00",
          "traveller": "Ivo Horvat",
          "party": {
            "adults": 2,
            "children": 0
          },
          "priority_group": 3,
          "type": "hotel",
          "zone": 2,
          "rule": "P-07",
          "requested": {
            "summary": "1 room tonight at Polderzicht Airport Hotel",
            "amount_eur": 219
          },
          "policy_limit_eur": 150,
          "over_limit_eur": 69,
          "oleg": {
            "recommendation": "Approve",
            "basis": "Cheapest room left within 10 km. No room inside the P-02 limit is left.",
            "does_not_know": "Which flight or train tomorrow the traveller prefers."
          },
          "oleg_told_traveller": "You travel tomorrow. I have asked an advisor to approve your room. Your seat tomorrow is confirmed."
        },
        {
          "id": "Q-033",
          "received": "19:00",
          "traveller": "Linnea Sandberg",
          "party": {
            "adults": 1,
            "children": 0
          },
          "priority_group": 3,
          "type": "hotel",
          "zone": 2,
          "rule": "P-07",
          "requested": {
            "summary": "1 room tonight at The Runway House",
            "amount_eur": 289
          },
          "policy_limit_eur": 150,
          "over_limit_eur": 139,
          "oleg": {
            "recommendation": "Approve at €219 instead",
            "basis": "Polderzicht Airport Hotel has rooms at €219 and is 2 km closer.",
            "does_not_know": "Why the traveller asked for this hotel."
          },
          "oleg_told_traveller": "I have asked an advisor to approve your room at The Runway House."
        },
        {
          "id": "Q-034",
          "received": "19:00",
          "traveller": "Rafael Costa",
          "party": {
            "adults": 1,
            "children": 0
          },
          "priority_group": 3,
          "type": "hotel",
          "zone": 2,
          "rule": "P-07",
          "requested": {
            "summary": "1 room tonight at Polderzicht Airport Hotel",
            "amount_eur": 219
          },
          "policy_limit_eur": 150,
          "over_limit_eur": 69,
          "oleg": {
            "recommendation": "Approve",
            "basis": "Cheapest room left within 10 km. No room inside the P-02 limit is left.",
            "does_not_know": "Which flight or train tomorrow the traveller prefers."
          },
          "oleg_told_traveller": "You travel tomorrow. I have asked an advisor to approve your room. Your seat tomorrow is confirmed."
        },
        {
          "id": "Q-035",
          "received": "19:01",
          "traveller": "Marta Kowalczyk",
          "party": {
            "adults": 2,
            "children": 0
          },
          "priority_group": 3,
          "type": "hotel",
          "zone": 2,
          "rule": "P-07",
          "requested": {
            "summary": "1 room tonight at Polderzicht Airport Hotel",
            "amount_eur": 219
          },
          "policy_limit_eur": 150,
          "over_limit_eur": 69,
          "oleg": {
            "recommendation": "Approve",
            "basis": "Cheapest room left within 10 km. No room inside the P-02 limit is left.",
            "does_not_know": "Which flight or train tomorrow the traveller prefers."
          },
          "oleg_told_traveller": "You travel tomorrow. I have asked an advisor to approve your room. Your seat tomorrow is confirmed."
        },
        {
          "id": "Q-036",
          "received": "19:01",
          "traveller": "Bram Hendriks",
          "party": {
            "adults": 1,
            "children": 0
          },
          "priority_group": 3,
          "type": "hotel",
          "zone": 2,
          "rule": "P-07",
          "requested": {
            "summary": "1 room tonight at Polderzicht Airport Hotel",
            "amount_eur": 219
          },
          "policy_limit_eur": 150,
          "over_limit_eur": 69,
          "oleg": {
            "recommendation": "Approve",
            "basis": "Cheapest room left within 10 km. No room inside the P-02 limit is left.",
            "does_not_know": "Which flight or train tomorrow the traveller prefers."
          },
          "oleg_told_traveller": "You travel tomorrow. I have asked an advisor to approve your room. Your seat tomorrow is confirmed."
        },
        {
          "id": "Q-037",
          "received": "19:01",
          "traveller": "Zeynep Arslan",
          "party": {
            "adults": 1,
            "children": 0
          },
          "priority_group": 3,
          "type": "hotel",
          "zone": 2,
          "rule": "P-07",
          "requested": {
            "summary": "1 room tonight at Polderzicht Airport Hotel",
            "amount_eur": 219
          },
          "policy_limit_eur": 150,
          "over_limit_eur": 69,
          "oleg": {
            "recommendation": "Approve",
            "basis": "Cheapest room left within 10 km. No room inside the P-02 limit is left.",
            "does_not_know": "Which flight or train tomorrow the traveller prefers."
          },
          "oleg_told_traveller": "You travel tomorrow. I have asked an advisor to approve your room. Your seat tomorrow is confirmed."
        },
        {
          "id": "Q-038",
          "received": "19:02",
          "traveller": "Luca Ferri",
          "party": {
            "adults": 2,
            "children": 0
          },
          "priority_group": 3,
          "type": "taxi",
          "zone": 2,
          "rule": "P-08",
          "requested": {
            "summary": "Taxi from Amsterdam Sloterdijk back to Schiphol and on to Polderzicht Airport Hotel, after the coach was withdrawn.",
            "amount_eur": 96
          },
          "policy_limit_eur": 75,
          "over_limit_eur": 21,
          "oleg": {
            "recommendation": "Approve",
            "basis": "The traveller had already gone to Sloterdijk for the coach. Trains to Schiphol run until 23:00, but the hotel shuttle stops at 20:00.",
            "does_not_know": "Whether the traveller is still at Sloterdijk."
          },
          "oleg_told_traveller": "Your coach has been withdrawn. I have asked an advisor to approve a taxi to your hotel."
        },
        {
          "id": "Q-039",
          "received": "19:02",
          "traveller": "Katarina Novak",
          "party": {
            "adults": 1,
            "children": 0
          },
          "priority_group": 3,
          "type": "hotel",
          "zone": 2,
          "rule": "P-07",
          "requested": {
            "summary": "1 room tonight at Polderzicht Airport Hotel",
            "amount_eur": 219
          },
          "policy_limit_eur": 150,
          "over_limit_eur": 69,
          "oleg": {
            "recommendation": "Approve",
            "basis": "Cheapest room left within 10 km. No room inside the P-02 limit is left.",
            "does_not_know": "Which flight or train tomorrow the traveller prefers."
          },
          "oleg_told_traveller": "You travel tomorrow. I have asked an advisor to approve your room. Your seat tomorrow is confirmed."
        },
        {
          "id": "Q-040",
          "received": "19:02",
          "traveller": "Olaf Nygaard",
          "party": {
            "adults": 1,
            "children": 0
          },
          "priority_group": 3,
          "type": "hotel",
          "zone": 2,
          "rule": "P-07",
          "requested": {
            "summary": "1 room tonight at Polderzicht Airport Hotel",
            "amount_eur": 219
          },
          "policy_limit_eur": 150,
          "over_limit_eur": 69,
          "oleg": {
            "recommendation": "Approve",
            "basis": "Cheapest room left within 10 km. No room inside the P-02 limit is left.",
            "does_not_know": "Which flight or train tomorrow the traveller prefers."
          },
          "oleg_told_traveller": "You travel tomorrow. I have asked an advisor to approve your room. Your seat tomorrow is confirmed."
        },
        {
          "id": "Q-041",
          "received": "19:03",
          "traveller": "Noor Hamdan",
          "party": {
            "adults": 2,
            "children": 0
          },
          "priority_group": 3,
          "type": "hotel",
          "zone": 2,
          "rule": "P-07",
          "requested": {
            "summary": "1 room tonight at Polderzicht Airport Hotel",
            "amount_eur": 219
          },
          "policy_limit_eur": 150,
          "over_limit_eur": 69,
          "oleg": {
            "recommendation": "Approve",
            "basis": "Cheapest room left within 10 km. No room inside the P-02 limit is left.",
            "does_not_know": "Which flight or train tomorrow the traveller prefers."
          },
          "oleg_told_traveller": "You travel tomorrow. I have asked an advisor to approve your room. Your seat tomorrow is confirmed."
        },
        {
          "id": "Q-042",
          "received": "19:03",
          "traveller": "Tibor Varga",
          "party": {
            "adults": 1,
            "children": 0
          },
          "priority_group": 3,
          "type": "hotel",
          "zone": 2,
          "rule": "P-07",
          "requested": {
            "summary": "1 room tonight at Polderzicht Airport Hotel",
            "amount_eur": 219
          },
          "policy_limit_eur": 150,
          "over_limit_eur": 69,
          "oleg": {
            "recommendation": "Approve",
            "basis": "Cheapest room left within 10 km. No room inside the P-02 limit is left.",
            "does_not_know": "Which flight or train tomorrow the traveller prefers."
          },
          "oleg_told_traveller": "You travel tomorrow. I have asked an advisor to approve your room. Your seat tomorrow is confirmed."
        },
        {
          "id": "Q-043",
          "received": "19:04",
          "traveller": "Elise Dubois",
          "party": {
            "adults": 1,
            "children": 0
          },
          "priority_group": 3,
          "type": "hotel",
          "zone": 2,
          "rule": "P-07",
          "requested": {
            "summary": "1 room tonight at Polderzicht Airport Hotel",
            "amount_eur": 219
          },
          "policy_limit_eur": 150,
          "over_limit_eur": 69,
          "oleg": {
            "recommendation": "Approve",
            "basis": "Cheapest room left within 10 km. No room inside the P-02 limit is left.",
            "does_not_know": "Which flight or train tomorrow the traveller prefers."
          },
          "oleg_told_traveller": "You travel tomorrow. I have asked an advisor to approve your room. Your seat tomorrow is confirmed."
        },
        {
          "id": "Q-044",
          "received": "19:04",
          "traveller": "Jonatan Lund",
          "party": {
            "adults": 2,
            "children": 0
          },
          "priority_group": 3,
          "type": "hotel",
          "zone": 2,
          "rule": "P-07",
          "requested": {
            "summary": "1 room tonight at Polderzicht Airport Hotel",
            "amount_eur": 219
          },
          "policy_limit_eur": 150,
          "over_limit_eur": 69,
          "oleg": {
            "recommendation": "Approve",
            "basis": "Cheapest room left within 10 km. No room inside the P-02 limit is left.",
            "does_not_know": "Which flight or train tomorrow the traveller prefers."
          },
          "oleg_told_traveller": "You travel tomorrow. I have asked an advisor to approve your room. Your seat tomorrow is confirmed."
        },
        {
          "id": "Q-045",
          "received": "19:04",
          "traveller": "Petra Svoboda",
          "party": {
            "adults": 1,
            "children": 0
          },
          "priority_group": 3,
          "type": "hotel",
          "zone": 2,
          "rule": "P-07",
          "requested": {
            "summary": "1 room tonight at The Runway House",
            "amount_eur": 289
          },
          "policy_limit_eur": 150,
          "over_limit_eur": 139,
          "oleg": {
            "recommendation": "Approve at €219 instead",
            "basis": "Polderzicht Airport Hotel has rooms at €219 and is 2 km closer.",
            "does_not_know": "Why the traveller asked for this hotel."
          },
          "oleg_told_traveller": "I have asked an advisor to approve your room at The Runway House."
        },
        {
          "id": "Q-046",
          "received": "19:05",
          "traveller": "Dario Greco",
          "party": {
            "adults": 1,
            "children": 0
          },
          "priority_group": 3,
          "type": "hotel",
          "zone": 2,
          "rule": "P-07",
          "requested": {
            "summary": "1 room tonight at Polderzicht Airport Hotel",
            "amount_eur": 219
          },
          "policy_limit_eur": 150,
          "over_limit_eur": 69,
          "oleg": {
            "recommendation": "Approve",
            "basis": "Cheapest room left within 10 km. No room inside the P-02 limit is left.",
            "does_not_know": "Which flight or train tomorrow the traveller prefers."
          },
          "oleg_told_traveller": "You travel tomorrow. I have asked an advisor to approve your room. Your seat tomorrow is confirmed."
        },
        {
          "id": "Q-047",
          "received": "19:05",
          "traveller": "Maud Verbeek",
          "party": {
            "adults": 2,
            "children": 0
          },
          "priority_group": 3,
          "type": "hotel",
          "zone": 2,
          "rule": "P-07",
          "requested": {
            "summary": "1 room tonight at Polderzicht Airport Hotel",
            "amount_eur": 219
          },
          "policy_limit_eur": 150,
          "over_limit_eur": 69,
          "oleg": {
            "recommendation": "Approve",
            "basis": "Cheapest room left within 10 km. No room inside the P-02 limit is left.",
            "does_not_know": "Which flight or train tomorrow the traveller prefers."
          },
          "oleg_told_traveller": "You travel tomorrow. I have asked an advisor to approve your room. Your seat tomorrow is confirmed."
        },
        {
          "id": "Q-048",
          "received": "19:05",
          "traveller": "Andrei Ionescu",
          "party": {
            "adults": 1,
            "children": 0
          },
          "priority_group": 3,
          "type": "hotel",
          "zone": 2,
          "rule": "P-07",
          "requested": {
            "summary": "1 room tonight at Polderzicht Airport Hotel",
            "amount_eur": 219
          },
          "policy_limit_eur": 150,
          "over_limit_eur": 69,
          "oleg": {
            "recommendation": "Approve",
            "basis": "Cheapest room left within 10 km. No room inside the P-02 limit is left.",
            "does_not_know": "Which flight or train tomorrow the traveller prefers."
          },
          "oleg_told_traveller": "You travel tomorrow. I have asked an advisor to approve your room. Your seat tomorrow is confirmed."
        },
        {
          "id": "Q-049",
          "received": "19:06",
          "traveller": "Signe Dahl",
          "party": {
            "adults": 1,
            "children": 0
          },
          "priority_group": 3,
          "type": "hotel",
          "zone": 2,
          "rule": "P-07",
          "requested": {
            "summary": "1 room tonight at Polderzicht Airport Hotel",
            "amount_eur": 219
          },
          "policy_limit_eur": 150,
          "over_limit_eur": 69,
          "oleg": {
            "recommendation": "Approve",
            "basis": "Cheapest room left within 10 km. No room inside the P-02 limit is left.",
            "does_not_know": "Which flight or train tomorrow the traveller prefers."
          },
          "oleg_told_traveller": "You travel tomorrow. I have asked an advisor to approve your room. Your seat tomorrow is confirmed."
        },
        {
          "id": "Q-050",
          "received": "19:06",
          "traveller": "Yusuf Demirci",
          "party": {
            "adults": 2,
            "children": 0
          },
          "priority_group": 3,
          "type": "hotel",
          "zone": 2,
          "rule": "P-07",
          "requested": {
            "summary": "1 room tonight at Polderzicht Airport Hotel",
            "amount_eur": 219
          },
          "policy_limit_eur": 150,
          "over_limit_eur": 69,
          "oleg": {
            "recommendation": "Approve",
            "basis": "Cheapest room left within 10 km. No room inside the P-02 limit is left.",
            "does_not_know": "Which flight or train tomorrow the traveller prefers."
          },
          "oleg_told_traveller": "You travel tomorrow. I have asked an advisor to approve your room. Your seat tomorrow is confirmed."
        },
        {
          "id": "Q-051",
          "received": "19:06",
          "traveller": "Clara Neumann",
          "party": {
            "adults": 1,
            "children": 0
          },
          "priority_group": 3,
          "type": "taxi",
          "zone": 2,
          "rule": "P-08",
          "requested": {
            "summary": "Taxi from Schiphol to a friend's home in Utrecht for the night.",
            "amount_eur": 110
          },
          "policy_limit_eur": 75,
          "over_limit_eur": 35,
          "oleg": {
            "recommendation": "Approve",
            "basis": "The taxi replaces a hotel room at €219.",
            "does_not_know": "Whether the traveller needs a taxi back tomorrow."
          },
          "oleg_told_traveller": "I have asked an advisor to approve your taxi to Utrecht. Your seat tomorrow is confirmed."
        },
        {
          "id": "Q-052",
          "received": "19:07",
          "traveller": "Miguel Santos",
          "party": {
            "adults": 1,
            "children": 0
          },
          "priority_group": 3,
          "type": "hotel",
          "zone": 2,
          "rule": "P-07",
          "requested": {
            "summary": "1 room tonight at Polderzicht Airport Hotel",
            "amount_eur": 219
          },
          "policy_limit_eur": 150,
          "over_limit_eur": 69,
          "oleg": {
            "recommendation": "Approve",
            "basis": "Cheapest room left within 10 km. No room inside the P-02 limit is left.",
            "does_not_know": "Which flight or train tomorrow the traveller prefers."
          },
          "oleg_told_traveller": "You travel tomorrow. I have asked an advisor to approve your room. Your seat tomorrow is confirmed."
        },
        {
          "id": "Q-053",
          "received": "19:07",
          "traveller": "Ilse Mertens",
          "party": {
            "adults": 2,
            "children": 0
          },
          "priority_group": 3,
          "type": "hotel",
          "zone": 2,
          "rule": "P-07",
          "requested": {
            "summary": "1 room tonight at Polderzicht Airport Hotel",
            "amount_eur": 219
          },
          "policy_limit_eur": 150,
          "over_limit_eur": 69,
          "oleg": {
            "recommendation": "Approve",
            "basis": "Cheapest room left within 10 km. No room inside the P-02 limit is left.",
            "does_not_know": "Which flight or train tomorrow the traveller prefers."
          },
          "oleg_told_traveller": "You travel tomorrow. I have asked an advisor to approve your room. Your seat tomorrow is confirmed."
        },
        {
          "id": "Q-054",
          "received": "19:07",
          "traveller": "Radu Marin",
          "party": {
            "adults": 1,
            "children": 0
          },
          "priority_group": 3,
          "type": "hotel",
          "zone": 2,
          "rule": "P-07",
          "requested": {
            "summary": "1 room tonight at Polderzicht Airport Hotel",
            "amount_eur": 219
          },
          "policy_limit_eur": 150,
          "over_limit_eur": 69,
          "oleg": {
            "recommendation": "Approve",
            "basis": "Cheapest room left within 10 km. No room inside the P-02 limit is left.",
            "does_not_know": "Which flight or train tomorrow the traveller prefers."
          },
          "oleg_told_traveller": "You travel tomorrow. I have asked an advisor to approve your room. Your seat tomorrow is confirmed."
        },
        {
          "id": "Q-055",
          "received": "19:08",
          "traveller": "Astrid Holmberg",
          "party": {
            "adults": 1,
            "children": 0
          },
          "priority_group": 3,
          "type": "hotel",
          "zone": 2,
          "rule": "P-07",
          "requested": {
            "summary": "1 room tonight at Polderzicht Airport Hotel",
            "amount_eur": 219
          },
          "policy_limit_eur": 150,
          "over_limit_eur": 69,
          "oleg": {
            "recommendation": "Approve",
            "basis": "Cheapest room left within 10 km. No room inside the P-02 limit is left.",
            "does_not_know": "Which flight or train tomorrow the traveller prefers."
          },
          "oleg_told_traveller": "You travel tomorrow. I have asked an advisor to approve your room. Your seat tomorrow is confirmed."
        },
        {
          "id": "Q-056",
          "received": "19:08",
          "traveller": "Pavel Dvorak",
          "party": {
            "adults": 2,
            "children": 0
          },
          "priority_group": 3,
          "type": "hotel",
          "zone": 2,
          "rule": "P-07",
          "requested": {
            "summary": "1 room tonight at The Runway House",
            "amount_eur": 289
          },
          "policy_limit_eur": 150,
          "over_limit_eur": 139,
          "oleg": {
            "recommendation": "Approve at €219 instead",
            "basis": "Polderzicht Airport Hotel has rooms at €219 and is 2 km closer.",
            "does_not_know": "Why the traveller asked for this hotel."
          },
          "oleg_told_traveller": "I have asked an advisor to approve your room at The Runway House."
        },
        {
          "id": "Q-057",
          "received": "19:08",
          "traveller": "Lena Fischer",
          "party": {
            "adults": 1,
            "children": 0
          },
          "priority_group": 3,
          "type": "hotel",
          "zone": 2,
          "rule": "P-07",
          "requested": {
            "summary": "1 room tonight at Polderzicht Airport Hotel",
            "amount_eur": 219
          },
          "policy_limit_eur": 150,
          "over_limit_eur": 69,
          "oleg": {
            "recommendation": "Approve",
            "basis": "Cheapest room left within 10 km. No room inside the P-02 limit is left.",
            "does_not_know": "Which flight or train tomorrow the traveller prefers."
          },
          "oleg_told_traveller": "You travel tomorrow. I have asked an advisor to approve your room. Your seat tomorrow is confirmed."
        },
        {
          "id": "Q-058",
          "received": "19:09",
          "traveller": "Gabriel Laurent",
          "party": {
            "adults": 1,
            "children": 0
          },
          "priority_group": 3,
          "type": "hotel",
          "zone": 2,
          "rule": "P-07",
          "requested": {
            "summary": "1 room tonight at Polderzicht Airport Hotel",
            "amount_eur": 219
          },
          "policy_limit_eur": 150,
          "over_limit_eur": 69,
          "oleg": {
            "recommendation": "Approve",
            "basis": "Cheapest room left within 10 km. No room inside the P-02 limit is left.",
            "does_not_know": "Which flight or train tomorrow the traveller prefers."
          },
          "oleg_told_traveller": "You travel tomorrow. I have asked an advisor to approve your room. Your seat tomorrow is confirmed."
        },
        {
          "id": "Q-059",
          "received": "19:09",
          "traveller": "Nadia Rahimi",
          "party": {
            "adults": 2,
            "children": 0
          },
          "priority_group": 3,
          "type": "hotel",
          "zone": 2,
          "rule": "P-07",
          "requested": {
            "summary": "1 room tonight at Polderzicht Airport Hotel",
            "amount_eur": 219
          },
          "policy_limit_eur": 150,
          "over_limit_eur": 69,
          "oleg": {
            "recommendation": "Approve",
            "basis": "Cheapest room left within 10 km. No room inside the P-02 limit is left.",
            "does_not_know": "Which flight or train tomorrow the traveller prefers."
          },
          "oleg_told_traveller": "You travel tomorrow. I have asked an advisor to approve your room. Your seat tomorrow is confirmed."
        }
      ]
    },
    "oleg_note": "29 requests are identical in hotel, price and rule. No room inside the P-02 limit is left within 10 km. Approving all 29 costs €2,001 above the limit.",
    "sleeper_berths": "One compartment is left. Three requests for it are open, and a fourth may arrive from Hanna Vogel.",
    "oleg_does_not_know": [
      "Whether Daan wants to decide the 29 identical requests once or one by one.",
      "How much Daan may spend above the limit in one evening."
    ]
  }
};
