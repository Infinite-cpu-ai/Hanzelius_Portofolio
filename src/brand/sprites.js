import { sprite } from './pixels';

const INK = '#1c2059';

export const envelope = sprite([INK, '#fefefe', '#dee4fa', '#f78b24'], [
  'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
  'aaabbbbbbbbbbbbbbbbbbbbbbbbbbaaa',
  'abaabbbbbbbbbbbbbbbbbbbbbbbbaaba',
  'abbcaabbbbbbbbbbbbbbbbbbbbaacbba',
  'abbbbcaabbbbbbbbbbbbbbbbaacbbbba',
  'abbbbbbcaabbbbddddbbbbaacbbbbbba',
  'abbbbbbbbcaabddddddbaacbbbbbbbba',
  'abbbbbbbbbbcaaddddaacbbbbbbbbbba',
  'abbbbbbbbbbbbcaaaacbbbbbbbbbbbba',
  'abbbbbbbbbbbbbbccbbbbbbbbbbbbbba',
  'abbbbbbbbbbbbbbbbbbbbbbbbbbbbbba',
  'abbbbbbbbbbbbbbbbbbbbbbbbbbbbbba',
  'accccccccccccccccccccccccccccccA',
  'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
].map((r) => r.replace('A', 'a')));

export const book = sprite([INK, '#fefefe', '#bbc5ed', '#8590d3'], [
  '.aaaaaaaaaaaaaa....aaaaaaaaaaaaaa.',
  'addabbbbbbbbbbbaaaabbbbbbbbbbbadda',
  'addabccccccccbbbaabbbccccccccbadda',
  'addabbbbbbbbbbbbaabbbbbbbbbbbbadda',
  'addabccccccccccbaabccccccccccbadda',
  'addabbbbbbbbbbbbaabbbbbbbbbbbbadda',
  'addabccccccbbbbbaabbbbbccccccbadda',
  'addabbbbbbbbbbbbaabbbbbbbbbbbbadda',
  'addabccccccccccbaabccccccccccbadda',
  'addabbbbbbbbbbbbaabbbbbbbbbbbbadda',
  'addaaaaaaaaaaaabaabaaaaaaaaaaaadda',
  'adddddddddddddddaaddddddddddddddda',
  '.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.',
]);

export const zed = sprite([INK], ['aaaaaaa', 'aaaaaaa', '....aa.', '...aa..', '..aa...', '.aa....', 'aaaaaaa', 'aaaaaaa']);

export const bang = sprite([INK, '#f7bf43'], ['aaaaa', 'abbba', 'abbba', 'abbba', 'abbba', '.aba.', '.aba.', '.aaa.', '.....', '.aaa.', '.aba.', '.aaa.']);

export const spark = sprite(['#f7bf43', '#fefefe'], [
  '...a...',
  '...a...',
  '..aaa..',
  'aaabaaa',
  '..aaa..',
  '...a...',
  '...a...',
]);

const cup = [
  '...aaaaaaaaaaaaaaaaaa...',
  '...abbbbbbbbbbbbbbbba...',
  'aaaaccbbbbbbbbbbbbddaaaa',
  'abbaccbbbbbbbbbbbbddabba',
  'ab.accbbbbbbbbbbbbdda.ba',
  'ab.accbbbbbbbbbbbbdda.ba',
  'abbaccbbbbbbbbbbbbddabba',
  '.aaaaccbbbbbbbbbbddaaaa.',
  '....accbbbbbbbbbbdda....',
  '.....accbbbbbbbbdda.....',
  '......aaccbbbbddaa......',
  '........aacbbdaa........',
  '..........abda..........',
  '..........abda..........',
  '........aabbbdaa........',
  '......aaaaaaaaaaaa......',
  '......abbbbbbbbbda......',
  '......aaaaaaaaaaaa......',
];

export const goldCup = sprite([INK, '#f7bf43', '#fde18b', '#f1992e'], cup);
export const silverCup = sprite([INK, '#bbc5ed', '#eef1fd', '#8590d3'], cup);

export const flag = sprite([INK, '#f7bf43', '#f78b24'], [
  'aaaaaaaaaaaa..',
  'aabbbbbbbbbbaa',
  'aabbbbbbbbbbba',
  'aabbbbbbbbbaa.',
  'aabbbbbbbccaa.',
  'aabbbcccccccaa',
  'aaaaaaaaaaaaaa',
  'aa............',
  'aa............',
  'aa............',
  'aa............',
  'aa............',
]);

// Faces that replace the mascot's original eyes and mouth for other moods.
const face = [INK, '#bbc5ed', '#f6c7b2'];
export const eyeShut = sprite(face, ['aa.......aa', 'aaa.....aaa', '.aaaaaaaaa.', '...aaaaa...']);
export const eyeGlad = sprite(face, ['...aaaaa...', '.aaaaaaaaa.', 'aaa.....aaa', 'aa.......aa']);
export const mouthOh = sprite(face, ['..aaaa..', '.aaaaaa.', 'aaaccaaa', 'aaccccaa', 'aaaccaaa', '.aaaaaa.', '..aaaa..']);
export const mouthSmall = sprite(face, ['.aaaa.', 'aa..aa', 'aa..aa', '.aaaa.']);
