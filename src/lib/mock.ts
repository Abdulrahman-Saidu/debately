import type { SlotId } from "./teams";

export type Participant = {
  id: string;
  name: string;
  rating: number;
  slot: SlotId;
  avatar: string;
};

export const me = {
  name: "as_umar",
  handle: "Abdulrahman",
  rating: 1284,
  streak: 4,
  winRate: 62,
  bestCategory: "Ethics",
  joined: "Joined Aug 8, 2026",
};

export const avatarUrl = (seed: string) =>
  `https://api.dicebear.com/9.x/thumbs/svg?seed=${encodeURIComponent(seed)}`;

export const topics = [
  { id: "t1", title: "Should social media have an age limit?", category: "Society", live: 42 },
  { id: "t2", title: "Is remote work better for productivity?", category: "Work", live: 27 },
  { id: "t3", title: "Should university tuition be free?", category: "Policy", live: 18 },
  { id: "t4", title: "Is nuclear energy the fastest path to decarbonisation?", category: "Science", live: 11 },
  { id: "t5", title: "Should AI-generated art qualify for copyright?", category: "Technology", live: 33 },
  { id: "t6", title: "Do standardised tests measure real ability?", category: "Education", live: 9 },
];

export const recentDebates = [
  {
    id: "d1",
    topic: "Should social media have an age limit?",
    opponent: "jaiko11",
    opponentRating: 1265,
    result: "win" as const,
    delta: 14,
    votes: 128,
    date: "Aug 8, 2026",
  },
  {
    id: "d2",
    topic: "Is remote work better for productivity?",
    opponent: "RoDamyy",
    opponentRating: 1236,
    result: "loss" as const,
    delta: -11,
    votes: 96,
    date: "Aug 7, 2026",
  },
  {
    id: "d3",
    topic: "Should university tuition be free?",
    opponent: "rham_speaks",
    opponentRating: 1258,
    result: "win" as const,
    delta: 12,
    votes: 211,
    date: "Aug 6, 2026",
  },
  {
    id: "d4",
    topic: "Do standardised tests measure real ability?",
    opponent: "pmanjalavil",
    opponentRating: 1151,
    result: "draw" as const,
    delta: 0,
    votes: 64,
    date: "Aug 5, 2026",
  },
];

export const liveDebates = [
  {
    id: "l1",
    topic: "Should AI-generated art qualify for copyright?",
    a: "nadia_k",
    b: "quietstorm",
    viewers: 1204,
    format: "1v1",
    category: "Technology",
  },
  {
    id: "l2",
    topic: "Is nuclear energy the fastest path to decarbonisation?",
    a: "delta_reads",
    b: "mo_arg",
    viewers: 486,
    format: "2v2",
    category: "Science",
  },
  {
    id: "l3",
    topic: "Should social media have an age limit?",
    a: "sigganexx",
    b: "as_umar",
    viewers: 312,
    format: "1v1",
    category: "Society",
  },
];

export const participants: Participant[] = [
  { id: "p1", name: "as_umar", rating: 1284, slot: "A", avatar: avatarUrl("as_umar") },
  { id: "p2", name: "sigganexx", rating: 1271, slot: "B", avatar: avatarUrl("sigganexx") },
];

export const transcript = [
  { id: 1, slot: "A" as SlotId, name: "as_umar", time: "00:12", text: "Platforms already verify age for ads — the infrastructure exists, the will doesn't." },
  { id: 2, slot: "B" as SlotId, name: "sigganexx", time: "01:04", text: "Age gates push minors to unmoderated corners of the internet. That's worse, not better." },
  { id: 3, slot: "A" as SlotId, name: "as_umar", time: "02:20", text: "Every country that raised the limit saw a measurable drop in teen self-harm admissions." },
  { id: 4, slot: "B" as SlotId, name: "sigganexx", time: "03:01", text: "That claim conflates correlation with causation across three different policy regimes." },
];

