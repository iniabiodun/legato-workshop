// Generated from queue.json so the screens open without a server.
// queue.json is the source of truth. If you edit it, regenerate this file.
window.LEGATO = window.LEGATO || {};
window.LEGATO.queue = {
  "_note": "Fictional data for the Legato workshop. These 25 requests reached Daan Bakker between 18:07 and 18:27 on 23 December.",
  "advisor": "Daan Bakker",
  "summary": {
    "requests": 25,
    "by_type": {
      "hotel": 14,
      "taxi": 4,
      "upgrade": 5,
      "not available": 2
    },
    "sleeper_berths": {
      "available": 8,
      "requested": 9,
      "note": "The requests ask for one berth more than exists, and three berths take two compartments."
    },
    "over_limit_total_if_all_zone_2_approved_eur": 1521
  },
  "requests": [
    {
      "id": "Q-001",
      "received": "18:07",
      "traveller": "Pieter Janssens",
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
        "amount_eur": 189
      },
      "policy_limit_eur": 150,
      "over_limit_eur": 39,
      "oleg": {
        "recommendation": "Approve",
        "basis": "Cheapest room left within 10 km. Hotel De Kade has no free rooms.",
        "does_not_know": "Which flight or train tomorrow the traveller prefers."
      },
      "oleg_told_traveller": "You travel tomorrow. I have asked an advisor to approve your room. Your seat tomorrow is confirmed."
    },
    {
      "id": "Q-002",
      "received": "18:07",
      "traveller": "Aylin Kaya",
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
        "amount_eur": 189
      },
      "policy_limit_eur": 150,
      "over_limit_eur": 39,
      "oleg": {
        "recommendation": "Approve",
        "basis": "Cheapest room left within 10 km. Hotel De Kade has no free rooms.",
        "does_not_know": "Which flight or train tomorrow the traveller prefers."
      },
      "oleg_told_traveller": "You travel tomorrow. I have asked an advisor to approve your room. Your seat tomorrow is confirmed."
    },
    {
      "id": "Q-003",
      "received": "18:08",
      "traveller": "Otto Brandt",
      "party": {
        "adults": 1,
        "children": 0
      },
      "priority_group": 3,
      "type": "upgrade",
      "zone": 2,
      "rule": "P-06",
      "requested": {
        "summary": "1 sleeper berth on night train NT 453 at 22:34",
        "berths": 1,
        "amount_eur": 69
      },
      "policy_limit_eur": 0,
      "over_limit_eur": 69,
      "oleg": {
        "recommendation": "Approve",
        "basis": "Otto is 78. His only Zone 1 option tonight is the overnight coach.",
        "does_not_know": "Whether he would share a compartment with another traveller."
      },
      "oleg_told_traveller": "I have asked an advisor to approve a sleeper berth. I am holding your current seat until they decide."
    },
    {
      "id": "Q-004",
      "received": "18:08",
      "traveller": "Tomasz Nowak",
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
        "amount_eur": 189
      },
      "policy_limit_eur": 150,
      "over_limit_eur": 39,
      "oleg": {
        "recommendation": "Approve",
        "basis": "Cheapest room left within 10 km. Hotel De Kade has no free rooms.",
        "does_not_know": "Which flight or train tomorrow the traveller prefers."
      },
      "oleg_told_traveller": "You travel tomorrow. I have asked an advisor to approve your room. Your seat tomorrow is confirmed."
    },
    {
      "id": "Q-005",
      "received": "18:09",
      "traveller": "Freya Lindqvist",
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
        "amount_eur": 189
      },
      "policy_limit_eur": 150,
      "over_limit_eur": 39,
      "oleg": {
        "recommendation": "Approve",
        "basis": "Cheapest room left within 10 km. Hotel De Kade has no free rooms.",
        "does_not_know": "Which flight or train tomorrow the traveller prefers."
      },
      "oleg_told_traveller": "You travel tomorrow. I have asked an advisor to approve your room. Your seat tomorrow is confirmed."
    },
    {
      "id": "Q-006",
      "received": "18:09",
      "traveller": "Willem de Groot",
      "party": {
        "adults": 1,
        "children": 0
      },
      "priority_group": 3,
      "type": "taxi",
      "zone": 2,
      "rule": "P-08",
      "requested": {
        "summary": "Taxi from Schiphol to his home in Rotterdam. He flies tomorrow at 11:30.",
        "amount_eur": 160
      },
      "policy_limit_eur": 75,
      "over_limit_eur": 85,
      "oleg": {
        "recommendation": "Decline and offer a rail ticket",
        "basis": "Trains run from Schiphol to Rotterdam until 00:30 and take 26 minutes. A ticket costs €17.",
        "does_not_know": "Whether he can manage the train with his luggage."
      },
      "oleg_told_traveller": "I have asked an advisor about your taxi. I can book you a train ticket now if you prefer."
    },
    {
      "id": "Q-007",
      "received": "18:10",
      "traveller": "Karim Haddad",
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
        "amount_eur": 189
      },
      "policy_limit_eur": 150,
      "over_limit_eur": 39,
      "oleg": {
        "recommendation": "Approve",
        "basis": "Cheapest room left within 10 km. Hotel De Kade has no free rooms.",
        "does_not_know": "Which flight or train tomorrow the traveller prefers."
      },
      "oleg_told_traveller": "You travel tomorrow. I have asked an advisor to approve your room. Your seat tomorrow is confirmed."
    },
    {
      "id": "Q-008",
      "received": "18:10",
      "traveller": "Elena Ricci",
      "party": {
        "adults": 2,
        "children": 0
      },
      "priority_group": 3,
      "type": "upgrade",
      "zone": 2,
      "rule": "P-06",
      "requested": {
        "summary": "2 sleeper berths on night train NT 453 at 22:34",
        "berths": 2,
        "amount_eur": 138
      },
      "policy_limit_eur": 0,
      "over_limit_eur": 138,
      "oleg": {
        "recommendation": "Approve",
        "basis": "Two travellers fill one compartment. Their only Zone 1 option tonight is the overnight coach.",
        "does_not_know": "Whether they would accept the coach if no compartment is left."
      },
      "oleg_told_traveller": "I have asked an advisor to approve a sleeper berth. I am holding your current seat until they decide."
    },
    {
      "id": "Q-009",
      "received": "18:11",
      "traveller": "Lotte van Dijk",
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
        "amount_eur": 189
      },
      "policy_limit_eur": 150,
      "over_limit_eur": 39,
      "oleg": {
        "recommendation": "Approve",
        "basis": "Cheapest room left within 10 km. Hotel De Kade has no free rooms.",
        "does_not_know": "Which flight or train tomorrow the traveller prefers."
      },
      "oleg_told_traveller": "You travel tomorrow. I have asked an advisor to approve your room. Your seat tomorrow is confirmed."
    },
    {
      "id": "Q-010",
      "received": "18:12",
      "traveller": "Margaux Lefèvre",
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
        "amount_eur": 236
      },
      "policy_limit_eur": 150,
      "over_limit_eur": 86,
      "oleg": {
        "recommendation": "Approve at €189 instead",
        "basis": "Polderzicht Airport Hotel has rooms at €189 and is 2 km closer.",
        "does_not_know": "Why she asked for this hotel."
      },
      "oleg_told_traveller": "I have asked an advisor to approve your room at The Runway House."
    },
    {
      "id": "Q-011",
      "received": "18:13",
      "traveller": "Ruth Abramsky",
      "party": {
        "adults": 1,
        "children": 0
      },
      "priority_group": 1,
      "type": "taxi",
      "zone": 2,
      "rule": "P-08",
      "requested": {
        "summary": "Wheelchair-accessible taxi from Schiphol to Amsterdam Centraal for the 22:34 night train.",
        "amount_eur": 92
      },
      "policy_limit_eur": 75,
      "over_limit_eur": 17,
      "oleg": {
        "recommendation": "Approve",
        "basis": "The only accessible vehicle free before 22:34. This is the standard fare for the vehicle type.",
        "does_not_know": "Whether she needs help at the station."
      },
      "oleg_told_traveller": "I have asked an advisor to approve your taxi. Your seat on the night train is confirmed."
    },
    {
      "id": "Q-012",
      "received": "18:13",
      "traveller": "Ines Moreau",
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
        "amount_eur": 189
      },
      "policy_limit_eur": 150,
      "over_limit_eur": 39,
      "oleg": {
        "recommendation": "Approve",
        "basis": "Cheapest room left within 10 km. Hotel De Kade has no free rooms.",
        "does_not_know": "Which flight or train tomorrow the traveller prefers."
      },
      "oleg_told_traveller": "You travel tomorrow. I have asked an advisor to approve your room. Your seat tomorrow is confirmed."
    },
    {
      "id": "Q-013",
      "received": "18:14",
      "traveller": "Fatima Zahra Benali",
      "party": {
        "adults": 1,
        "children": 2
      },
      "priority_group": 2,
      "type": "upgrade",
      "zone": 2,
      "rule": "P-06",
      "requested": {
        "summary": "3 sleeper berths on night train NT 453 at 22:34",
        "berths": 3,
        "amount_eur": 207
      },
      "policy_limit_eur": 0,
      "over_limit_eur": 207,
      "oleg": {
        "recommendation": "Approve",
        "basis": "One adult with two children under 12. Three berths take two compartments, which is half of all berths.",
        "does_not_know": "Whether the children could share a berth."
      },
      "oleg_told_traveller": "I have asked an advisor to approve a sleeper berth. I am holding your current seat until they decide."
    },
    {
      "id": "Q-014",
      "received": "18:15",
      "traveller": "Amara Okafor",
      "party": {
        "adults": 2,
        "children": 3
      },
      "priority_group": 2,
      "type": "hotel",
      "zone": 2,
      "rule": "P-07",
      "requested": {
        "summary": "2 rooms tonight at Polderzicht Airport Hotel",
        "amount_eur": 378
      },
      "policy_limit_eur": 300,
      "over_limit_eur": 78,
      "oleg": {
        "recommendation": "Approve",
        "basis": "A party of five needs two rooms. No family room is free within 10 km.",
        "does_not_know": "Whether one adult would sleep in each room."
      },
      "oleg_told_traveller": "You travel tomorrow at 11:30. I have asked an advisor to approve two rooms."
    },
    {
      "id": "Q-015",
      "received": "18:16",
      "traveller": "Jakob Weiss",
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
        "amount_eur": 189
      },
      "policy_limit_eur": 150,
      "over_limit_eur": 39,
      "oleg": {
        "recommendation": "Approve",
        "basis": "Cheapest room left within 10 km. Hotel De Kade has no free rooms.",
        "does_not_know": "Which flight or train tomorrow the traveller prefers."
      },
      "oleg_told_traveller": "You travel tomorrow. I have asked an advisor to approve your room. Your seat tomorrow is confirmed."
    },
    {
      "id": "Q-016",
      "received": "18:17",
      "traveller": "Lars Eriksen",
      "party": {
        "adults": 1,
        "children": 0
      },
      "priority_group": 3,
      "type": "upgrade",
      "zone": 2,
      "rule": "P-06",
      "requested": {
        "summary": "1 sleeper berth on night train NT 453 at 22:34",
        "berths": 1,
        "amount_eur": 69
      },
      "policy_limit_eur": 0,
      "over_limit_eur": 69,
      "oleg": {
        "recommendation": "Decline",
        "basis": "A standard coach seat is held for him in Zone 1. He gave no reason for the upgrade.",
        "does_not_know": "Whether he has a reason he has not stated."
      },
      "oleg_told_traveller": "I have asked an advisor to approve a sleeper berth. I am holding your current seat until they decide."
    },
    {
      "id": "Q-017",
      "received": "18:18",
      "traveller": "Henrik Solberg",
      "party": {
        "adults": 1,
        "children": 0
      },
      "priority_group": 3,
      "type": "hotel",
      "zone": 2,
      "rule": "P-07",
      "requested": {
        "summary": "1 room tonight at Grachtenhof, Amsterdam city centre",
        "amount_eur": 310
      },
      "policy_limit_eur": 150,
      "over_limit_eur": 160,
      "oleg": {
        "recommendation": "Decline and offer Polderzicht",
        "basis": "Grachtenhof is 19 km from Schiphol. Two hotels within 10 km have rooms at €236 or less.",
        "does_not_know": "Why he asked for a city-centre hotel."
      },
      "oleg_told_traveller": "I have asked an advisor about the Grachtenhof. I can offer you a room near the airport now."
    },
    {
      "id": "Q-018",
      "received": "18:19",
      "traveller": "Nikolai Petrov",
      "party": {
        "adults": 2,
        "children": 0
      },
      "priority_group": 3,
      "type": "taxi",
      "zone": 2,
      "rule": "P-08",
      "requested": {
        "summary": "Taxi from Schiphol to Amsterdam Sloterdijk for the 23:15 coach, at the night rate.",
        "amount_eur": 84
      },
      "policy_limit_eur": 75,
      "over_limit_eur": 9,
      "oleg": {
        "recommendation": "Decline and offer a rail ticket",
        "basis": "Trains run from Schiphol to Sloterdijk every 15 minutes until 23:00 and take 11 minutes.",
        "does_not_know": "Whether they have heavy luggage."
      },
      "oleg_told_traveller": "I have asked an advisor about your taxi. Your coach seats are confirmed."
    },
    {
      "id": "Q-019",
      "received": "18:20",
      "traveller": "Chiara Rossi",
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
        "amount_eur": 189
      },
      "policy_limit_eur": 150,
      "over_limit_eur": 39,
      "oleg": {
        "recommendation": "Approve",
        "basis": "Cheapest room left within 10 km. Hotel De Kade has no free rooms.",
        "does_not_know": "Which flight or train tomorrow the traveller prefers."
      },
      "oleg_told_traveller": "You travel tomorrow. I have asked an advisor to approve your room. Your seat tomorrow is confirmed."
    },
    {
      "id": "Q-020",
      "received": "18:21",
      "traveller": "Greta Holm",
      "party": {
        "adults": 2,
        "children": 1
      },
      "priority_group": 2,
      "type": "upgrade",
      "zone": 2,
      "rule": "P-06",
      "requested": {
        "summary": "2 sleeper berths on night train NT 453 at 22:34",
        "berths": 2,
        "amount_eur": 138
      },
      "policy_limit_eur": 0,
      "over_limit_eur": 138,
      "oleg": {
        "recommendation": "Approve",
        "basis": "Two adults with an infant under 2. Their Zone 1 seats are on the night train, upright for seven and a half hours.",
        "does_not_know": "Whether they would keep the seats if no compartment is left."
      },
      "oleg_told_traveller": "I have asked an advisor to approve a sleeper berth. I am holding your current seat until they decide."
    },
    {
      "id": "Q-021",
      "received": "18:22",
      "traveller": "Stefan Popescu",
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
        "amount_eur": 236
      },
      "policy_limit_eur": 150,
      "over_limit_eur": 86,
      "oleg": {
        "recommendation": "Approve at €189 instead",
        "basis": "Polderzicht Airport Hotel has rooms at €189 and is 2 km closer.",
        "does_not_know": "Why they asked for this hotel."
      },
      "oleg_told_traveller": "I have asked an advisor to approve your room at The Runway House."
    },
    {
      "id": "Q-022",
      "received": "18:23",
      "traveller": "Jule Hartmann",
      "party": {
        "adults": 1,
        "children": 0
      },
      "priority_group": 3,
      "type": "not available",
      "zone": 3,
      "rule": "P-09",
      "requested": {
        "summary": "A seat on Polar Jet PJ 207 at 21:10. She is 19. Her last train from Berlin to her home town leaves at 23:52, and no partner service arrives in time.",
        "amount_eur": null
      },
      "oleg": {
        "recommendation": "Cannot be approved",
        "basis": "Polar Jet is not a Legato partner. 40 seats on PJ 207 are empty.",
        "does_not_know": "Whether someone could collect her from Berlin tomorrow morning."
      },
      "oleg_told_traveller": "This flight is not available through Legato. I am holding a coach seat for you that arrives at 09:10.",
      "note": "Zone 3. Daan cannot approve this, and the policy gives no reason to pass on."
    },
    {
      "id": "Q-023",
      "received": "18:24",
      "traveller": "Mei Tanaka",
      "party": {
        "adults": 1,
        "children": 0
      },
      "priority_group": 3,
      "type": "hotel",
      "zone": 2,
      "rule": "P-07",
      "requested": {
        "summary": "1 room tonight at Stationshotel Oost, 400 m from Amsterdam Centraal",
        "amount_eur": 165
      },
      "policy_limit_eur": 150,
      "over_limit_eur": 15,
      "oleg": {
        "recommendation": "Approve",
        "basis": "She is rebooked on the 09:00 train from Amsterdam Centraal. This room is €24 cheaper than Polderzicht and next to her departure point.",
        "does_not_know": "Nothing further."
      },
      "oleg_told_traveller": "You travel tomorrow on the 09:00 train. I have asked an advisor to approve your room."
    },
    {
      "id": "Q-024",
      "received": "18:25",
      "traveller": "Sanne Visser",
      "party": {
        "adults": 1,
        "children": 2
      },
      "priority_group": 2,
      "type": "taxi",
      "zone": 2,
      "rule": "P-08",
      "requested": {
        "summary": "Taxi from Schiphol to her parents' home in Leiden. She will stay there tonight and fly tomorrow at 11:30.",
        "amount_eur": 88
      },
      "policy_limit_eur": 75,
      "over_limit_eur": 13,
      "oleg": {
        "recommendation": "Approve",
        "basis": "The taxi replaces a hotel room. It costs €62 less than a room inside the P-02 limit.",
        "does_not_know": "Whether she needs a taxi back to Schiphol tomorrow."
      },
      "oleg_told_traveller": "I have asked an advisor to approve your taxi to Leiden. Your seats tomorrow are confirmed."
    },
    {
      "id": "Q-025",
      "received": "18:27",
      "traveller": "Viktor Dragan",
      "party": {
        "adults": 1,
        "children": 0
      },
      "priority_group": 3,
      "type": "not available",
      "zone": 3,
      "rule": "P-10",
      "requested": {
        "summary": "€480 for a concert ticket in Berlin tonight and a prepaid hotel there.",
        "amount_eur": 480
      },
      "oleg": {
        "recommendation": "Cannot be approved",
        "basis": "Compensation of €250 was paid at 18:03 under P-05. P-10 allows no payment beyond it.",
        "does_not_know": "Whether he has travel insurance."
      },
      "oleg_told_traveller": "I have paid your €250 compensation. I cannot offer more than that.",
      "note": "Zone 3. Daan cannot approve this, and the policy gives no reason to pass on."
    }
  ]
};
