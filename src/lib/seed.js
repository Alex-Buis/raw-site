// Données fictives du mode démo (reprises de la maquette). Jamais utilisées quand Firebase est branché.
import { SLOTS, encode, weekId } from './week.js';

const PRE = { a: [21, 23.5], b: [19, 23], c: [20, 22], d: [21, 25], e: [22, 24], f: [18.5, 20.5], g: [14, 18], h: [9, 12], i: [10, 13] };
const toSlots = (k) => encode(SLOTS.map((t) => k.split('+').some((x) => !!PRE[x] && PRE[x][0] <= t && t < PRE[x][1])));

const MEMBERS = [
  ['korvak', 'Korvak', 'Templar', 'Commandant', 'Fondateur de RAW. Tank depuis toujours, râleur certifié, cœur tendre.', '52 300', '2023', '2 655'],
  ['brumelune', 'Brumelune', 'Chanter', "Officier d'élite", 'Officier raid. Écrit les fiches strat et les comptes rendus du dimanche.', '50 100', '2023', '2 610'],
  ['miellou', 'Miellou', 'Chanter', "Officier d'élite", 'Officier recrutement et animatrice des soirées screenshots.', '45 600', '2024', '2 540'],
  ['kaelys', 'Kaelys', 'Cleric', 'Soldat', 'Soigneuse du groupe A. Ne laisse jamais personne mourir, sauf exprès.', '51 800', '2024', '2 630'],
  ['nox', 'Nox', 'Sorcerer', 'Soldat', 'Top DPS la plupart des soirs, et il le rappelle souvent.', '53 000', '2024', '2 670'],
  ['rokh', 'Rokh', 'Gladiator', 'Soldat', 'Arrivé en novembre. Fonce dans le tas, apprend vite.', '49 400', '2025', '2 480'],
  ['bramble', 'Bramble', 'Templar', 'Soldat', 'Tank du groupe B, spécialiste des boss qui tapent fort.', '47 900', '2024', '2 590'],
  ['selvane', 'Selvane', 'Cleric', 'Soldat', 'Gagnante du concours de tenues. Soigne en musique.', '46 300', '2025', '2 520'],
  ['vaelith', 'Vaelith', 'Assassin', 'Soldat', 'Joue surtout en Hard. Toujours dans le dos du boss.', '48 700', '2024', '2 600'],
  ['lysandre', 'Lysandre', 'Spiritmaster', 'Soldat', 'Son familier a plus de fans que lui.', '47 500', '2024', '2 560'],
  ['tiwa', 'Tiwa', 'Ranger', 'Soldat', "En période d'essai. Spécialiste des adds volants.", '44 200', '2025', '2 410'],
  ['pepite', 'Pépite', 'Sorcerer', 'Soldat', 'Collectionneuse de montures et de records de dégâts.', '50 600', '2024', '2 615'],
  ['grumpf', 'Grumpf', 'Gladiator', 'Soldat', 'Grogne beaucoup, ne rate jamais un raid.', '46 900', '2024', '2 550'],
  ['orm', 'Orm', 'Ranger', 'Soldat', 'Discret, précis, toujours à l’heure.', '45 100', '2025', '2 450']
];

const RAID = {
  korvak: ['NH', 'a,a,b,g+a,c+h,,'], bramble: ['NH', ',a,,a,b,b,'], brumelune: ['NH', 'a,a,,a,a,,'], miellou: ['N', ',a,b,e,,a,'],
  kaelys: ['NH', 'h+a,a,a,g+d,g,,a'], selvane: ['NH', ',a,,a,c,,'], rokh: ['NH', 'd,a,a,i+a,g+a,,'], tiwa: ['N', ',b,b,e,,,'],
  nox: ['NH', 'a,a,,g+a,g+b,a,'], vaelith: ['H', ',d,,a,a,,b'], grumpf: ['NH', 'a,a,,,a,,'], lysandre: ['NH', ',a,c,a,a,,'],
  orm: ['N', 'b,,,a,a,c,'], pepite: ['NH', ',a,,g+d,a,,']
};
const PVP = {
  korvak: 'c,,a,g,g+a,,', bramble: ',c,,g,g,b,', brumelune: 'a,,,g+a,g,,', miellou: ',,b,g,g,a,', kaelys: ',,a,g,g,,', selvane: ',a,,g,c,,',
  rokh: 'd,,a,g+a,g,,', tiwa: ',b,b,g,,,', nox: 'a,,,g+a,g,a,', vaelith: ',d,,g,g+a,,b', grumpf: ',,,g,a,,', lysandre: ',,c,g,a,,',
  orm: 'b,,,g,g,c,', pepite: ',,,g+d,g,,'
};

