// Classes d'Aion 2 et rôles utilisés partout sur le site.
export const CLASSES = [
  { name: 'Templar', role: 'Tank', color: '#7FB2E5' },
  { name: 'Chanter', role: 'Support', color: '#9BD39B' },
  { name: 'Cleric', role: 'Support', color: '#9BD39B' },
  { name: 'Gladiator', role: 'DPS', color: '#EE9A78' },
  { name: 'Assassin', role: 'DPS', color: '#EE9A78' },
  { name: 'Ranger', role: 'DPS', color: '#EE9A78' },
  { name: 'Sorcerer', role: 'DPS', color: '#EE9A78' },
  { name: 'Spiritmaster', role: 'DPS', color: '#EE9A78' },
  { name: 'Brawler', role: 'DPS', color: '#EE9A78', isNew: true }
];
export const CLASS_NAMES = CLASSES.map((c) => c.name);
export const DEFAULT_TARGETS = { Templar: 10, Chanter: 10, Cleric: 10, Gladiator: 10, Assassin: 10, Ranger: 10, Sorcerer: 10, Spiritmaster: 10, Brawler: 10 };
export const ROLE_COLORS = { Tank: ['#1F2E40', '#7FB2E5'], Support: ['#22392A', '#9BD39B'], DPS: ['#3A2620', '#EE9A78'] };
export const roleOf = (cls) => (cls === 'Templar' ? 'Tank' : cls === 'Chanter' || cls === 'Cleric' ? 'Support' : 'DPS');
/** Place dans un groupe de raid : 1 Templar + 1 Chanter + 1 Cleric + 2 DPS. */
export const slotOf = (cls) => (cls === 'Templar' || cls === 'Chanter' || cls === 'Cleric' ? cls : 'DPS');
