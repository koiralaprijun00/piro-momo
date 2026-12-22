/** Hand-picked additions to the riddle list. Keys are riddle ids in data/gau-khane-katha. */

/** Jokes and puns from the English list. */
export const FUNNY_RIDDLE_IDS = [
  'r43', 'r73', 'r123', 'r127', 'r128', 'r129', 'r130', 'r159', 'r181', 'r187', 'r199', 'r201', 'r202', 'r203', 'r204',
  'r205', 'r214', 'r220', 'r221', 'r224', 'r229', 'r233', 'r234', 'r243', 'r250', 'r251', 'r255', 'r256', 'r257', 'r262', 'r263',
];

/** Why the answer fits, for English riddles where it isn't obvious. */
export const RIDDLE_EXPLANATIONS: Record<string, string> = {
  r36: 'Spell “ton” backwards and you get “not”.',
  r43: '“Flies” here means the insects around the rubbish.',
  r44: 'Take the S from “seven” and “even” is left.',
  r50: 'The letter R is third in “March” and third in “April”, the middle of both words.',
  r76: 'Snow flies as it falls, lies on the ground, and runs as water when it melts.',
  r84: 'Your bottom is at the top of your legs.',
  r85: 'Your tongue does the tasting but cannot smell.',
  r89: 'It is a pun: mush-“room”.',
  r90: 'A palm is a tree and also part of your hand.',
  r99: 'Day breaks and night falls.',
  r100: 'An envelope holds one letter, the kind you post.',
  r103: 'V is the middle letter of “gravity”.',
  r123: 'They have to march.',
  r126: 'It is a sum: four and five make nine.',
  r127: 'Read “Edam” backwards and you get “made”.',
  r141: 'You need a lit match before you can light anything else.',
  r142: 'With no brothers, “my father’s son” is the speaker. So the speaker is the father of the man in the painting.',
  r159: 'Take the letter I (“eye”) out of “fish”.',
  r177: 'Only the Q is heard. The last four letters are silent.',
  r187: 'Say it aloud: two lips.',
  r199: 'Both words end in “key”.',
  r233: '“Capital” also means a capital letter, and France starts with F.',
  r235: 'An automobile has ten letters in its name and runs on gas.',
  r238: 'There is a “mile” between the first and last S.',
  r250: 'The corn bursts out of its skin, its “jacket”.',
};

/** Traditional riddles from the Nepali list, put into plain English for the English page. */
export const TRADITIONAL_RIDDLES: { id: string; question: string; answer: string }[] = [
  { id: 'r9', question: 'White wedding guests in a dark cave.', answer: 'Teeth' },
  { id: 'r11', question: 'Seen in the dark, gone in the light, and never picked however hard you try.', answer: 'Star' },
  { id: 'r19', question: 'It stands tall but is no tower. It bows but is no bride.', answer: 'Bamboo' },
  { id: 'r44', question: 'It comes and goes unseen, and nobody lives without it.', answer: 'Air' },
  { id: 'r48', question: 'A fruit of the sky dropped to the earth and melted away the moment it fell.', answer: 'Hailstone' },
  { id: 'r51', question: 'A round roti hung in the sky.', answer: 'Moon' },
  { id: 'r89', question: 'It flies in the sky but is no bird. It plays in the wind but must not meet the rain.', answer: 'Kite' },
  { id: 'r98', question: 'Three brothers stand in the fire, bent over, with one chain around their necks.', answer: 'Odan, the iron tripod used over a cooking fire' },
  { id: 'r105', question: 'It hurts when it is halfway in and stops hurting when it is all the way in.', answer: 'Putting on a bangle' },
  { id: 'r126', question: 'A child in the mother’s belly, and water in the child’s belly.', answer: 'Hen and egg' },
];
