// clues.js — the case files for ACROSTIC.
// Each round hides one secret word. Each clue's answer begins with one of
// the secret's letters, in order: solve the clues and the first letters
// spell the secret in plain sight. Every clue and answer is original,
// written for this game; lengths are shown to the player as blanks.
export const SECRETS = [
  {
    secret: 'PLANET',
    clues: [
      { clue: 'A big spotted cat that hunts in the Americas', answer: 'PUMA' },
      { clue: "A wild animal's den, hidden from view", answer: 'LAIR' },
      { clue: 'The red fruit that keeps the doctor away', answer: 'APPLE' },
      { clue: 'It comes after the sun sets', answer: 'NIGHT' },
      { clue: 'A large grey animal with a trunk', answer: 'ELEPHANT' },
      { clue: 'It flies, and the saying goes it waits for no one', answer: 'TIME' },
    ],
  },
  {
    secret: 'GARDEN',
    clues: [
      { clue: 'A small fruit that grows in bunches on a vine', answer: 'GRAPE' },
      { clue: 'A tiny insect that marches in a line', answer: 'ANT' },
      { clue: 'A flower with thorns and a sweet smell', answer: 'ROSE' },
      { clue: 'A white flower with a yellow heart', answer: 'DAISY' },
      { clue: 'The soil under your feet', answer: 'EARTH' },
      { clue: "A bird's woven home in a tree", answer: 'NEST' },
    ],
  },
  {
    secret: 'HARBOR',
    clues: [
      { clue: 'Bees make it from flowers', answer: 'HONEY' },
      { clue: 'It holds a ship still in the water', answer: 'ANCHOR' },
      { clue: 'It climbs to the stars on fire', answer: 'ROCKET' },
      { clue: 'It floats up when you let go of the string', answer: 'BALLOON' },
      { clue: 'A round fruit the colour of sunset', answer: 'ORANGE' },
      { clue: 'It falls from clouds and wets the ground', answer: 'RAIN' },
    ],
  },
  {
    secret: 'RAINBOW',
    clues: [
      { clue: 'Water that never stops walking to the sea', answer: 'RIVER' },
      { clue: 'It flies from a bow to a target', answer: 'ARROW' },
      { clue: 'Land with water on every side', answer: 'ISLAND' },
      { clue: 'It falls when the sun goes down', answer: 'NIGHT' },
      { clue: 'It lets a road walk across a river', answer: 'BRIDGE' },
      { clue: 'The wide blue that swallows the shore', answer: 'OCEAN' },
      { clue: 'Glass that lets the daylight in', answer: 'WINDOW' },
    ],
  },
  {
    secret: 'LANTERN',
    clues: [
      { clue: 'A sour yellow fruit', answer: 'LEMON' },
      { clue: 'The season when the leaves turn and fall', answer: 'AUTUMN' },
      { clue: 'It threads a path through cloth', answer: 'NEEDLE' },
      { clue: 'An orange hunter with black stripes', answer: 'TIGER' },
      { clue: 'A great bird that hunts from the sky', answer: 'EAGLE' },
      { clue: 'The sound a lion makes', answer: 'ROAR' },
      { clue: 'The number after eight', answer: 'NINE' },
    ],
  },
  {
    secret: 'MYSTERY',
    clues: [
      { clue: 'It shows you your own face', answer: 'MIRROR' },
      { clue: 'The colour of the midday sun', answer: 'YELLOW' },
      { clue: 'A seat you ride a horse upon', answer: 'SADDLE' },
      { clue: 'A quiet house built for prayer', answer: 'TEMPLE' },
      { clue: 'It turns fuel into motion', answer: 'ENGINE' },
      { clue: 'A path for cars to drive on', answer: 'ROAD' },
      { clue: 'Thick, tangy milk from a little pot', answer: 'YOGURT' },
    ],
  },
];

/** Blanks for an answer's length: "_ _ _ _" — the first letter is the secret's. */
export function blanksFor(answer) {
  return '_ '.repeat(answer.length).trim();
}
