// Transforme une chaîne de style CSS ("a: b; c: d") en objet de style React.
const cache = new Map();
const camel = (s) => s.replace(/-([a-z])/g, (_, c) => c.toUpperCase());

export function css(str) {
  if (!str || typeof str !== 'string') return undefined;
  let o = cache.get(str);
  if (o) return o;
  o = {};
  let depth = 0, start = 0;
  const decls = [];
  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    if (ch === '(') depth++;
    else if (ch === ')') depth--;
    else if (ch === ';' && depth === 0) { decls.push(str.slice(start, i)); start = i + 1; }
  }
  decls.push(str.slice(start));
  for (const d of decls) {
    const i = d.indexOf(':');
    if (i < 0) continue;
    const k = d.slice(0, i).trim();
    const v = d.slice(i + 1).trim();
    if (!k) continue;
    if (k.startsWith('--')) o[k] = v;
    else if (k.startsWith('-webkit-')) o['Webkit' + camel(k.slice(8)).replace(/^./, (c) => c.toUpperCase())] = v;
    else o[camel(k)] = v;
  }
  if (cache.size > 5000) cache.clear();
  cache.set(str, o);
  return o;
}
