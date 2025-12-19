export type House = 'gryffindor' | 'slytherin' | 'hufflepuff' | 'ravenclaw';
export type Gender = 'male' | 'female';

export interface Player {
  id: string;
  name: string;
  house: House;
  avatar?: string;
}

export interface HouseCounts {
  gryffindor: number;
  slytherin: number;
  hufflepuff: number;
  ravenclaw: number;
}

export interface GameState {
  phase: 'intro' | 'welcome' | 'gender' | 'greeting' | 'fortune' | 'house-reveal' | 'grounds' | 'opponent-select' | 'tournament' | 'typing' | 'results' | 'feedback';
  playerHouse: House | null;
  playerGender: Gender | null;
  playerName: string;
  opponent: Player | null;
  currentLevel: number;
  totalLevels: number;
  score: number;
  accuracy: number;
  wpm: number;
  completedLevels: House[];
}

export interface TypingStats {
  wpm: number;
  accuracy: number;
  correctChars: number;
  totalChars: number;
  timeElapsed: number;
}

export const HOUSES: House[] = ['gryffindor', 'slytherin', 'hufflepuff', 'ravenclaw'];

export const HOUSE_INFO: Record<House, { name: string; colors: string[]; trait: string; founder: string }> = {
  gryffindor: {
    name: 'Gryffindor',
    colors: ['#740001', '#D3A625'],
    trait: 'Bravery',
    founder: 'Godric Gryffindor'
  },
  slytherin: {
    name: 'Slytherin',
    colors: ['#1A472A', '#AAAAAA'],
    trait: 'Ambition',
    founder: 'Salazar Slytherin'
  },
  hufflepuff: {
    name: 'Hufflepuff',
    colors: ['#FFDB00', '#000000'],
    trait: 'Loyalty',
    founder: 'Helga Hufflepuff'
  },
  ravenclaw: {
    name: 'Ravenclaw',
    colors: ['#0C1A65', '#946B2D'],
    trait: 'Wisdom',
    founder: 'Rowena Ravenclaw'
  }
};

export const OPPONENTS: Record<House, Player[]> = {
  gryffindor: [
    { id: 'g1', name: 'Harry Potter', house: 'gryffindor' },
    { id: 'g2', name: 'Hermione Granger', house: 'gryffindor' },
    { id: 'g3', name: 'Ron Weasley', house: 'gryffindor' },
  ],
  slytherin: [
    { id: 's1', name: 'Draco Malfoy', house: 'slytherin' },
    { id: 's2', name: 'Severus Snape', house: 'slytherin' },
    { id: 's3', name: 'Tom Riddle', house: 'slytherin' },
  ],
  hufflepuff: [
    { id: 'h1', name: 'Cedric Diggory', house: 'hufflepuff' },
    { id: 'h2', name: 'Newt Scamander', house: 'hufflepuff' },
    { id: 'h3', name: 'Nymphadora Tonks', house: 'hufflepuff' },
  ],
  ravenclaw: [
    { id: 'r1', name: 'Luna Lovegood', house: 'ravenclaw' },
    { id: 'r2', name: 'Cho Chang', house: 'ravenclaw' },
    { id: 'r3', name: 'Filius Flitwick', house: 'ravenclaw' },
  ],
};

export const TYPING_TEXTS = [
  "The wand chooses the wizard, Mr. Potter. It's not always clear why.",
  "Happiness can be found even in the darkest of times, if one only remembers to turn on the light.",
  "It does not do to dwell on dreams and forget to live.",
  "After all this time? Always.",
  "We've all got both light and dark inside us. What matters is the part we choose to act on.",
  "Nitwit! Blubber! Oddment! Tweak!",
  "It takes a great deal of bravery to stand up to our enemies, but just as much to stand up to our friends.",
  "Words are, in my not-so-humble opinion, our most inexhaustible source of magic.",
  "Do not pity the dead, Harry. Pity the living, and above all, those who live without love.",
  "Of course it is happening inside your head, Harry, but why on earth should that mean that it is not real?",
];
