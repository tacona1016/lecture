export const scenes = [
  {
    "kind": "opening",
    "title": "INTRODUCTION"
  },
  {
    "kind": "context",
    "title": "A LITTLE CONTEXT"
  },
  {
    "kind": "life",
    "title": "MY JOURNEY"
  },
  {
    "kind": "hobbies",
    "title": "OFF THE CLOCK"
  },
  {
    "kind": "career",
    "title": "CAREER JOURNEY"
  },
  {
    "kind": "interests",
    "title": "CONNECTED INTERESTS"
  },
  {
    "kind": "philosophy",
    "title": "PHILOSOPHY"
  },
  {
    "kind": "family",
    "title": "FAMILY ALBUM"
  },
  {
    "kind": "closing",
    "title": "THANK YOU"
  }
] as const

export type SceneKind = typeof scenes[number]['kind']
