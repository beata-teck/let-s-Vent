export const sections = [
  { id: 's1', name: 'Rare Conditions', description: 'For people living with rare or hard-to-explain diagnoses', color: '#7F77DD' },
  { id: 's2', name: 'Addiction', description: 'A judgment-free space to talk about addiction and recovery', color: '#D85A30' },
  { id: 's3', name: 'Chronic Illness', description: 'Day-to-day life with long-term conditions', color: '#1D9E75' },
  { id: 's4', name: 'Mental Health', description: 'Anxiety, depression, and everything in between', color: '#D4537E' },
];

export const posts = [
  {
    id: 'p1',
    sectionId: 's1',
    author: 'quiet_wanderer',
    content: "Just got diagnosed with something my doctor said affects less than 1 in 100,000 people. Feeling really alone right now. Anyone else dealt with a rare diagnosis and figuring out where to even start?",
    isDoctorAnswer: false,
    timestamp: '2h ago',
    commentCount: 3,
  },
  {
    id: 'p2',
    sectionId: 's1',
    author: 'Dr. verified',
    isDoctor: true,
    content: "For rare diagnoses, connecting with a condition-specific patient advocacy group early can make a huge difference — they often know about specialists and trials before general practitioners do.",
    isDoctorAnswer: true,
    timestamp: '1h ago',
    commentCount: 1,
  },
  {
    id: 'p3',
    sectionId: 's2',
    author: 'gray_morning',
    content: "90 days sober today. Didn't think I'd make it this far. Just needed to tell someone who'd get it.",
    isDoctorAnswer: false,
    timestamp: '5h ago',
    commentCount: 8,
  },
];

export const comments = [
  { id: 'c1', postId: 'p1', author: 'still_here_23', content: "I felt the exact same way. It gets a little easier once you find your people." },
  { id: 'c2', postId: 'p1', author: 'moonlit_path', content: "Sending you strength. What condition, if you don't mind sharing?" },
  { id: 'c3', postId: 'p3', author: 'one_day_at_a_time', content: "90 days is huge. Genuinely proud of you." },
];