export const verdictFlags = [
  { id: "f1", slot: "A" as SlotId, kind: "fact" as const, statement: "Platforms already verify age for advertising compliance.", reason: "Supported by published platform ad-policy documentation." },
  { id: "f2", slot: "A" as SlotId, kind: "false" as const, statement: "Every country that raised the limit saw a drop in admissions.", reason: "Overgeneralised — only two of five studied jurisdictions showed a decline." },
  { id: "f3", slot: "B" as SlotId, kind: "fallacy" as const, statement: "Age gates push minors to unmoderated corners.", reason: "Slippery slope: no evidence offered for the intermediate steps." },
];

export const keyMoments = [
  { slot: "A" as SlotId, name: "as_umar", quote: "The infrastructure exists, the will doesn't. That's a business decision dressed up as a technical limitation." },
  { slot: "B" as SlotId, name: "sigganexx", quote: "You can't legislate a teenager out of curiosity — you can only decide who's watching when they act on it." },
];

export const leaderboard = [
  { rank: 1, name: "delta_reads", rating: 1892, delta: 21 },
  { rank: 2, name: "nadia_k", rating: 1844, delta: -8 },
  { rank: 3, name: "quietstorm", rating: 1810, delta: 15 },
  { rank: 4, name: "mo_arg", rating: 1766, delta: 4 },
  { rank: 5, name: "sigganexx", rating: 1271, delta: -3 },
  { rank: 6, name: "as_umar", rating: 1284, delta: 14 },
];

/* ---------- Spectator comments (1v1 example debate) ---------- */
export type Comment = {
  id: string;
  user: string;
  time: string;
  text: string;
  likes: number;
};

export const spectatorComments: Comment[] = [
  { id: "c1", user: "nadia_k", time: "2m", text: "That age-verification point actually landed — B never answered it.", likes: 24 },
  { id: "c2", user: "mo_arg", time: "2m", text: "B is dodging the causation question for the third time now.", likes: 11 },
  { id: "c3", user: "delta_reads", time: "1m", text: "Strongest opening round of the night so far.", likes: 38 },
  { id: "c4", user: "quietstorm", time: "1m", text: "Careful, that self-harm statistic is from a single jurisdiction.", likes: 7 },
  { id: "c5", user: "rham_speaks", time: "40s", text: "Both of them are running out of clock. Rebuttals need to be tighter.", likes: 3 },
];

/* ---------- 2v2 example debate ---------- */
export const teamDebate = {
  topic: "Should AI-generated art qualify for copyright?",
  format: "2v2",
  category: "Technology",
  viewers: 1204,
  remaining: "11:05",
  participants: [
    { id: "m1", name: "nadia_k", rating: 1844, slot: "A1" as SlotId, avatar: avatarUrl("nadia_k"), role: "Opening" },
    { id: "m2", name: "delta_reads", rating: 1892, slot: "A2" as SlotId, avatar: avatarUrl("delta_reads"), role: "Rebuttal" },
    { id: "m3", name: "quietstorm", rating: 1810, slot: "B1" as SlotId, avatar: avatarUrl("quietstorm"), role: "Opening" },
    { id: "m4", name: "mo_arg", rating: 1766, slot: "B2" as SlotId, avatar: avatarUrl("mo_arg"), role: "Rebuttal" },
  ],
  transcript: [
    { id: 1, slot: "A1" as SlotId, name: "nadia_k", time: "00:20", text: "Copyright protects human authorship. A prompt is a commission, not a creation." },
    { id: 2, slot: "B1" as SlotId, name: "quietstorm", time: "01:12", text: "A photographer presses a button and owns the image. The tool has never been the author." },
    { id: 3, slot: "A2" as SlotId, name: "delta_reads", time: "02:05", text: "A camera captures what exists. A model recombines other people's protected work." },
    { id: 4, slot: "B2" as SlotId, name: "mo_arg", time: "03:14", text: "Then the remedy is training-data law, not stripping the output of protection." },
  ],
  comments: [
    { id: "tc1", user: "as_umar", time: "3m", text: "A2 just reframed the whole round in one line.", likes: 41 },
    { id: "tc2", user: "sigganexx", time: "2m", text: "B2 is right that these are two separate legal questions.", likes: 19 },
    { id: "tc3", user: "jaiko11", time: "1m", text: "Team B's coordination is much cleaner this round.", likes: 9 },
  ],
};
