export default {
 "data": {
  "title": "Time to Eat",
  "unit": 1,
  "lesson": 3,
  "edition": "U1L03-live-1",
  "decks": [
   {
    "title": "Food",
    "cover": "u1l03-01",
    "links": [
     "food",
     "reply"
    ],
    "cards": [
     {
      "key": "chicken",
      "id": "D1.1",
      "art": "u1l03-01"
     },
     {
      "key": "fish",
      "id": "D1.2",
      "art": "u1l03-02"
     },
     {
      "key": "cookie",
      "id": "D1.3",
      "art": "u1l03-05"
     },
     {
      "key": "apple",
      "id": "D1.4",
      "art": "u1l03-06"
     }
    ]
   },
   {
    "title": "Drinks and cups",
    "cover": "u1l03-04",
    "links": [
     "drink",
     "find"
    ],
    "cards": [
     {
      "key": "water",
      "id": "D2.1",
      "art": "u1l03-03"
     },
     {
      "key": "juice",
      "id": "D2.2",
      "art": "u1l03-04"
     },
     {
      "key": "tea",
      "id": "D2.3",
      "art": "choices-3"
     },
     {
      "key": "cup",
      "id": "D2.4",
      "art": "u1l03-new-1"
     },
     {
      "key": "oneCup",
      "id": "D2.5",
      "art": "u1l03-22"
     },
     {
      "key": "twoCup",
      "id": "D2.6",
      "art": "two-cups"
     },
     {
      "key": "trays",
      "id": "D2.7",
      "art": "play"
     }
    ]
   },
   {
    "title": "Chicken or fish?",
    "cover": "u1l03-13",
    "links": [
     "reply",
     "build"
    ],
    "cards": [
     {
      "key": "eat",
      "id": "D3.1",
      "art": "u1l03-13"
     },
     {
      "key": "yes",
      "id": "D3.2",
      "art": "yes"
     },
     {
      "key": "either",
      "id": "D3.3",
      "art": "u1l03-20"
     },
     {
      "key": "chickenP",
      "id": "D3.4",
      "art": "u1l03-08"
     },
     {
      "key": "fishP",
      "id": "D3.5",
      "art": "pages-2"
     }
    ]
   },
   {
    "title": "Something to drink?",
    "cover": "family",
    "links": [
     "drink",
     "reply"
    ],
    "cards": [
     {
      "key": "drink",
      "id": "D4.1",
      "art": "u1l03-14"
     },
     {
      "key": "waterP",
      "id": "D4.2",
      "art": "u1l03-10"
     },
     {
      "key": "juiceP",
      "id": "D4.3",
      "art": "choices-2"
     },
     {
      "key": "myJuice",
      "id": "D4.4",
      "art": "choices-2"
     },
     {
      "key": "teaP",
      "id": "D4.5",
      "art": "choices-3"
     }
    ]
   },
   {
    "title": "Something sweet?",
    "cover": "choice",
    "links": [
     "reply",
     "build"
    ],
    "cards": [
     {
      "key": "sweet",
      "id": "D5.1",
      "art": "choice"
     },
     {
      "key": "cookieP",
      "id": "D5.2",
      "art": "choices-0"
     },
     {
      "key": "appleP",
      "id": "D5.3",
      "art": "choices-1"
     },
     {
      "key": "here",
      "id": "D5.4",
      "art": "fish"
     },
     {
      "key": "thanks",
      "id": "D5.5",
      "art": "smile"
     },
     {
      "key": "welcome",
      "id": "D5.6",
      "art": "youre-welcome"
     },
     {
      "key": "no",
      "id": "D5.7",
      "art": "u1l03-19"
     }
    ]
   },
   {
    "title": "Can I…?",
    "cover": "play",
    "links": [
     "gap",
     "build"
    ],
    "cards": [
     {
      "key": "canWater",
      "id": "D6.1",
      "art": "u1l03-24"
     },
     {
      "key": "canApple",
      "id": "D6.2",
      "art": "yas-apple"
     },
     {
      "key": "play",
      "id": "D6.3",
      "art": "play"
     },
     {
      "key": "watch",
      "id": "D6.4",
      "art": "watch"
     },
     {
      "key": "first",
      "id": "D6.5",
      "art": "u1l03-18"
     }
    ]
   }
  ],
  "activities": [
   {
    "id": "food",
    "title": "Choose the food",
    "type": "picture",
    "cover": "cover-1",
    "dir": "foodDir",
    "rounds": [
     {
      "q": "chicken",
      "choices": [
       "fish",
       "cookie",
       "chicken"
      ],
      "answer": "chicken",
      "id": "food.1"
     },
     {
      "q": "fish",
      "choices": [
       "fish",
       "apple",
       "cookie"
      ],
      "answer": "fish",
      "id": "food.2"
     },
     {
      "q": "cookie",
      "choices": [
       "chicken",
       "cookie",
       "apple"
      ],
      "answer": "cookie",
      "id": "food.3"
     },
     {
      "q": "apple",
      "choices": [
       "fish",
       "chicken",
       "apple"
      ],
      "answer": "apple",
      "id": "food.4"
     }
    ],
    "examples": []
   },
   {
    "id": "drink",
    "title": "Choose the drink",
    "type": "picture",
    "cover": "cover-2",
    "dir": "drinkDir",
    "rounds": [
     {
      "q": "water",
      "choices": [
       "juice",
       "water",
       "tea"
      ],
      "answer": "water",
      "id": "drink.1"
     },
     {
      "q": "tea",
      "choices": [
       "juice",
       "water",
       "tea"
      ],
      "answer": "tea",
      "id": "drink.2"
     },
     {
      "q": "juice",
      "choices": [
       "juice",
       "water",
       "tea"
      ],
      "answer": "juice",
      "id": "drink.3"
     }
    ],
    "examples": []
   },
   {
    "id": "find",
    "title": "Find it on the plane",
    "type": "find",
    "cover": "3-4",
    "dir": "findDir",
    "rounds": [
     {
      "q": "findCup",
      "answer": "findCup",
      "art": "3-4",
      "id": "find.1"
     },
     {
      "q": "findTray",
      "answer": "findTray",
      "art": "3-4",
      "id": "find.2"
     },
     {
      "q": "findYasmin",
      "answer": "findYasmin",
      "art": "3-4",
      "id": "find.3"
     },
     {
      "q": "findMom",
      "answer": "findMom",
      "art": "3-4",
      "id": "find.4"
     },
     {
      "q": "findAhmed",
      "answer": "findAhmed",
      "art": "3-4",
      "id": "find.5"
     }
    ],
    "examples": []
   },
   {
    "id": "reply",
    "title": "Ask and answer",
    "type": "reply",
    "cover": "choice",
    "dir": "replyDir",
    "rounds": [
     {
      "q": "eat",
      "answer": "chickenP",
      "choices": [
       "chickenP",
       "juiceP"
      ],
      "art": "u1l03-13",
      "id": "reply.1"
     },
     {
      "q": "drink",
      "answer": "waterP",
      "choices": [
       "waterP",
       "fishP"
      ],
      "art": "u1l03-14",
      "id": "reply.2"
     },
     {
      "q": "either",
      "answer": "fishP",
      "choices": [
       "fishP",
       "appleP"
      ],
      "art": "u1l03-20",
      "id": "reply.3"
     },
     {
      "q": "sweet",
      "answer": "cookieP",
      "choices": [
       "cookieP",
       "chickenP"
      ],
      "art": "choice",
      "id": "reply.4"
     },
     {
      "q": "thanks",
      "answer": "welcome",
      "choices": [
       "welcome",
       "teaP"
      ],
      "art": "smile",
      "id": "reply.5"
     },
     {
      "q": "play",
      "answer": "first",
      "choices": [
       "first",
       "juiceP"
      ],
      "art": "play",
      "id": "reply.6"
     }
    ],
    "examples": [
     "eat",
     "chickenP",
     "drink",
     "waterP"
    ]
   },
   {
    "id": "gap",
    "title": "Missing word",
    "type": "gap",
    "cover": "cover-3",
    "dir": "gapDir",
    "rounds": [
     {
      "full": "canWater",
      "art": "u1l03-24",
      "blank": 2,
      "parts": [
       "part-can-i",
       "part-some-water,-please"
      ],
      "choices": [
       "w-have",
       "w-play",
       "w-watch"
      ],
      "answer": "w-have",
      "id": "gap.1"
     },
     {
      "full": "canApple",
      "art": "yas-apple",
      "blank": 3,
      "parts": [
       "part-can-i-have",
       "part-apple,-please"
      ],
      "choices": [
       "w-an",
       "w-a",
       "w-two"
      ],
      "answer": "w-an",
      "id": "gap.2"
     },
     {
      "full": "twoCup",
      "art": "two-cups",
      "blank": 0,
      "parts": [
       null,
       "part-cups-of-water"
      ],
      "choices": [
       "w-two",
       "w-one",
       "w-a"
      ],
      "answer": "w-two",
      "id": "gap.3"
     },
     {
      "full": "thanks",
      "art": "smile",
      "blank": 1,
      "parts": [
       "w-thank",
       null
      ],
      "choices": [
       "w-you",
       "w-please",
       "w-an"
      ],
      "answer": "w-you",
      "id": "gap.4"
     }
    ],
    "examples": []
   },
   {
    "id": "build",
    "title": "Sentence Builder",
    "type": "builder",
    "cover": "u1l03-08",
    "dir": "buildDir",
    "rounds": [
     {
      "full": "chickenP",
      "art": "u1l03-08",
      "tokens": [
       "chicken",
       "w-please"
      ],
      "id": "build.1"
     },
     {
      "full": "cookieP",
      "art": "choices-0",
      "tokens": [
       "w-a",
       "w-cookie",
       "w-please"
      ],
      "id": "build.2"
     },
     {
      "full": "no",
      "art": "u1l03-19",
      "tokens": [
       "w-no",
       "w-thank",
       "w-you"
      ],
      "id": "build.3"
     },
     {
      "full": "drink",
      "art": "u1l03-14",
      "tokens": [
       "w-something",
       "w-to",
       "w-drink"
      ],
      "id": "build.4"
     },
     {
      "full": "eat",
      "art": "u1l03-13",
      "tokens": [
       "w-something",
       "w-to",
       "w-eat"
      ],
      "id": "build.5"
     },
     {
      "full": "play",
      "art": "play",
      "tokens": [
       "w-can",
       "w-i",
       "w-play"
      ],
      "id": "build.6"
     },
     {
      "full": "watch",
      "art": "watch",
      "tokens": [
       "w-can",
       "w-i",
       "w-watch"
      ],
      "id": "build.7"
     },
     {
      "full": "teaP",
      "art": "choices-3",
      "tokens": [
       "tea",
       "w-for",
       "w-me",
       "w-please"
      ],
      "id": "build.8"
     }
    ],
    "examples": []
   }
  ],
  "spots": [
   [
    "findCup",
    33,
    88,
    "a cup"
   ],
   [
    "findTray",
    49.5,
    88,
    "the middle tray"
   ],
   [
    "findYasmin",
    49,
    66,
    "Yasmin"
   ],
   [
    "findMom",
    83,
    62,
    "Mom"
   ],
   [
    "findAhmed",
    15,
    59,
    "Ahmed"
   ]
  ],
  "pages": [
   {
    "key": "p1",
    "art": "pages-0",
    "rail": "family"
   },
   {
    "key": "p2",
    "art": "pages-1",
    "rail": "u1l03-01"
   },
   {
    "key": "p3",
    "art": "pages-2",
    "rail": "u1l03-02"
   },
   {
    "key": "p4",
    "art": "choices-3",
    "rail": "thanks"
   },
   {
    "key": "p5",
    "art": "play",
    "rail": "watch"
   },
   {
    "key": "p6",
    "art": "pages-3",
    "rail": "u1l03-18"
   }
  ],
  "quiz": [
   {
    "q": "question1",
    "answer": "answerYasmin",
    "choices": [
     "answerYasmin",
     "answerAhmed"
    ],
    "stem": "question1-stem"
   },
   {
    "q": "question2",
    "answer": "tea",
    "choices": [
     "tea",
     "juice"
    ],
    "stem": "question2-stem"
   }
  ],
  "clips": [
   {
    "key": "pick",
    "text": "Pick a deck.",
    "role": "Ms. Jackson",
    "id": "L3-001",
    "onsets": [
     "p",
     "a",
     "d"
    ]
   },
   {
    "key": "say",
    "text": "Listen and say it.",
    "role": "Ms. Jackson",
    "id": "L3-002",
    "onsets": [
     "l",
     "a",
     "s",
     "i"
    ]
   },
   {
    "key": "choose",
    "text": "Pick an activity.",
    "role": "Ms. Jackson",
    "id": "L3-003",
    "onsets": [
     "p",
     "a",
     "a"
    ]
   },
   {
    "key": "foodDir",
    "text": "Choose the food you hear.",
    "role": "Ms. Jackson",
    "id": "L3-004",
    "onsets": [
     "ch",
     "th",
     "f",
     "y",
     "h"
    ]
   },
   {
    "key": "drinkDir",
    "text": "Choose the drink you hear.",
    "role": "Ms. Jackson",
    "id": "L3-005",
    "onsets": [
     "ch",
     "th",
     "dr",
     "y",
     "h"
    ]
   },
   {
    "key": "findDir",
    "text": "Find it in the picture.",
    "role": "Ms. Jackson",
    "id": "L3-006",
    "onsets": [
     "f",
     "i",
     "i",
     "th",
     "p"
    ]
   },
   {
    "key": "replyDir",
    "text": "Choose a reply.",
    "role": "Ms. Jackson",
    "id": "L3-007",
    "onsets": [
     "ch",
     "a",
     "r"
    ]
   },
   {
    "key": "gapDir",
    "text": "Fill in the missing word.",
    "role": "Ms. Jackson",
    "id": "L3-008",
    "onsets": [
     "f",
     "i",
     "th",
     "m",
     "w"
    ]
   },
   {
    "key": "buildDir",
    "text": "Put the words in order.",
    "role": "Ms. Jackson",
    "id": "L3-009",
    "onsets": [
     "p",
     "th",
     "w",
     "i",
     "o"
    ]
   },
   {
    "key": "open",
    "text": "Open the book and read it.",
    "role": "Ms. Jackson",
    "id": "L3-010",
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
    "id": "L3-011",
    "onsets": [
     "n",
     "a",
     "th",
     "q"
    ]
   },
   {
    "key": "again",
    "text": "Try again.",
    "role": "Ms. Jackson",
    "id": "L3-012",
    "onsets": [
     "t",
     "a"
    ]
   },
   {
    "key": "good",
    "text": "That’s right!",
    "role": "Ms. Jackson",
    "id": "L3-013",
    "onsets": [
     "t",
     "r"
    ]
   },
   {
    "key": "done",
    "text": "Great work!",
    "role": "Ms. Jackson",
    "id": "L3-014",
    "onsets": [
     "g",
     "w"
    ]
   },
   {
    "key": "chicken",
    "text": "chicken",
    "role": "Mr. Glover",
    "id": "L3-015",
    "onsets": [
     "ch"
    ]
   },
   {
    "key": "fish",
    "text": "fish",
    "role": "Mr. Glover",
    "id": "L3-016",
    "onsets": [
     "f"
    ]
   },
   {
    "key": "cookie",
    "text": "a cookie",
    "role": "Mr. Glover",
    "id": "L3-017",
    "onsets": [
     "a",
     "c"
    ]
   },
   {
    "key": "apple",
    "text": "an apple",
    "role": "Mr. Glover",
    "id": "L3-018",
    "onsets": [
     "a",
     "a"
    ]
   },
   {
    "key": "water",
    "text": "water",
    "role": "Mr. Glover",
    "id": "L3-019",
    "onsets": [
     "w"
    ]
   },
   {
    "key": "juice",
    "text": "juice",
    "role": "Mr. Glover",
    "id": "L3-020",
    "onsets": [
     "j"
    ]
   },
   {
    "key": "tea",
    "text": "tea",
    "role": "Mr. Glover",
    "id": "L3-021",
    "onsets": [
     "t"
    ]
   },
   {
    "key": "cup",
    "text": "cup",
    "role": "Mr. Glover",
    "id": "L3-022",
    "onsets": [
     "c"
    ]
   },
   {
    "key": "oneCup",
    "text": "A cup of water.",
    "role": "Mr. Glover",
    "id": "L3-023",
    "onsets": [
     "a",
     "c",
     "o",
     "w"
    ]
   },
   {
    "key": "twoCup",
    "text": "Two cups of water.",
    "role": "Mr. Glover",
    "id": "L3-024",
    "onsets": [
     "tw",
     "c",
     "o",
     "w"
    ]
   },
   {
    "key": "trays",
    "text": "three trays",
    "role": "Mr. Glover",
    "id": "L3-025",
    "onsets": [
     "thr",
     "tr"
    ]
   },
   {
    "key": "myJuice",
    "text": "My juice",
    "role": "Mr. Glover",
    "id": "L3-026",
    "onsets": [
     "m",
     "j"
    ]
   },
   {
    "key": "w-have",
    "text": "have",
    "role": "Mr. Pak",
    "id": "L3-027",
    "onsets": [
     "h"
    ]
   },
   {
    "key": "w-play",
    "text": "play",
    "role": "Mr. Pak",
    "id": "L3-028",
    "onsets": [
     "pl"
    ]
   },
   {
    "key": "w-watch",
    "text": "watch",
    "role": "Mr. Pak",
    "id": "L3-029",
    "onsets": [
     "w"
    ]
   },
   {
    "key": "w-an",
    "text": "an",
    "role": "Mr. Pak",
    "id": "L3-030",
    "onsets": [
     "a"
    ]
   },
   {
    "key": "w-a",
    "text": "a",
    "role": "Mr. Pak",
    "id": "L3-031",
    "onsets": [
     "a"
    ]
   },
   {
    "key": "w-two",
    "text": "two",
    "role": "Mr. Pak",
    "id": "L3-032",
    "onsets": [
     "tw"
    ]
   },
   {
    "key": "w-one",
    "text": "one",
    "role": "Mr. Pak",
    "id": "L3-033",
    "onsets": [
     "o"
    ]
   },
   {
    "key": "w-you",
    "text": "you",
    "role": "Mr. Pak",
    "id": "L3-034",
    "onsets": [
     "y"
    ]
   },
   {
    "key": "w-thank",
    "text": "thank",
    "role": "Mr. Pak",
    "id": "L3-035",
    "onsets": [
     "th"
    ]
   },
   {
    "key": "w-please",
    "text": "please",
    "role": "Mr. Pak",
    "id": "L3-036",
    "onsets": [
     "pl"
    ]
   },
   {
    "key": "w-cookie",
    "text": "cookie",
    "role": "Mr. Pak",
    "id": "L3-037",
    "onsets": [
     "c"
    ]
   },
   {
    "key": "w-no",
    "text": "no",
    "role": "Mr. Pak",
    "id": "L3-038",
    "onsets": [
     "n"
    ]
   },
   {
    "key": "w-something",
    "text": "something",
    "role": "Mr. Pak",
    "id": "L3-039",
    "onsets": [
     "s"
    ]
   },
   {
    "key": "w-to",
    "text": "to",
    "role": "Mr. Pak",
    "id": "L3-040",
    "onsets": [
     "t"
    ]
   },
   {
    "key": "w-drink",
    "text": "drink",
    "role": "Mr. Pak",
    "id": "L3-041",
    "onsets": [
     "dr"
    ]
   },
   {
    "key": "w-eat",
    "text": "eat",
    "role": "Mr. Pak",
    "id": "L3-042",
    "onsets": [
     "ea"
    ]
   },
   {
    "key": "w-can",
    "text": "can",
    "role": "Mr. Pak",
    "id": "L3-043",
    "onsets": [
     "c"
    ]
   },
   {
    "key": "w-i",
    "text": "I",
    "role": "Mr. Pak",
    "id": "L3-044",
    "onsets": [
     "i"
    ]
   },
   {
    "key": "w-for",
    "text": "for",
    "role": "Mr. Pak",
    "id": "L3-045",
    "onsets": [
     "f"
    ]
   },
   {
    "key": "w-me",
    "text": "me",
    "role": "Mr. Pak",
    "id": "L3-046",
    "onsets": [
     "m"
    ]
   },
   {
    "key": "part-can-i",
    "text": "Can I",
    "role": "Ms. Randall",
    "id": "L3-047",
    "onsets": [
     "c",
     "i"
    ]
   },
   {
    "key": "part-some-water,-please",
    "text": "some water, please?",
    "role": "Ms. Randall",
    "id": "L3-048",
    "onsets": [
     "s",
     "w",
     "pl"
    ]
   },
   {
    "key": "part-can-i-have",
    "text": "Can I have",
    "role": "Ms. Randall",
    "id": "L3-049",
    "onsets": [
     "c",
     "i",
     "h"
    ]
   },
   {
    "key": "part-apple,-please",
    "text": "apple, please?",
    "role": "Ms. Randall",
    "id": "L3-050",
    "onsets": [
     "a",
     "pl"
    ]
   },
   {
    "key": "part-cups-of-water",
    "text": "cups of water",
    "role": "Ms. Randall",
    "id": "L3-051",
    "onsets": [
     "c",
     "o",
     "w"
    ]
   },
   {
    "key": "findCup",
    "text": "Find a cup.",
    "role": "Ms. Randall",
    "id": "L3-052",
    "onsets": [
     "f",
     "a",
     "c"
    ]
   },
   {
    "key": "findTray",
    "text": "Find the middle tray.",
    "role": "Ms. Randall",
    "id": "L3-053",
    "onsets": [
     "f",
     "th",
     "m",
     "t"
    ]
   },
   {
    "key": "findYasmin",
    "text": "Find Yasmin.",
    "role": "Ms. Randall",
    "id": "L3-054",
    "onsets": [
     "f",
     "y"
    ]
   },
   {
    "key": "findMom",
    "text": "Find Mom.",
    "role": "Ms. Randall",
    "id": "L3-055",
    "onsets": [
     "f",
     "m"
    ]
   },
   {
    "key": "findAhmed",
    "text": "Find Ahmed.",
    "role": "Ms. Randall",
    "id": "L3-056",
    "onsets": [
     "f",
     "a"
    ]
   },
   {
    "key": "storyTitle",
    "text": "Time to Eat",
    "role": "Ms. Jackson",
    "id": "L3-057",
    "onsets": [
     "t",
     "t",
     "ea"
    ]
   },
   {
    "key": "p1",
    "text": "A woman brings food.",
    "role": "Ms. Jackson",
    "id": "L3-058",
    "onsets": [
     "a",
     "w",
     "br",
     "f"
    ]
   },
   {
    "key": "p2",
    "text": "Ahmed has chicken.",
    "role": "Ms. Jackson",
    "id": "L3-059",
    "onsets": [
     "a",
     "h",
     "ch"
    ]
   },
   {
    "key": "p3",
    "text": "Yasmin has fish.",
    "role": "Ms. Jackson",
    "id": "L3-060",
    "onsets": [
     "y",
     "h",
     "f"
    ]
   },
   {
    "key": "p4",
    "text": "Mom has tea.",
    "role": "Ms. Jackson",
    "id": "L3-061",
    "onsets": [
     "m",
     "h",
     "t"
    ]
   },
   {
    "key": "p5",
    "text": "Ahmed asks, “Can I play?”",
    "role": "Ms. Jackson",
    "id": "L3-062",
    "onsets": [
     "a",
     "a",
     "c",
     "i",
     "pl"
    ]
   },
   {
    "key": "p6",
    "text": "Mom says, “Eat first.”",
    "role": "Ms. Jackson",
    "id": "L3-063",
    "onsets": [
     "m",
     "s",
     "ea",
     "f"
    ]
   },
   {
    "key": "question1",
    "text": "Who has fish?",
    "role": "Mr. Glover",
    "id": "L3-064",
    "onsets": [
     "wh",
     "h",
     "f"
    ]
   },
   {
    "key": "question2",
    "text": "What does Mom have?",
    "role": "Mr. Glover",
    "id": "L3-065",
    "onsets": [
     "wh",
     "d",
     "m",
     "h"
    ]
   },
   {
    "key": "answerYasmin",
    "text": "Yasmin",
    "role": "Mr. Glover",
    "id": "L3-066",
    "onsets": [
     "y"
    ]
   },
   {
    "key": "answerAhmed",
    "text": "Ahmed",
    "role": "Mr. Glover",
    "id": "L3-067",
    "onsets": [
     "a"
    ]
   },
   {
    "key": "question1-stem",
    "text": "Who",
    "role": "Mr. Glover",
    "id": "L3-068",
    "onsets": [
     "wh"
    ]
   },
   {
    "key": "question2-stem",
    "text": "What",
    "role": "Mr. Glover",
    "id": "L3-069",
    "onsets": [
     "wh"
    ]
   },
   {
    "key": "eat",
    "text": "Something to eat?",
    "role": "Marcela",
    "id": "L3-070",
    "onsets": [
     "s",
     "t",
     "ea"
    ]
   },
   {
    "key": "either",
    "text": "Chicken or fish?",
    "role": "Marcela",
    "id": "L3-071",
    "onsets": [
     "ch",
     "o",
     "f"
    ]
   },
   {
    "key": "drink",
    "text": "Something to drink?",
    "role": "Marcela",
    "id": "L3-072",
    "onsets": [
     "s",
     "t",
     "dr"
    ]
   },
   {
    "key": "sweet",
    "text": "Something sweet?",
    "role": "Marcela",
    "id": "L3-073",
    "onsets": [
     "s",
     "sw"
    ]
   },
   {
    "key": "here",
    "text": "Here you go.",
    "role": "Marcela",
    "id": "L3-074",
    "onsets": [
     "h",
     "y",
     "g"
    ]
   },
   {
    "key": "welcome",
    "text": "You’re welcome.",
    "role": "Marcela",
    "id": "L3-075",
    "onsets": [
     "y",
     "w"
    ]
   },
   {
    "key": "yes",
    "text": "Yes, please.",
    "role": "Ahmed",
    "id": "L3-076",
    "onsets": [
     "y",
     "pl"
    ]
   },
   {
    "key": "chickenP",
    "text": "Chicken, please.",
    "role": "Ahmed",
    "id": "L3-077",
    "onsets": [
     "ch",
     "pl"
    ]
   },
   {
    "key": "juiceP",
    "text": "Juice, please.",
    "role": "Ahmed",
    "id": "L3-078",
    "onsets": [
     "j",
     "pl"
    ]
   },
   {
    "key": "cookieP",
    "text": "A cookie, please.",
    "role": "Ahmed",
    "id": "L3-079",
    "onsets": [
     "a",
     "c",
     "pl"
    ]
   },
   {
    "key": "no",
    "text": "No, thank you.",
    "role": "Ahmed",
    "id": "L3-080",
    "onsets": [
     "n",
     "th",
     "y"
    ]
   },
   {
    "key": "play",
    "text": "Can I play?",
    "role": "Ahmed",
    "id": "L3-081",
    "onsets": [
     "c",
     "i",
     "pl"
    ]
   },
   {
    "key": "fishP",
    "text": "Fish, please.",
    "role": "Yasmin",
    "id": "L3-082",
    "onsets": [
     "f",
     "pl"
    ]
   },
   {
    "key": "waterP",
    "text": "Water, please.",
    "role": "Yasmin",
    "id": "L3-083",
    "onsets": [
     "w",
     "pl"
    ]
   },
   {
    "key": "appleP",
    "text": "An apple, please.",
    "role": "Yasmin",
    "id": "L3-084",
    "onsets": [
     "a",
     "a",
     "pl"
    ]
   },
   {
    "key": "thanks",
    "text": "Thank you.",
    "role": "Yasmin",
    "id": "L3-085",
    "onsets": [
     "th",
     "y"
    ]
   },
   {
    "key": "canWater",
    "text": "Can I have some water, please?",
    "role": "Yasmin",
    "id": "L3-086",
    "onsets": [
     "c",
     "i",
     "h",
     "s",
     "w",
     "pl"
    ]
   },
   {
    "key": "canApple",
    "text": "Can I have an apple, please?",
    "role": "Yasmin",
    "id": "L3-087",
    "onsets": [
     "c",
     "i",
     "h",
     "a",
     "a",
     "pl"
    ]
   },
   {
    "key": "watch",
    "text": "Can I watch?",
    "role": "Yasmin",
    "id": "L3-088",
    "onsets": [
     "c",
     "i",
     "w"
    ]
   },
   {
    "key": "teaP",
    "text": "Tea for me, please.",
    "role": "Mom",
    "id": "L3-089",
    "onsets": [
     "t",
     "f",
     "m",
     "pl"
    ]
   },
   {
    "key": "first",
    "text": "Eat first.",
    "role": "Mom",
    "id": "L3-090",
    "onsets": [
     "ea",
     "f"
    ]
   }
  ],
  "scene": {
   "chicken": "u1l03-01",
   "fish": "u1l03-02",
   "cookie": "u1l03-05",
   "apple": "u1l03-06",
   "water": "u1l03-03",
   "juice": "u1l03-04",
   "tea": "choices-3",
   "cup": "u1l03-new-1",
   "oneCup": "u1l03-22",
   "twoCup": "two-cups",
   "trays": "play",
   "eat": "u1l03-13",
   "yes": "yes",
   "either": "u1l03-20",
   "chickenP": "u1l03-08",
   "fishP": "pages-2",
   "drink": "u1l03-14",
   "waterP": "u1l03-10",
   "juiceP": "choices-2",
   "myJuice": "choices-2",
   "teaP": "choices-3",
   "sweet": "choice",
   "cookieP": "choices-0",
   "appleP": "choices-1",
   "here": "fish",
   "thanks": "smile",
   "welcome": "youre-welcome",
   "no": "u1l03-19",
   "canWater": "u1l03-24",
   "canApple": "yas-apple",
   "play": "play",
   "watch": "watch",
   "first": "u1l03-18"
  }
 },
 "assets": {
  "youre-welcome": "/unit1-decks/u1l3/media/youre-welcome.webp",
  "3-4": "/unit1-decks/u1l3/media/3-4.webp",
  "fish": "/unit1-decks/u1l3/media/fish.webp",
  "desk-picker-wood": "/unit1-decks/u1l3/media/desk-picker-wood.webp",
  "retry": "/unit1-decks/u1l3/media/retry.wav",
  "u1l03-24": "/unit1-decks/u1l3/media/u1l03-24.webp",
  "u1l03-03": "/unit1-decks/u1l3/media/u1l03-03.webp",
  "pages-2": "/unit1-decks/u1l3/media/pages-2.webp",
  "u1l03-01": "/unit1-decks/u1l3/media/u1l03-01.webp",
  "badge-lesson": "/unit1-decks/u1l3/media/badge-lesson.png",
  "pages-1": "/unit1-decks/u1l3/media/pages-1.webp",
  "badge-lessons": "/unit1-decks/u1l3/media/badge-lessons.png",
  "u1l03-13": "/unit1-decks/u1l3/media/u1l03-13.webp",
  "sentence-lexend": "/unit1-decks/u1l3/media/sentence-lexend.woff2",
  "choices-0": "/unit1-decks/u1l3/media/choices-0.webp",
  "pages-0": "/unit1-decks/u1l3/media/pages-0.webp",
  "badge-units": "/unit1-decks/u1l3/media/badge-units.png",
  "cover-1": "/unit1-decks/u1l3/media/cover-1.webp",
  "metal-ring": "/unit1-decks/u1l3/media/metal-ring.svg",
  "choices-1": "/unit1-decks/u1l3/media/choices-1.webp",
  "u1l03-06": "/unit1-decks/u1l3/media/u1l03-06.webp",
  "u1l03-02": "/unit1-decks/u1l3/media/u1l03-02.webp",
  "two-cups": "/unit1-decks/u1l3/media/two-cups.webp",
  "u1l03-19": "/unit1-decks/u1l3/media/u1l03-19.webp",
  "u1l03-20": "/unit1-decks/u1l3/media/u1l03-20.webp",
  "right": "/unit1-decks/u1l3/media/right.wav",
  "yes": "/unit1-decks/u1l3/media/yes.webp",
  "u1l03-new-1": "/unit1-decks/u1l3/media/u1l03-new-1.webp",
  "paper": "/unit1-decks/u1l3/media/paper.wav",
  "u1l03-22": "/unit1-decks/u1l3/media/u1l03-22.webp",
  "smile": "/unit1-decks/u1l3/media/smile.webp",
  "choices-3": "/unit1-decks/u1l3/media/choices-3.webp",
  "classroom": "/unit1-decks/u1l3/media/classroom.webp",
  "cover-2": "/unit1-decks/u1l3/media/cover-2.webp",
  "thanks": "/unit1-decks/u1l3/media/thanks.webp",
  "choice": "/unit1-decks/u1l3/media/choice.webp",
  "yas-apple": "/unit1-decks/u1l3/media/yas-apple.webp",
  "cover": "/unit1-decks/u1l3/media/cover.webp",
  "drink": "/unit1-decks/u1l3/media/drink.webp",
  "u1l03-18": "/unit1-decks/u1l3/media/u1l03-18.webp",
  "choices-2": "/unit1-decks/u1l3/media/choices-2.webp",
  "play": "/unit1-decks/u1l3/media/play.webp",
  "cover-3": "/unit1-decks/u1l3/media/cover-3.webp",
  "u1l03-05": "/unit1-decks/u1l3/media/u1l03-05.webp",
  "watch": "/unit1-decks/u1l3/media/watch.webp",
  "cork-grain": "/unit1-decks/u1l3/media/cork-grain.webp",
  "badge-home-tree": "/unit1-decks/u1l3/media/badge-home-tree.svg",
  "u1l03-08": "/unit1-decks/u1l3/media/u1l03-08.webp",
  "u1l03-04": "/unit1-decks/u1l3/media/u1l03-04.webp",
  "kyle": "/unit1-decks/u1l3/media/kyle.webp",
  "family": "/unit1-decks/u1l3/media/family.webp",
  "finish": "/unit1-decks/u1l3/media/finish.wav",
  "u1l03-14": "/unit1-decks/u1l3/media/u1l03-14.webp",
  "classroom-whiteboard": "/unit1-decks/u1l3/media/classroom-whiteboard.webp",
  "pages-3": "/unit1-decks/u1l3/media/pages-3.webp",
  "u1l03-10": "/unit1-decks/u1l3/media/u1l03-10.webp"
 },
 "timings": {
  "L3-058": [
   0.11,
   0.195,
   0.916,
   1.505
  ],
  "L3-059": [
   0.105,
   1.005,
   1.5
  ],
  "L3-060": [
   0.112,
   0.773,
   1.182
  ],
  "L3-061": [
   0.106,
   0.811,
   1.17
  ],
  "L3-062": [
   0.11,
   0.668,
   1.61,
   1.87,
   2.142
  ],
  "L3-063": [
   0.11,
   0.457,
   1.425,
   1.706
  ]
 },
 "models": {
  "L3-001": "/unit1-decks/u1l3/audio/L3-001.mp3",
  "L3-002": "/unit1-decks/u1l3/audio/L3-002.mp3",
  "L3-003": "/unit1-decks/u1l3/audio/L3-003.mp3",
  "L3-004": "/unit1-decks/u1l3/audio/L3-004.mp3",
  "L3-005": "/unit1-decks/u1l3/audio/L3-005.mp3",
  "L3-006": "/unit1-decks/u1l3/audio/L3-006.mp3",
  "L3-007": "/unit1-decks/u1l3/audio/L3-007.mp3",
  "L3-008": "/unit1-decks/u1l3/audio/L3-008.mp3",
  "L3-009": "/unit1-decks/u1l3/audio/L3-009.mp3",
  "L3-010": "/unit1-decks/u1l3/audio/L3-010.mp3",
  "L3-011": "/unit1-decks/u1l3/audio/L3-011.mp3",
  "L3-012": "/unit1-decks/u1l3/audio/L3-012.mp3",
  "L3-013": "/unit1-decks/u1l3/audio/L3-013.mp3",
  "L3-014": "/unit1-decks/u1l3/audio/L3-014.mp3",
  "L3-015": "/unit1-decks/u1l3/audio/L3-015.mp3",
  "L3-016": "/unit1-decks/u1l3/audio/L3-016.mp3",
  "L3-017": "/unit1-decks/u1l3/audio/L3-017.mp3",
  "L3-018": "/unit1-decks/u1l3/audio/L3-018.mp3",
  "L3-019": "/unit1-decks/u1l3/audio/L3-019.mp3",
  "L3-020": "/unit1-decks/u1l3/audio/L3-020.mp3",
  "L3-021": "/unit1-decks/u1l3/audio/L3-021.mp3",
  "L3-022": "/unit1-decks/u1l3/audio/L3-022.mp3",
  "L3-023": "/unit1-decks/u1l3/audio/L3-023.mp3",
  "L3-024": "/unit1-decks/u1l3/audio/L3-024.mp3",
  "L3-025": "/unit1-decks/u1l3/audio/L3-025.mp3",
  "L3-026": "/unit1-decks/u1l3/audio/L3-026.mp3",
  "L3-027": "/unit1-decks/u1l3/audio/L3-027.mp3",
  "L3-028": "/unit1-decks/u1l3/audio/L3-028.mp3",
  "L3-029": "/unit1-decks/u1l3/audio/L3-029.mp3",
  "L3-030": "/unit1-decks/u1l3/audio/L3-030.mp3",
  "L3-031": "/unit1-decks/u1l3/audio/L3-031.mp3",
  "L3-032": "/unit1-decks/u1l3/audio/L3-032.mp3",
  "L3-033": "/unit1-decks/u1l3/audio/L3-033.mp3",
  "L3-034": "/unit1-decks/u1l3/audio/L3-034.mp3",
  "L3-035": "/unit1-decks/u1l3/audio/L3-035.mp3",
  "L3-036": "/unit1-decks/u1l3/audio/L3-036.mp3",
  "L3-037": "/unit1-decks/u1l3/audio/L3-037.mp3",
  "L3-038": "/unit1-decks/u1l3/audio/L3-038.mp3",
  "L3-039": "/unit1-decks/u1l3/audio/L3-039.mp3",
  "L3-040": "/unit1-decks/u1l3/audio/L3-040.mp3",
  "L3-041": "/unit1-decks/u1l3/audio/L3-041.mp3",
  "L3-042": "/unit1-decks/u1l3/audio/L3-042.mp3",
  "L3-043": "/unit1-decks/u1l3/audio/L3-043.mp3",
  "L3-044": "/unit1-decks/u1l3/audio/L3-044.mp3",
  "L3-045": "/unit1-decks/u1l3/audio/L3-045.mp3",
  "L3-046": "/unit1-decks/u1l3/audio/L3-046.mp3",
  "L3-047": "/unit1-decks/u1l3/audio/L3-047.mp3",
  "L3-048": "/unit1-decks/u1l3/audio/L3-048.mp3",
  "L3-049": "/unit1-decks/u1l3/audio/L3-049.mp3",
  "L3-050": "/unit1-decks/u1l3/audio/L3-050.mp3",
  "L3-051": "/unit1-decks/u1l3/audio/L3-051.mp3",
  "L3-052": "/unit1-decks/u1l3/audio/L3-052.mp3",
  "L3-053": "/unit1-decks/u1l3/audio/L3-053.mp3",
  "L3-054": "/unit1-decks/u1l3/audio/L3-054.mp3",
  "L3-055": "/unit1-decks/u1l3/audio/L3-055.mp3",
  "L3-056": "/unit1-decks/u1l3/audio/L3-056.mp3",
  "L3-057": "/unit1-decks/u1l3/audio/L3-057.mp3",
  "L3-058": "/unit1-decks/u1l3/audio/L3-058.mp3",
  "L3-059": "/unit1-decks/u1l3/audio/L3-059.mp3",
  "L3-060": "/unit1-decks/u1l3/audio/L3-060.mp3",
  "L3-061": "/unit1-decks/u1l3/audio/L3-061.mp3",
  "L3-062": "/unit1-decks/u1l3/audio/L3-062.mp3",
  "L3-063": "/unit1-decks/u1l3/audio/L3-063.mp3",
  "L3-064": "/unit1-decks/u1l3/audio/L3-064.mp3",
  "L3-065": "/unit1-decks/u1l3/audio/L3-065.mp3",
  "L3-066": "/unit1-decks/u1l3/audio/L3-066.mp3",
  "L3-067": "/unit1-decks/u1l3/audio/L3-067.mp3",
  "L3-068": "/unit1-decks/u1l3/audio/L3-068.mp3",
  "L3-069": "/unit1-decks/u1l3/audio/L3-069.mp3",
  "L3-070": "/unit1-decks/u1l3/audio/L3-070.mp3",
  "L3-071": "/unit1-decks/u1l3/audio/L3-071.mp3",
  "L3-072": "/unit1-decks/u1l3/audio/L3-072.mp3",
  "L3-073": "/unit1-decks/u1l3/audio/L3-073.mp3",
  "L3-074": "/unit1-decks/u1l3/audio/L3-074.mp3",
  "L3-075": "/unit1-decks/u1l3/audio/L3-075.mp3",
  "L3-076": "/unit1-decks/u1l3/audio/L3-076.mp3",
  "L3-077": "/unit1-decks/u1l3/audio/L3-077.mp3",
  "L3-078": "/unit1-decks/u1l3/audio/L3-078.mp3",
  "L3-079": "/unit1-decks/u1l3/audio/L3-079.mp3",
  "L3-080": "/unit1-decks/u1l3/audio/L3-080.mp3",
  "L3-081": "/unit1-decks/u1l3/audio/L3-081.mp3",
  "L3-082": "/unit1-decks/u1l3/audio/L3-082.mp3",
  "L3-083": "/unit1-decks/u1l3/audio/L3-083.mp3",
  "L3-084": "/unit1-decks/u1l3/audio/L3-084.mp3",
  "L3-085": "/unit1-decks/u1l3/audio/L3-085.mp3",
  "L3-086": "/unit1-decks/u1l3/audio/L3-086.mp3",
  "L3-087": "/unit1-decks/u1l3/audio/L3-087.mp3",
  "L3-088": "/unit1-decks/u1l3/audio/L3-088.mp3",
  "L3-089": "/unit1-decks/u1l3/audio/L3-089.mp3",
  "L3-090": "/unit1-decks/u1l3/audio/L3-090.mp3"
 },
 "locales": {
  "so": {
    "L3-070": {
      "english": "Something to eat?",
      "text": "Wax la cuno?",
      "url": "/practice/sentence-builder/somali/adbf471819cadfc46bc7d7ae1e8b69525fae8abf8ae547c87be66003cb152e82.mp3"
    },
    "L3-072": {
      "english": "Something to drink?",
      "text": "Wax la cabbo?",
      "url": "/practice/sentence-builder/somali/f26074d6c533a364674c613642ac4c11d91579928e084f036437f9a68683c83f.mp3"
    },
    "L3-077": {
      "english": "Chicken, please.",
      "text": "Digaag, fadlan.",
      "url": "/practice/sentence-builder/somali/e4e3677bc0f1231965bf047f8e0a11c7666910b49cd6bbed7d1955ab612cf94e.mp3"
    },
    "L3-079": {
      "english": "A cookie, please.",
      "text": "Buskud, fadlan.",
      "url": "/practice/sentence-builder/somali/a95399f7497ba56c091a794fd15f263fff4eea1c8a124b2b9a3b90bf19f1a582.mp3"
    },
    "L3-080": {
      "english": "No, thank you.",
      "text": "Maya, mahadsanid.",
      "url": "/practice/sentence-builder/somali/428c7f109e54dac67c84d19233434edbe5b98ab1167db8aa1fd3bd51310cb1fa.mp3"
    },
    "L3-085": {
      "english": "Thank you.",
      "text": "Mahadsanid.",
      "url": "/practice/sentence-builder/somali/8569efc4ed5a6273140c2b6ec0ab8d99f4398210808fbb7c0cbbae4fbcc21350.mp3"
    }
  }
}
};
