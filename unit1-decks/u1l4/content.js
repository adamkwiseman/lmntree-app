export default {
 "data": {
  "title": "The Washroom",
  "unit": 1,
  "lesson": 4,
  "decks": [
   {
    "title": "Things I see",
    "cover": "water",
    "links": [
     "things",
     "find"
    ],
    "cards": [
     {
      "id": "D1.1",
      "key": "bathroom",
      "art": "s01"
     },
     {
      "id": "D1.2",
      "key": "door",
      "art": "s02"
     },
     {
      "id": "D1.3",
      "key": "sink",
      "art": "s03"
     },
     {
      "id": "D1.4",
      "key": "water",
      "art": "s05"
     },
     {
      "id": "D1.5",
      "key": "hands",
      "art": "s16"
     },
     {
      "id": "D1.6",
      "key": "garbage",
      "art": "s04"
     }
    ]
   },
   {
    "title": "Ask Mom",
    "cover": "yes",
    "links": [
     "reply",
     "build"
    ],
    "cards": [
     {
      "id": "D2.1",
      "key": "can",
      "art": "s15"
     },
     {
      "id": "D2.2",
      "key": "yes",
      "art": "s13"
     },
     {
      "id": "D2.3",
      "key": "where",
      "art": "s15"
     },
     {
      "id": "D2.4",
      "key": "back",
      "art": "s24"
     },
     {
      "id": "D2.5",
      "key": "bathQ",
      "art": "s14"
     }
    ]
   },
   {
    "title": "The door",
    "cover": "latch",
    "links": [
     "actions",
     "build"
    ],
    "cards": [
     {
      "id": "D3.1",
      "key": "close",
      "art": "s10"
     },
     {
      "id": "D3.2",
      "key": "closeIt",
      "art": "s10"
     },
     {
      "id": "D3.3",
      "key": "lock",
      "art": "s11"
     },
     {
      "id": "D3.4",
      "key": "lockIt",
      "art": "s11"
     },
     {
      "id": "D3.5",
      "key": "open",
      "art": "s12"
     },
     {
      "id": "D3.6",
      "key": "openIt",
      "art": "s12"
     }
    ]
   },
   {
    "title": "At the sink",
    "cover": "press",
    "links": [
     "actions",
     "find"
    ],
    "cards": [
     {
      "id": "D4.1",
      "key": "press",
      "art": "s18"
     },
     {
      "id": "D4.2",
      "key": "on",
      "art": "s19"
     },
     {
      "id": "D4.3",
      "key": "wash",
      "art": "wash"
     },
     {
      "id": "D4.4",
      "key": "whereBin",
      "art": "bin"
     },
     {
      "id": "D4.5",
      "key": "here",
      "art": "bin"
     },
     {
      "id": "D4.6",
      "key": "put",
      "art": "s20"
     }
    ]
   },
   {
    "title": "First and then",
    "cover": "wash",
    "links": [
     "gap",
     "actions"
    ],
    "cards": [
     {
      "id": "D5.1",
      "key": "firstClose",
      "art": "s10"
     },
     {
      "id": "D5.2",
      "key": "thenLock",
      "art": "s11"
     },
     {
      "id": "D5.3",
      "key": "firstWash",
      "art": "wash"
     },
     {
      "id": "D5.4",
      "key": "thenDry",
      "art": "dry"
     },
     {
      "id": "D5.5",
      "key": "imDone",
      "art": "s21"
     }
    ]
   },
   {
    "title": "Back at my seat",
    "cover": "yasmin",
    "links": [
     "reply",
     "build"
    ],
    "cards": [
     {
      "id": "D6.1",
      "key": "wait",
      "art": "s25"
     },
     {
      "id": "D6.2",
      "key": "return",
      "art": "s09"
     },
     {
      "id": "D6.3",
      "key": "game",
      "art": "yasmin"
     },
     {
      "id": "D6.4",
      "key": "tomorrow",
      "art": "tired"
     },
     {
      "id": "D6.5",
      "key": "tired",
      "art": "s06"
     },
     {
      "id": "D6.6",
      "key": "imTired",
      "art": "s22"
     }
    ]
   }
  ],
  "activities": [
   {
    "id": "things",
    "title": "Choose the picture",
    "type": "picture",
    "cover": "walk",
    "dir": "findDir",
    "rounds": [
     {
      "q": "door",
      "answer": "door",
      "choices": [
       "door",
       "garbage",
       "sink"
      ],
      "id": "things.1"
     },
     {
      "q": "sink",
      "answer": "sink",
      "choices": [
       "sink",
       "hands",
       "door"
      ],
      "id": "things.2"
     },
     {
      "q": "garbage",
      "answer": "garbage",
      "choices": [
       "garbage",
       "door",
       "water"
      ],
      "id": "things.3"
     },
     {
      "q": "hands",
      "answer": "hands",
      "choices": [
       "hands",
       "bathroom",
       "sink"
      ],
      "id": "things.4"
     }
    ],
    "examples": [],
    "demo": "s03"
   },
   {
    "id": "actions",
    "title": "Choose the action",
    "type": "picture",
    "cover": "latch",
    "dir": "findDir",
    "rounds": [
     {
      "q": "close",
      "answer": "close",
      "choices": [
       "close",
       "wash",
       "open"
      ],
      "id": "actions.1"
     },
     {
      "q": "lock",
      "answer": "lock",
      "choices": [
       "lock",
       "press",
       "open"
      ],
      "id": "actions.2"
     },
     {
      "q": "wash",
      "answer": "wash",
      "choices": [
       "wash",
       "lock",
       "open"
      ],
      "id": "actions.3"
     },
     {
      "q": "on",
      "answer": "on",
      "choices": [
       "on",
       "put",
       "open"
      ],
      "id": "actions.4"
     },
     {
      "q": "open",
      "answer": "open",
      "choices": [
       "open",
       "lock",
       "wash"
      ],
      "id": "actions.5"
     }
    ],
    "examples": [],
    "demo": "s11"
   },
   {
    "id": "find",
    "title": "Find it in the washroom",
    "type": "find",
    "cover": "fScene",
    "demo": "fScene",
    "dir": "findDir",
    "examples": [],
    "rounds": [
     {
      "q": "sink",
      "answer": "sink",
      "art": "fScene",
      "id": "find.1"
     },
     {
      "q": "door",
      "answer": "door",
      "art": "fScene",
      "id": "find.2"
     },
     {
      "q": "garbage",
      "answer": "garbage",
      "art": "fScene",
      "id": "find.3"
     },
     {
      "q": "water",
      "answer": "water",
      "art": "fScene",
      "id": "find.4"
     },
     {
      "q": "findAhmed",
      "answer": "findAhmed",
      "art": "fScene",
      "id": "find.5"
     }
    ]
   },
   {
    "id": "reply",
    "title": "Ask and answer",
    "type": "reply",
    "cover": "yes",
    "dir": "replyDir",
    "rounds": [
     {
      "q": "where",
      "choices": [
       "back",
       "yes"
      ],
      "answer": "back",
      "art": "s15",
      "id": "reply.1"
     },
     {
      "q": "can",
      "choices": [
       "yes",
       "here"
      ],
      "answer": "yes",
      "art": "s15",
      "id": "reply.2"
     },
     {
      "q": "game",
      "choices": [
       "tomorrow",
       "back"
      ],
      "answer": "tomorrow",
      "art": "yasmin",
      "id": "reply.3"
     },
     {
      "q": "whereBin",
      "choices": [
       "here",
       "yes"
      ],
      "answer": "here",
      "art": "bin",
      "id": "reply.4"
     }
    ],
    "examples": [
     "can",
     "yes",
     "where",
     "back"
    ],
    "demo": "s15"
   },
   {
    "id": "gap",
    "title": "Missing word",
    "type": "gap",
    "cover": "dry",
    "dir": "gapDir",
    "rounds": [
     {
      "full": "can",
      "art": "s15",
      "blank": 2,
      "choices": [
       "w-go",
       "w-wash",
       "w-lock"
      ],
      "answer": "w-go",
      "parts": [
       "lead",
       "tail"
      ],
      "context": "",
      "id": "gap.1"
     },
     {
      "full": "thenLock",
      "art": "s11",
      "blank": 2,
      "choices": [
       "w-lock",
       "w-wash",
       "w-dry"
      ],
      "answer": "w-lock",
      "parts": [
       "preLock",
       "postLock"
      ],
      "context": "",
      "id": "gap.2"
     },
     {
      "full": "thenDry",
      "art": "dry",
      "blank": 2,
      "choices": [
       "w-dry",
       "w-open",
       "w-lock"
      ],
      "answer": "w-dry",
      "parts": [
       "preDry",
       "postDry"
      ],
      "context": "",
      "id": "gap.3"
     },
     {
      "full": "wash",
      "art": "wash",
      "blank": 0,
      "choices": [
       "w-wash",
       "w-lock",
       "w-open"
      ],
      "answer": "w-wash",
      "parts": [
       "",
       "hands"
      ],
      "context": "",
      "id": "gap.4"
     }
    ],
    "examples": [],
    "demo": "s27"
   },
   {
    "id": "build",
    "title": "Sentence Builder",
    "type": "builder",
    "cover": "ask",
    "dir": "buildDir",
    "rounds": [
     {
      "full": "wait",
      "art": "s25",
      "tokens": [
       "w-please",
       "w-wait"
      ],
      "id": "build.1"
     },
     {
      "full": "wash",
      "art": "wash",
      "tokens": [
       "w-wash",
       "w-your",
       "w-hands"
      ],
      "id": "build.2"
     },
     {
      "full": "back",
      "art": "s24",
      "tokens": [
       "w-its",
       "w-at",
       "w-the",
       "w-back"
      ],
      "id": "build.3"
     },
     {
      "full": "yes",
      "art": "s13",
      "tokens": [
       "w-yes",
       "w-you",
       "w-can"
      ],
      "id": "build.4"
     },
     {
      "full": "where",
      "art": "s15",
      "tokens": [
       "w-wheres",
       "w-the",
       "w-washroom"
      ],
      "id": "build.5"
     },
     {
      "full": "can",
      "art": "s15",
      "tokens": [
       "w-can",
       "w-i",
       "w-go",
       "w-to",
       "w-the",
       "w-washroom"
      ],
      "id": "build.6"
     }
    ],
    "examples": [],
    "demo": "s17"
   }
  ],
  "scene": {
   "bathroom": "s01",
   "door": "s02",
   "sink": "s03",
   "garbage": "s04",
   "water": "s05",
   "tired": "s06",
   "hands": "s16",
   "can": "s15",
   "yes": "s13",
   "where": "s15",
   "back": "s24",
   "wait": "s25",
   "bathQ": "s14",
   "close": "s10",
   "closeIt": "s10",
   "lock": "s11",
   "lockIt": "s11",
   "open": "s12",
   "openIt": "s12",
   "press": "s18",
   "on": "s19",
   "wash": "wash",
   "whereBin": "bin",
   "here": "bin",
   "put": "s20",
   "firstClose": "s10",
   "thenLock": "s11",
   "firstWash": "wash",
   "thenDry": "dry",
   "imDone": "s21",
   "return": "s09",
   "game": "yasmin",
   "tomorrow": "tired",
   "imTired": "s22"
  },
  "spots": [
   [
    "door",
    10,
    56,
    "the door"
   ],
   [
    "findAhmed",
    36,
    52,
    "Ahmed"
   ],
   [
    "water",
    62.2,
    50,
    "water"
   ],
   [
    "sink",
    70,
    78,
    "the sink"
   ],
   [
    "garbage",
    89,
    61,
    "garbage"
   ]
  ],
  "clips": [
   {
    "id": "L4-001",
    "key": "pick",
    "text": "Pick a deck.",
    "role": "Ms. Jackson",
    "onsets": [
     "p",
     "a",
     "d"
    ]
   },
   {
    "id": "L4-002",
    "key": "say",
    "text": "Listen and say it.",
    "role": "Ms. Jackson",
    "onsets": [
     "l",
     "a",
     "s",
     "i"
    ]
   },
   {
    "id": "L4-003",
    "key": "choose",
    "text": "Pick an activity.",
    "role": "Ms. Jackson",
    "onsets": [
     "p",
     "a",
     "a"
    ]
   },
   {
    "id": "L4-004",
    "key": "findDir",
    "text": "Find it in the picture.",
    "role": "Ms. Jackson",
    "onsets": [
     "f",
     "i",
     "i",
     "th",
     "p"
    ]
   },
   {
    "id": "L4-005",
    "key": "replyDir",
    "text": "Choose a reply.",
    "role": "Ms. Jackson",
    "onsets": [
     "ch",
     "a",
     "r"
    ]
   },
   {
    "id": "L4-006",
    "key": "gapDir",
    "text": "Fill in the missing word.",
    "role": "Ms. Jackson",
    "onsets": [
     "f",
     "i",
     "th",
     "m",
     "w"
    ]
   },
   {
    "id": "L4-007",
    "key": "buildDir",
    "text": "Put the words in order.",
    "role": "Ms. Jackson",
    "onsets": [
     "p",
     "th",
     "w",
     "i",
     "o"
    ]
   },
   {
    "id": "L4-008",
    "key": "again",
    "text": "Try again.",
    "role": "Ms. Jackson",
    "onsets": [
     "tr",
     "a"
    ]
   },
   {
    "id": "L4-009",
    "key": "good",
    "text": "That’s right!",
    "role": "Ms. Jackson",
    "onsets": [
     "th",
     "r"
    ]
   },
   {
    "id": "L4-010",
    "key": "done",
    "text": "Great work!",
    "role": "Ms. Jackson",
    "onsets": [
     "gr",
     "w"
    ]
   },
   {
    "id": "L4-011",
    "key": "bathroom",
    "text": "the bathroom",
    "role": "Ms. Lee",
    "onsets": [
     "th",
     "b"
    ]
   },
   {
    "id": "L4-012",
    "key": "door",
    "text": "the door",
    "role": "Ms. Lee",
    "onsets": [
     "th",
     "d"
    ]
   },
   {
    "id": "L4-013",
    "key": "sink",
    "text": "the sink",
    "role": "Ms. Lee",
    "onsets": [
     "th",
     "s"
    ]
   },
   {
    "id": "L4-014",
    "key": "garbage",
    "text": "garbage",
    "role": "Ms. Lee",
    "onsets": [
     "g"
    ]
   },
   {
    "id": "L4-015",
    "key": "water",
    "text": "water",
    "role": "Ms. Lee",
    "onsets": [
     "w"
    ]
   },
   {
    "id": "L4-016",
    "key": "tired",
    "text": "tired",
    "role": "Ms. Lee",
    "onsets": [
     "t"
    ]
   },
   {
    "id": "L4-017",
    "key": "hands",
    "text": "your hands",
    "role": "Ms. Lee",
    "onsets": [
     "y",
     "h"
    ]
   },
   {
    "id": "L4-018",
    "key": "can",
    "text": "Can I go to the washroom?",
    "role": "Ahmed",
    "onsets": [
     "c",
     "i",
     "g",
     "t",
     "th",
     "w"
    ]
   },
   {
    "id": "L4-019",
    "key": "yes",
    "text": "Yes, you can.",
    "role": "Mom",
    "onsets": [
     "y",
     "y",
     "c"
    ]
   },
   {
    "id": "L4-020",
    "key": "where",
    "text": "Where’s the washroom?",
    "role": "Ahmed",
    "onsets": [
     "wh",
     "th",
     "w"
    ]
   },
   {
    "id": "L4-021",
    "key": "back",
    "text": "It’s at the back.",
    "role": "Mom",
    "onsets": [
     "i",
     "a",
     "th",
     "b"
    ]
   },
   {
    "id": "L4-022",
    "key": "wait",
    "text": "Please wait.",
    "role": "Marcela - Positive",
    "onsets": [
     "pl",
     "w"
    ]
   },
   {
    "id": "L4-023",
    "key": "bathQ",
    "text": "Can I go to the bathroom?",
    "role": "Ahmed",
    "onsets": [
     "c",
     "i",
     "g",
     "t",
     "th",
     "b"
    ]
   },
   {
    "id": "L4-024",
    "key": "close",
    "text": "Close the door.",
    "role": "Ms. Lee",
    "onsets": [
     "cl",
     "th",
     "d"
    ]
   },
   {
    "id": "L4-025",
    "key": "closeIt",
    "text": "Close it.",
    "role": "Ms. Lee",
    "onsets": [
     "cl",
     "i"
    ]
   },
   {
    "id": "L4-026",
    "key": "lock",
    "text": "Lock the door.",
    "role": "Ms. Lee",
    "onsets": [
     "l",
     "th",
     "d"
    ]
   },
   {
    "id": "L4-027",
    "key": "lockIt",
    "text": "Lock it.",
    "role": "Ms. Lee",
    "onsets": [
     "l",
     "i"
    ]
   },
   {
    "id": "L4-028",
    "key": "open",
    "text": "Open the door.",
    "role": "Ms. Lee",
    "onsets": [
     "o",
     "th",
     "d"
    ]
   },
   {
    "id": "L4-029",
    "key": "openIt",
    "text": "Open it.",
    "role": "Ms. Lee",
    "onsets": [
     "o",
     "i"
    ]
   },
   {
    "id": "L4-030",
    "key": "press",
    "text": "Press here.",
    "role": "Ms. Lee",
    "onsets": [
     "pr",
     "h"
    ]
   },
   {
    "id": "L4-031",
    "key": "on",
    "text": "Turn on the water.",
    "role": "Ms. Lee",
    "onsets": [
     "t",
     "o",
     "th",
     "w"
    ]
   },
   {
    "id": "L4-032",
    "key": "wash",
    "text": "Wash your hands.",
    "role": "Ms. Lee",
    "onsets": [
     "w",
     "y",
     "h"
    ]
   },
   {
    "id": "L4-033",
    "key": "whereBin",
    "text": "Where’s the garbage?",
    "role": "Ahmed",
    "onsets": [
     "wh",
     "th",
     "g"
    ]
   },
   {
    "id": "L4-034",
    "key": "here",
    "text": "Here it is.",
    "role": "Ahmed",
    "onsets": [
     "h",
     "i",
     "i"
    ]
   },
   {
    "id": "L4-035",
    "key": "put",
    "text": "Put the garbage here.",
    "role": "Ms. Lee",
    "onsets": [
     "p",
     "th",
     "g",
     "h"
    ]
   },
   {
    "id": "L4-036",
    "key": "firstClose",
    "text": "First, I close the door.",
    "role": "Ahmed",
    "onsets": [
     "f",
     "i",
     "cl",
     "th",
     "d"
    ]
   },
   {
    "id": "L4-037",
    "key": "thenLock",
    "text": "Then, I lock it.",
    "role": "Ahmed",
    "onsets": [
     "th",
     "i",
     "l",
     "i"
    ]
   },
   {
    "id": "L4-038",
    "key": "firstWash",
    "text": "First, I wash my hands.",
    "role": "Ahmed",
    "onsets": [
     "f",
     "i",
     "w",
     "m",
     "h"
    ]
   },
   {
    "id": "L4-039",
    "key": "thenDry",
    "text": "Then, I dry my hands.",
    "role": "Ahmed",
    "onsets": [
     "th",
     "i",
     "dr",
     "m",
     "h"
    ]
   },
   {
    "id": "L4-040",
    "key": "imDone",
    "text": "I’m finished.",
    "role": "Adam",
    "onsets": [
     "i",
     "f"
    ]
   },
   {
    "id": "L4-041",
    "key": "return",
    "text": "Go back.",
    "role": "Mom",
    "onsets": [
     "g",
     "b"
    ]
   },
   {
    "id": "L4-042",
    "key": "game",
    "text": "One more game?",
    "role": "Yasmin",
    "onsets": [
     "o",
     "m",
     "g"
    ]
   },
   {
    "id": "L4-043",
    "key": "tomorrow",
    "text": "Maybe tomorrow.",
    "role": "Ahmed",
    "onsets": [
     "m",
     "t"
    ]
   },
   {
    "id": "L4-044",
    "key": "imTired",
    "text": "I’m tired.",
    "role": "Adam",
    "onsets": [
     "i",
     "t"
    ]
   },
   {
    "id": "L4-045",
    "key": "lead",
    "text": "Can I",
    "role": "Ms. Randall",
    "onsets": [
     "c",
     "i"
    ]
   },
   {
    "id": "L4-046",
    "key": "tail",
    "text": "to the washroom?",
    "role": "Adam",
    "onsets": [
     "t",
     "th",
     "w"
    ]
   },
   {
    "id": "L4-047",
    "key": "preLock",
    "text": "Then, I",
    "role": "Adam",
    "onsets": [
     "th",
     "i"
    ]
   },
   {
    "id": "L4-048",
    "key": "postLock",
    "text": "it.",
    "role": "Adam",
    "onsets": [
     "i"
    ]
   },
   {
    "id": "L4-049",
    "key": "preDry",
    "text": "Then, I",
    "role": "Adam",
    "onsets": [
     "th",
     "i"
    ]
   },
   {
    "id": "L4-050",
    "key": "postDry",
    "text": "my hands.",
    "role": "Adam",
    "onsets": [
     "m",
     "h"
    ]
   },
   {
    "id": "L4-051",
    "key": "w-go",
    "text": "go",
    "role": "Adam",
    "onsets": [
     "g"
    ]
   },
   {
    "id": "L4-052",
    "key": "w-wash",
    "text": "wash",
    "role": "Adam",
    "onsets": [
     "w"
    ]
   },
   {
    "id": "L4-053",
    "key": "w-lock",
    "text": "lock",
    "role": "Adam",
    "onsets": [
     "l"
    ]
   },
   {
    "id": "L4-054",
    "key": "w-dry",
    "text": "dry",
    "role": "Adam",
    "onsets": [
     "dr"
    ]
   },
   {
    "id": "L4-055",
    "key": "w-open",
    "text": "open",
    "role": "Adam",
    "onsets": [
     "o"
    ]
   },
   {
    "id": "L4-056",
    "key": "w-please",
    "text": "Please",
    "role": "Mr. Pak",
    "onsets": [
     "pl"
    ]
   },
   {
    "id": "L4-057",
    "key": "w-wait",
    "text": "wait",
    "role": "Adam",
    "onsets": [
     "w"
    ]
   },
   {
    "id": "L4-058",
    "key": "w-your",
    "text": "your",
    "role": "Ms. Jackson",
    "onsets": [
     "y"
    ]
   },
   {
    "id": "L4-059",
    "key": "w-hands",
    "text": "hands",
    "role": "Adam",
    "onsets": [
     "h"
    ]
   },
   {
    "id": "L4-060",
    "key": "w-its",
    "text": "It’s",
    "role": "Adam",
    "onsets": [
     "i"
    ]
   },
   {
    "id": "L4-061",
    "key": "w-at",
    "text": "at",
    "role": "Adam",
    "onsets": [
     "a"
    ]
   },
   {
    "id": "L4-062",
    "key": "w-the",
    "text": "the",
    "role": "Ms. Jackson",
    "onsets": [
     "th"
    ]
   },
   {
    "id": "L4-063",
    "key": "w-back",
    "text": "back",
    "role": "Adam",
    "onsets": [
     "b"
    ]
   },
   {
    "id": "L4-064",
    "key": "w-yes",
    "text": "Yes",
    "role": "Adam",
    "onsets": [
     "y"
    ]
   },
   {
    "id": "L4-065",
    "key": "w-you",
    "text": "you",
    "role": "Mr. Pak",
    "onsets": [
     "y"
    ]
   },
   {
    "id": "L4-066",
    "key": "w-can",
    "text": "can",
    "role": "Mr. Pak",
    "onsets": [
     "c"
    ]
   },
   {
    "id": "L4-067",
    "key": "w-wheres",
    "text": "Where’s",
    "role": "Adam",
    "onsets": [
     "wh"
    ]
   },
   {
    "id": "L4-068",
    "key": "w-washroom",
    "text": "washroom",
    "role": "Adam",
    "onsets": [
     "w"
    ]
   },
   {
    "id": "L4-069",
    "key": "w-i",
    "text": "I",
    "role": "Mr. Pak",
    "onsets": [
     "i"
    ]
   },
   {
    "id": "L4-070",
    "key": "w-to",
    "text": "to",
    "role": "Mr. Pak",
    "onsets": [
     "t"
    ]
   },
   {
    "key": "openBook",
    "text": "Open the book and read it.",
    "role": "Ms. Jackson",
    "id": "U1L04-scene-openBook",
    "onsets": [
     "o",
     "th",
     "b",
     "a",
     "r",
     "i"
    ]
   },
   {
    "key": "paper",
    "text": "Now answer the questions.",
    "role": "Ms. Jackson",
    "id": "U1L04-scene-paper",
    "onsets": [
     "n",
     "a",
     "th",
     "q"
    ]
   },
   {
    "id": "U1L04-scene-storyTitle",
    "key": "storyTitle",
    "text": "Where’s the washroom?",
    "role": "Ahmed",
    "onsets": [
     "wh",
     "th",
     "w"
    ]
   },
   {
    "key": "findAhmed",
    "text": "Find Ahmed.",
    "role": "Ms. Randall",
    "id": "U1L04-scene-findAhmed",
    "onsets": [
     "f",
     "a"
    ]
   }
  ],
  "edition": "scene1",
  "host": "Amara",
  "legacy": {
   "washroom-things": 0,
   "permission": 1,
   "washroom-actions": 2,
   "washroom-order": 4
  },
  "links": {
   "things": [
    "washroom-things",
    1
   ],
   "actions": [
    "washroom-actions",
    1
   ],
   "find": [
    "washroom-things",
    2
   ],
   "reply": [
    "permission",
    1
   ],
   "gap": [
    "washroom-order",
    1
   ],
   "build": [
    "build",
    1
   ]
  },
  "storyArt": [
   "yes",
   "walk",
   "dry"
  ],
  "backgrounds": {
   "things": "walk",
   "actions": "press",
   "find": "fScene",
   "reply": "classroom",
   "gap": "desk-picker-wood",
   "build": "classroom"
  },
  "spotAlt": "Ahmed washes his hands in the airplane washroom. The closed door is on the left, with a sink and waste bin on the right.",
  "pages": [
   {
    "key": "can",
    "art": "f_ask",
    "rail": "s15"
   },
   {
    "key": "yes",
    "art": "f_yes",
    "rail": "s13"
   },
   {
    "key": "where",
    "art": "f_family",
    "rail": "s15"
   },
   {
    "key": "back",
    "art": "f_walk",
    "rail": "s24"
   },
   {
    "key": "firstClose",
    "art": "f_walk",
    "rail": "s10"
   },
   {
    "key": "thenLock",
    "art": "f_latch",
    "rail": "s11"
   },
   {
    "key": "firstWash",
    "art": "f_fScene",
    "rail": "s17"
   },
   {
    "key": "thenDry",
    "art": "f_dry",
    "rail": "s27"
   },
   {
    "key": "imDone",
    "art": "f_exit",
    "rail": "s21"
   }
  ],
  "quiz": [
   {
    "q": "can",
    "stem": "lead",
    "answer": "yes",
    "choices": [
     "yes",
     "back"
    ]
   },
   {
    "q": "where",
    "stem": "w-wheres",
    "answer": "back",
    "choices": [
     "back",
     "yes"
    ]
   }
  ]
 },
 "assets": {
  "desk-picker-wood": "/unit1-decks/u1l3/media/desk-picker-wood.webp",
  "retry": "/unit1-decks/u1l3/media/retry.wav",
  "badge-lesson": "/unit1-decks/u1l3/media/badge-lesson.png",
  "badge-lessons": "/unit1-decks/u1l3/media/badge-lessons.png",
  "sentence-lexend": "/unit1-decks/u1l3/media/sentence-lexend.woff2",
  "badge-units": "/unit1-decks/u1l3/media/badge-units.png",
  "metal-ring": "/unit1-decks/u1l3/media/metal-ring.svg",
  "right": "/unit1-decks/u1l3/media/right.wav",
  "classroom": "/unit1-decks/u1l3/media/classroom.webp",
  "cork-grain": "/unit1-decks/u1l3/media/cork-grain.webp",
  "badge-home-tree": "/unit1-decks/u1l3/media/badge-home-tree.svg",
  "finish": "/unit1-decks/u1l3/media/finish.wav",
  "classroom-whiteboard": "/unit1-decks/u1l3/media/classroom-whiteboard.webp",
  "host": "/unit1-decks/hosts/amara.webp",
  "ask": "/unit1-decks/u1l4/media/ask.jpg",
  "bin": "/unit1-decks/u1l4/media/bin.jpg",
  "dry": "/unit1-decks/u1l4/media/dry.jpg",
  "family": "/unit1-decks/u1l4/media/family.jpg",
  "game": "/unit1-decks/u1l4/media/game.jpg",
  "latch": "/unit1-decks/u1l4/media/latch.jpg",
  "press": "/unit1-decks/u1l4/media/press.jpg",
  "s01": "/unit1-decks/u1l4/media/10401.webp",
  "s02": "/unit1-decks/u1l4/media/10402.webp",
  "s03": "/unit1-decks/u1l4/media/10403.webp",
  "s04": "/unit1-decks/u1l4/media/10404.webp",
  "s05": "/unit1-decks/u1l4/media/10405.webp",
  "s06": "/unit1-decks/u1l4/media/10406.webp",
  "s09": "/unit1-decks/u1l4/media/10409.webp",
  "s10": "/unit1-decks/u1l4/media/10410.webp",
  "s11": "/unit1-decks/u1l4/media/10411.webp",
  "s12": "/unit1-decks/u1l4/media/10412.webp",
  "s13": "/unit1-decks/u1l4/media/10413.webp",
  "s14": "/unit1-decks/u1l4/media/10414.webp",
  "s15": "/unit1-decks/u1l4/media/10415.webp",
  "s16": "/unit1-decks/u1l4/media/10416.webp",
  "s17": "/unit1-decks/u1l4/media/10417.webp",
  "s18": "/unit1-decks/u1l4/media/10418.webp",
  "s19": "/unit1-decks/u1l4/media/10419.webp",
  "s20": "/unit1-decks/u1l4/media/10420.webp",
  "s21": "/unit1-decks/u1l4/media/10421.webp",
  "s22": "/unit1-decks/u1l4/media/10422.webp",
  "s24": "/unit1-decks/u1l4/media/10424.webp",
  "s25": "/unit1-decks/u1l4/media/10425.webp",
  "s27": "/unit1-decks/u1l4/media/10427.webp",
  "tired": "/unit1-decks/u1l4/media/tired.jpg",
  "walk": "/unit1-decks/u1l4/media/walk.jpg",
  "wash": "/unit1-decks/u1l4/media/wash.jpg",
  "water": "/unit1-decks/u1l4/media/water.jpg",
  "yasmin": "/unit1-decks/u1l4/media/yasmin.jpg",
  "yes": "/unit1-decks/u1l4/media/yes.jpg",
  "fScene": "/unit1-decks/arrival/scenes/4.webp?v=scene1",
  "paper": "/unit1-decks/u1l3/media/paper.wav",
  "f_ask": "/unit1-decks/u1l4/media/ask.jpg",
  "f_yes": "/unit1-decks/u1l4/media/yes.jpg",
  "f_family": "/unit1-decks/u1l4/media/family.jpg",
  "f_walk": "/unit1-decks/u1l4/media/walk.jpg",
  "f_latch": "/unit1-decks/u1l4/media/latch.jpg",
  "f_fScene": "/unit1-decks/arrival/scenes/4.webp?v=scene1",
  "f_dry": "/unit1-decks/u1l4/media/dry.jpg",
  "exit": "/unit1-decks/arrival/scenes/exit.jpg?v=scene1",
  "f_exit": "/unit1-decks/arrival/scenes/exit.jpg?v=scene1"
 },
 "models": {
  "L4-001": "/unit1-decks/u1l3/audio/L3-001.mp3",
  "L4-002": "/unit1-decks/u1l3/audio/L3-002.mp3",
  "L4-003": "/unit1-decks/u1l3/audio/L3-003.mp3",
  "L4-004": "/unit1-decks/u1l3/audio/L3-006.mp3",
  "L4-005": "/unit1-decks/u1l3/audio/L3-007.mp3",
  "L4-006": "/unit1-decks/u1l3/audio/L3-008.mp3",
  "L4-007": "/unit1-decks/u1l3/audio/L3-009.mp3",
  "L4-008": "/unit1-decks/u1l3/audio/L3-012.mp3",
  "L4-009": "/unit1-decks/u1l3/audio/L3-013.mp3",
  "L4-010": "/unit1-decks/u1l3/audio/L3-014.mp3",
  "L4-011": "/unit1-decks/u1l4/audio/L4-011.mp3",
  "L4-012": "/unit1-decks/u1l4/audio/L4-012.mp3",
  "L4-013": "/unit1-decks/u1l4/audio/L4-013.mp3",
  "L4-014": "/unit1-decks/u1l4/audio/L4-014.mp3",
  "L4-015": "/unit1-decks/u1l4/audio/L4-015.mp3",
  "L4-016": "/unit1-decks/u1l4/audio/L4-016.mp3",
  "L4-017": "/unit1-decks/u1l4/audio/L4-017.mp3",
  "L4-018": "/unit1-decks/u1l4/audio/L4-018.mp3",
  "L4-019": "/unit1-decks/u1l4/audio/L4-019.mp3",
  "L4-020": "/unit1-decks/u1l4/audio/L4-020.mp3",
  "L4-021": "/unit1-decks/u1l4/audio/L4-021.mp3",
  "L4-022": "/unit1-decks/u1l4/audio/L4-022.mp3",
  "L4-023": "/unit1-decks/u1l4/audio/L4-023.mp3",
  "L4-024": "/unit1-decks/u1l4/audio/L4-024.mp3",
  "L4-025": "/unit1-decks/u1l4/audio/L4-025.mp3",
  "L4-026": "/unit1-decks/u1l4/audio/L4-026.mp3",
  "L4-027": "/unit1-decks/u1l4/audio/L4-027.mp3",
  "L4-028": "/unit1-decks/u1l4/audio/L4-028.mp3",
  "L4-029": "/unit1-decks/u1l4/audio/L4-029.mp3",
  "L4-030": "/unit1-decks/u1l4/audio/L4-030.mp3",
  "L4-031": "/unit1-decks/u1l4/audio/L4-031.mp3",
  "L4-032": "/unit1-decks/u1l4/audio/L4-032.mp3",
  "L4-033": "/unit1-decks/u1l4/audio/L4-033.mp3",
  "L4-034": "/unit1-decks/u1l4/audio/L4-034.mp3",
  "L4-035": "/unit1-decks/u1l4/audio/L4-035.mp3",
  "L4-036": "/unit1-decks/u1l4/audio/L4-036.mp3",
  "L4-037": "/unit1-decks/u1l4/audio/L4-037.mp3",
  "L4-038": "/unit1-decks/u1l4/audio/L4-038.mp3",
  "L4-039": "/unit1-decks/u1l4/audio/L4-039.mp3",
  "L4-040": "/unit1-decks/u1l4/audio/L4-040.mp3",
  "L4-041": "/unit1-decks/u1l4/audio/L4-041.mp3",
  "L4-042": "/unit1-decks/u1l4/audio/L4-042.mp3",
  "L4-043": "/unit1-decks/u1l4/audio/L4-043.mp3",
  "L4-044": "/unit1-decks/u1l4/audio/L4-044.mp3",
  "L4-045": "/unit1-decks/u1l3/audio/L3-047.mp3",
  "L4-046": "/unit1-decks/u1l4/audio/L4-046.mp3",
  "L4-047": "/unit1-decks/u1l4/audio/L4-047.mp3",
  "L4-048": "/unit1-decks/u1l4/audio/L4-048.mp3",
  "L4-049": "/unit1-decks/u1l4/audio/L4-049.mp3",
  "L4-050": "/unit1-decks/u1l4/audio/L4-050.mp3",
  "L4-051": "/unit1-decks/u1l4/audio/L4-051.mp3",
  "L4-052": "/unit1-decks/u1l4/audio/L4-052.mp3",
  "L4-053": "/unit1-decks/u1l4/audio/L4-053.mp3",
  "L4-054": "/unit1-decks/u1l4/audio/L4-054.mp3",
  "L4-055": "/unit1-decks/u1l4/audio/L4-055.mp3",
  "L4-056": "/unit1-decks/u1l3/audio/L3-036.mp3",
  "L4-057": "/unit1-decks/u1l4/audio/L4-057.mp3",
  "L4-058": "/unit1-decks/u1l4/audio/L4-058.mp3",
  "L4-059": "/unit1-decks/u1l4/audio/L4-059.mp3",
  "L4-060": "/unit1-decks/u1l4/audio/L4-060.mp3",
  "L4-061": "/unit1-decks/u1l4/audio/L4-061.mp3",
  "L4-062": "/unit1-decks/u1l4/audio/L4-062.mp3",
  "L4-063": "/unit1-decks/u1l4/audio/L4-063.mp3",
  "L4-064": "/unit1-decks/u1l4/audio/L4-064.mp3",
  "L4-065": "/unit1-decks/u1l3/audio/L3-034.mp3",
  "L4-066": "/unit1-decks/u1l3/audio/L3-043.mp3",
  "L4-067": "/unit1-decks/u1l4/audio/L4-067.mp3",
  "L4-068": "/unit1-decks/u1l4/audio/L4-068.mp3",
  "L4-069": "/unit1-decks/u1l3/audio/L3-044.mp3",
  "L4-070": "/unit1-decks/u1l3/audio/L3-040.mp3",
  "U1L04-scene-openBook": "/unit1-decks/u1l3/audio/L3-010.mp3",
  "U1L04-scene-paper": "/unit1-decks/u1l3/audio/L3-011.mp3",
  "U1L04-scene-storyTitle": "/unit1-decks/u1l4/audio/L4-020.mp3",
  "U1L04-scene-findAhmed": "/unit1-decks/u1l3/audio/L3-056.mp3"
 },
 "timings": {
  "L4-018": [
   0.0,
   0.28,
   0.39,
   0.56,
   0.7,
   0.78
  ],
  "L4-019": [
   0.12,
   0.64,
   0.77
  ],
  "L4-020": [
   0.07,
   0.39,
   0.47
  ],
  "L4-021": [
   0.1,
   0.35,
   0.53,
   0.65
  ],
  "L4-036": [
   0.0,
   0.58,
   0.9,
   1.4,
   1.53
  ],
  "L4-037": [
   0.0,
   0.94,
   1.12,
   1.47
  ],
  "L4-038": [
   0.0,
   0.55,
   0.69,
   1.08,
   1.26
  ],
  "L4-039": [
   0.13,
   0.63,
   0.79,
   1.09,
   1.32
  ],
  "L4-040": [
   0.1,
   0.29
  ]
 },
 "locales": {
  "so": {
   "L4-018": {
    "english": "Can I go to the washroom?",
    "text": "Ma aadi karaa musqusha?",
    "url": "/practice/sentence-builder/somali/bf947c092ca1e3d0f59f70385c6faef3db4ba5a7893ca8d0629d531d9abe96f2.mp3"
   },
   "L4-019": {
    "english": "Yes, you can.",
    "text": "Haa, waad awoodaa.",
    "url": "/practice/sentence-builder/somali/86b8e334dfe39d077470fdb65fa69c516be875185296d93a478a452152b5e0f6.mp3"
   },
   "L4-020": {
    "english": "Where’s the washroom?",
    "text": "Musqusha mee?",
    "url": "/practice/sentence-builder/somali/999193477c90ea69fa61af79408a0b1f53a06d0d2255521d6898acaadd20c2f1.mp3"
   },
   "L4-021": {
    "english": "It’s at the back.",
    "text": "Waa gadaasha.",
    "url": "/practice/sentence-builder/somali/9ae2305794574e33f3914d1f6fa9cfe6ba63d19646b9f4d6048c2faf8ec4ebc3.mp3"
   },
   "L4-022": {
    "english": "Please wait.",
    "text": "Fadlan sug.",
    "url": "/practice/sentence-builder/somali/f14a79f0825807a1e7df9767cf1d07442acb48376ef1f6ea9ebddf51bed530b6.mp3"
   },
   "L4-028": {
    "english": "Open the door.",
    "text": "Fur albaabka.",
    "url": "/practice/sentence-builder/somali/a1e83c80f5c3cd70b92c065e3bc9e9e6f398222ceb6b00b4a7b8a1cdef4d3c11.mp3"
   },
   "L4-032": {
    "english": "Wash your hands.",
    "text": "Gacmahaaga dhaq.",
    "url": "/practice/sentence-builder/somali/0b936e6597808c90f340144f30ecbc5abc8e249ec8baab01b13c42f2b86c85eb.mp3"
   },
   "U1L04-scene-storyTitle": {
    "english": "Where’s the washroom?",
    "text": "Musqusha mee?",
    "url": "/practice/sentence-builder/somali/999193477c90ea69fa61af79408a0b1f53a06d0d2255521d6898acaadd20c2f1.mp3"
   }
  }
 }
};