export function seed() {
  const w = weekId();
  const db = {};
  for (const m of MEMBERS) {
    const [id, name, cls, rank, bio, cp, since, ilvl] = m;
    db['members/' + id] = { name, cls, rank, bio, cp, since, ilvl, build: '', stigma: '', joined: id === 'miellou' ? '2024-' + new Date().toISOString().slice(5, 10) : since + '-03-1' + (id.length % 9) };
    db['chars/' + id] = { owner: id, name, cls, cp, mode: RAID[id][0] };
    db['planning/' + w + '/raid/' + id] = { owner: id, days: RAID[id][1].split(',').map(toSlots) };
    db['planning/' + w + '/pvp/' + id] = { owner: id, days: PVP[id].split(',').map(toSlots) };
  }
  db['settings/raidNotify'] = { on: true, at: '18h' };
  const posts = [
    ['2026-12-11', 'Actus du jeu', 'Aperçu de la Saison 2 : arrivée le 16 décembre', "Nouvelle classe Brawler, expéditions Dying Dramata's Nest et Cradle of Nihility, Abysse Outland et Middle Layer. Logement et sanctuaire Chalice of Muspel en janvier.", 'Site officiel'],
    ['2026-12-09', 'Actus du jeu', 'Maintenance hebdomadaire mercredi matin', 'Serveurs coupés de 6h à 8h, juste avant la remise à zéro du planning.', 'Site officiel'],
    ['2026-12-06', 'Soirée raid', 'Deux groupes complets trois soirs de suite', 'Jeudi, vendredi et samedi lancés à 21h pile. Merci pour le planning rempli à temps.', 'Brumelune'],
    ['2026-12-03', 'Annonce', 'Le planning passe aux horaires', 'Indiquez votre créneau pour chaque soir. Retours bienvenus sur le Discord.', 'Korvak'],
    ['2026-12-01', 'Soirée raid', 'Soirée découverte du nouveau raid', 'Deux groupes, beaucoup de rires et des fiches strat à compléter.', 'Brumelune'],
    ['2026-11-28', 'Vie de guilde', 'Soirée screenshots et concours de tenues', 'Bravo à Selvane pour sa tenue de chasseresse, les photos sont dans la galerie.', 'Miellou'],
    ['2026-11-24', 'Annonce', 'Recrutement : on cherche des Clerics', 'Le groupe B manque de soin certains soirs, on ouvre deux places.', 'Korvak'],
    ['2026-11-20', 'Vie de guilde', 'Bienvenue à Rokh et Tiwa', "Deux nouveaux visages à l'essai pour un mois, réservez-leur un bon accueil.", 'Miellou']
  ];
  posts.forEach((p, i) => { db['posts/p' + i] = { date: p[0], cat: p[1], title: p[2], text: p[3], author: p[4] }; });
  const ev = [
    ['2026-12-10', 'raid', 'Krao Hard · 21h'], ['2026-12-17', 'raid', 'Krao Hard · 21h'], ['2026-12-13', 'raid', 'Draupnir · 21h'], ['2026-12-20', 'raid', 'Draupnir · 21h'],
    ['2026-12-12', 'pvp', 'Abysses · 14h'], ['2026-12-19', 'pvp', 'Abysses · 14h'], ['2026-12-26', 'pvp', 'Abysses · 14h'], ['2026-12-13', 'pvp', 'Champ de bataille · 15h'], ['2026-12-27', 'pvp', 'Champ de bataille · 15h'],
    ['2026-12-16', 'jeu', 'Saison 2 : « Deux cieux, une seule gloire »'], ['2026-12-18', 'jeu', "Début de l'événement d'hiver"],
    ['2026-12-19', 'guilde', 'Soirée screenshots · 21h'], ['2026-12-24', 'guilde', 'Pas de raid, joyeux réveillon'], ['2026-12-31', 'guilde', 'Soirée du Nouvel An · 22h']
  ];
  ev.forEach((e, i) => { db['events/e' + i] = { date: e[0], cat: e[1], t: e[2] }; });
  db['polls/demo'] = {
    question: 'Quel soir pour le premier Sanctuaire Ludra en Hard ?', open: true, discord: true, sent: false, created: '2026-12-11', by: 'Brumelune', closeAt: new Date(Date.now() + 2 * 86400000).toISOString(),
    options: [{ k: 'Mer', label: 'Mercredi 16 déc. · 21h' }, { k: 'Jeu', label: 'Jeudi 17 déc. · 21h' }, { k: 'Ven', label: 'Vendredi 18 déc. · 21h' }, { k: 'Sam', label: 'Samedi 19 déc. · 21h' }, { k: 'Dim', label: 'Dimanche 20 déc. · 21h' }]
  };
  db['polls/old1'] = { question: 'Quelle heure de début pour les raids de semaine ?', open: false, options: [], result: '21h00 · 11 votes sur 14', closedAt: '2026-12-02', created: '2026-11-28' };
  db['polls/old2'] = { question: 'Thème de la soirée screenshots', open: false, options: [], result: "Tenues d'hiver · 8 votes sur 13", closedAt: '2026-11-18', created: '2026-11-14' };
  const votes = { brumelune: 'Jeu', miellou: 'Jeu', kaelys: 'Sam', nox: 'Jeu', rokh: 'Ven', bramble: 'Sam', selvane: 'Jeu', vaelith: 'Sam', lysandre: 'Mer', tiwa: 'Jeu', pepite: 'Ven', grumpf: 'Jeu', orm: 'Dim' };
  Object.entries(votes).forEach(([u, k]) => { db['polls/demo/votes/' + u] = { k, name: MEMBERS.find((m) => m[0] === u)[1] }; });
  const recs = [
    ['Ysolde', 'ysolde', 'Cleric', '2 520', 'Normal + Hard', '2026-12-09', 'contact', ''],
    ['Faelan', 'faelan_', 'Templar', '2 470', 'Normal', '2026-12-08', 'contact', ''],
    ['Rokh', 'rokh.gg', 'Gladiator', '2 480', 'Normal + Hard', '2026-11-18', 'trial', '2026-12-18'],
    ['Tiwa', 'tiwa', 'Ranger', '2 410', 'Normal', '2026-11-20', 'trial', '2026-12-20'],
    ['Selvane', 'selvane', 'Cleric', '2 520', 'Normal + Hard', '2026-11-02', 'ok', '']
  ];
  recs.forEach((r, i) => { db['applications/a' + i] = { name: r[0], discord: r[1], cls: r[2], ilvl: r[3], mode: r[4], date: r[5], status: r[6], trialEnd: r[7], days: [], msg: '' }; });
  return db;
}
