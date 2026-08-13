export const builderTitles = [
  'Protocol Architect',
  'AI Explorer',
  'Web3 Voyager',
  'Full Stack Nomad',
  'Future Builder',
  'Zero Knowledge Hacker',
  'Smart Contract Wizard',
  'Frontend Ninja',
  'Backend Brawler',
  'System Optimizer',
  'DeFi Degen',
  'Creative Coder'
];

export const getRandomTitle = () => {
  return builderTitles[Math.floor(Math.random() * builderTitles.length)];
};
