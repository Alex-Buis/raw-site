// Avatars de classe (page Membres) : petits emblèmes en SVG, couleurs proches des icônes du jeu.
const D = {
  Templar: ['#6E9BFF', 'M12 2.5l7.5 3v5.5c0 4.8-3.2 8.6-7.5 10.5-4.3-1.9-7.5-5.7-7.5-10.5V5.5z M9 9l6 6 M15 9l-6 6'],
  Cleric: ['#E8C15A', 'M7.5 4c-2.5 4-1.5 9.5 2 11.5 M16.5 4c2.5 4 1.5 9.5-2 11.5 M9.5 15.5h5 M10.5 8v7.5 M13.5 8v7.5 M9 19h6 M12 15.5V19 M6 3.5l1.5.5 M18 3.5l-1.5.5'],
  Chanter: ['#F0954A', 'M12 2.5c2.2 3.2 5.5 5.3 5.5 9.5a5.5 5.5 0 0 1-11 0c0-4.2 3.3-6.3 5.5-9.5z M12 10c1.2 1.8 2.3 3 2.3 5a2.3 2.3 0 0 1-4.6 0c0-2 1.1-3.2 2.3-5z M7 21h10'],
  Ranger: ['#4FD1B8', 'M7 3c7.5 3.5 7.5 14.5 0 18 M7 3v18 M3.5 12H19 M16 9l3 3-3 3'],
  Spiritmaster: ['#E879D9', 'M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z M12 9.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5z'],
  Sorcerer: ['#A78BFA', 'M12 4.5c2.2 3 2.2 7.5 0 10.5-2.2-3-2.2-7.5 0-10.5z M4.5 8.5c4.2 0 6.5 3.2 7.5 6.5-4.2 0-7.5-2.2-7.5-6.5z M19.5 8.5c-4.2 0-6.5 3.2-7.5 6.5 4.2 0 7.5-2.2 7.5-6.5z M6 19h12'],
  Assassin: ['#6EE7A0', 'M5 3l9.5 9.5 M19 3l-9.5 9.5 M12.5 14.5l4 4 M11.5 14.5l-4 4 M15 17l2-2 M9 17l-2-2 M17.5 19.5l2 2 M6.5 19.5l-2 2'],
  Gladiator: ['#F87171', 'M12 2l1.8 2.5V15h-3.6V4.5z M7.5 15h9 M12 15v4.5 M10.5 21h3'],
  Brawler: ['#FBBF24', 'M7 11V8a1.8 1.8 0 0 1 3.6 0v2.5 M10.6 10V7a1.8 1.8 0 0 1 3.6 0v3 M14.2 10V8a1.8 1.8 0 0 1 3.6 0v5.5a7 7 0 0 1-7 7H10a4 4 0 0 1-4-4v-3a1.8 1.8 0 0 1 3.6 0']
};

export const classColor = (cls) => (D[cls] || ['#A1A1AA'])[0];

export function ClassAvatar({ cls, size = 56, name = '' }) {
  const d = D[cls];
  const c = d ? d[0] : '#A1A1AA';
  return (
    <div aria-hidden="true" style={{ width: size, height: size, flex: '0 0 ' + size + 'px', borderRadius: 999, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'radial-gradient(circle at 50% 40%, ' + c + '33, #17171B 70%)', border: '2px solid ' + c, boxShadow: '0 0 14px ' + c + '40' }}>
      {d ? (
        <svg width={size * 0.56} height={size * 0.56} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={d[1]} /></svg>
      ) : (
        <span style={{ color: c, fontWeight: 700, fontSize: size * 0.32 }}>{(name || '?').slice(0, 2).toUpperCase()}</span>
      )}
    </div>
  );
}
