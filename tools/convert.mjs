// Convertit une page de la maquette (.dc.html) en vue JSX React.
// Usage : node tools/convert.mjs <maquette-dir> <out-dir>
import { parse } from 'parse5';
import fs from 'fs';
import path from 'path';

const [, , inDir, outDir] = process.argv;

const ROUTES = {
  Main: '/', Actus: '/actus', Galerie: '/galerie', Membres: '/membres', Recrutement: '/recrutement',
  MaSemaine: '/ma-semaine', Planning: '/planning', PvP: '/pvp', Raids: '/compos', Calendrier: '/calendrier',
  Sondages: '/sondages', Liens: '/liens', Officiers: '/officiers', Confidentialite: '/confidentialite',
  CGU: '/cgu', Connexion: '/connexion', '404': '/404'
};

const ATTR = {
  class: 'className', for: 'htmlFor', tabindex: 'tabIndex', readonly: 'readOnly', maxlength: 'maxLength',
  minlength: 'minLength', autocomplete: 'autoComplete', colspan: 'colSpan', rowspan: 'rowSpan',
  inputmode: 'inputMode', enterkeyhint: 'enterKeyHint', spellcheck: 'spellCheck', crossorigin: 'crossOrigin',
  srcset: 'srcSet', novalidate: 'noValidate', autofocus: 'autoFocus', 'xlink:href': 'xlinkHref',
  onclick: 'onClick', onmousedown: 'onMouseDown', onmouseenter: 'onMouseEnter', onmouseleave: 'onMouseLeave',
  onmousemove: 'onMouseMove', onsubmit: 'onSubmit', onchange: 'onChange', oninput: 'onInput', onkeydown: 'onKeyDown',
  onpointerdown: 'onPointerDown', onpointerenter: 'onPointerEnter', onfocus: 'onFocus', onblur: 'onBlur',
  datetime: 'dateTime', allowfullscreen: 'allowFullScreen', frameborder: 'frameBorder', 'accept-charset': 'acceptCharset',
  contenteditable: 'contentEditable', hidden: 'hidden'
};
const NO_TEXT = new Set(['table', 'thead', 'tbody', 'tfoot', 'tr', 'colgroup', 'select', 'svg', 'g', 'defs', 'ul', 'ol', 'dl']);
const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);

const camel = (s) => s.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
const HOLE = /\{\{\s*([^}]*?)\s*\}\}/g;

function expr(src, scope) {
  src = src.trim();
  if (/^(true|false|null|-?\d+(\.\d+)?)$/.test(src)) return src;
  if (/^['"]/.test(src)) return src;
  const root = src.split('.')[0];
  return scope.has(root) ? src : 'v.' + src;
}

function styleObj(str) {
  const parts = [];
  for (const decl of str.split(';')) {
    const i = decl.indexOf(':');
    if (i < 0) continue;
    const k = decl.slice(0, i).trim();
    const val = decl.slice(i + 1).trim();
    if (!k) continue;
    const key = k.startsWith('--') ? JSON.stringify(k) : (k.startsWith('-webkit-') ? 'Webkit' + camel(k.slice(8)).replace(/^./, (c) => c.toUpperCase()) : camel(k));
    parts.push(key + ': ' + JSON.stringify(val));
  }
  return '{{ ' + parts.join(', ') + ' }}';
}

function attrValue(name, value, scope) {
  const holes = [...value.matchAll(HOLE)];
  if (holes.length === 1 && holes[0][0] === value.trim()) {
    const e = expr(holes[0][1], scope);
    if (name === 'style') return '{css(' + e + ')}';
    return '{' + e + '}';
  }
  if (holes.length) {
    const tpl = value.replace(/`/g, '\\`').replace(HOLE, (_, h) => '${' + expr(h, scope) + '}');
    if (name === 'style') return '{css(`' + tpl + '`)}';
    return '{`' + tpl + '`}';
  }
  if (name === 'style') return styleObj(value);
  return JSON.stringify(value).replace(/^"|"$/g, '"');
}

function textOut(t, scope) {
  const s = t.replace(/\s+/g, ' ');
  if (!s.trim()) return s ? '{" "}' : '';
  const out = [];
  let last = 0;
  for (const m of s.matchAll(HOLE)) {
    if (m.index > last) out.push(lit(s.slice(last, m.index)));
    out.push('{' + expr(m[1], scope) + '}');
    last = m.index + m[0].length;
  }
  if (last < s.length) out.push(lit(s.slice(last)));
  return out.join('');
}
function lit(s) {
  if (/^[^{}<>"'&\s][^{}<>&]*[^{}<>&\s]$|^[^{}<>&\s]$/.test(s)) return s;
  return '{' + JSON.stringify(s) + '}';
}

let linkUsed = false;
function node(n, scope, parentTag, ind) {
  if (n.nodeName === '#comment') return '';
  if (n.nodeName === '#text') return NO_TEXT.has(parentTag) ? '' : textOut(n.value, scope);
  const tag = n.tagName;
  const pad = '  '.repeat(ind);
  const attrs = Object.fromEntries(n.attrs.map((a) => [a.name, a.value]));
  const kids = (sc, p = tag) => n.childNodes.map((c) => node(c, sc, p, ind + 1)).filter(Boolean).join('\n' + pad + '  ');

  if (tag === 'template' && 'data-sc' in attrs) {
    // sc-for / sc-if réécrits en <template> pour survivre au parseur dans les tableaux
    const fake = { ...n, tagName: attrs['data-sc'], attrs: n.attrs.filter((a) => a.name !== 'data-sc'), childNodes: n.content.childNodes };
    return node(fake, scope, parentTag, ind);
  }
  if (tag === 'sc-for') {
    const list = expr(attrs.list.match(/\{\{\s*(.*?)\s*\}\}/)[1], scope);
    const as = attrs.as;
    const sc = new Set(scope); sc.add(as);
    return '{(' + list + ' || []).map((' + as + ', ' + as + '_i) => (\n' + pad + '  <Fragment key={' + as + '_i}>\n' + pad + '  ' + kids(sc, parentTag) + '\n' + pad + '  </Fragment>\n' + pad + '))}';
  }
  if (tag === 'sc-if') {
    const cond = expr(attrs.value.match(/\{\{\s*(.*?)\s*\}\}/)[1], scope);
    return '{' + cond + ' ? (\n' + pad + '  <>\n' + pad + '  ' + kids(scope, parentTag) + '\n' + pad + '  </>\n' + pad + ') : null}';
  }

  let outTag = tag;
  const out = [];
  let isLink = false;
  if (tag === 'a' && attrs.href && /\.dc\.html/.test(attrs.href)) {
    const [file, hash] = attrs.href.split('#');
    const name = file.replace('./', '').replace('.dc.html', '');
    const to = (ROUTES[name] || '/') + (hash ? '#' + hash : '');
    outTag = 'Link';
    isLink = true;
    linkUsed = true;
    out.push('to=' + JSON.stringify(to));
  }
  // option selected -> handled on select
  if (tag === 'select') {
    const sel = n.childNodes.find((c) => c.tagName === 'option' && c.attrs.some((a) => a.name === 'selected'));
    if (sel && !('value' in attrs)) {
      const vAttr = sel.attrs.find((a) => a.name === 'value');
      const val = vAttr ? vAttr.value : sel.childNodes.map((c) => c.value || '').join('').trim();
      out.push('defaultValue=' + JSON.stringify(val));
    }
  }
  for (const [k0, val] of Object.entries(attrs)) {
    if (k0.startsWith('hint-')) continue;
    if (isLink && k0 === 'href') continue;
    if (tag === 'option' && k0 === 'selected') continue;
    let k = ATTR[k0] || k0;
    if (!ATTR[k0] && k0.includes('-') && !k0.startsWith('aria-') && !k0.startsWith('data-')) k = camel(k0);
    if (k0.includes(':') && !ATTR[k0]) continue;
    if ((tag === 'input' || tag === 'textarea') && k0 === 'value' && !HOLE.test(val)) k = 'defaultValue';
    HOLE.lastIndex = 0;
    if (tag === 'input' && k0 === 'checked') { out.push('defaultChecked'); continue; }
    if (val === '' && ['disabled', 'required', 'hidden', 'readonly', 'multiple', 'autofocus', 'novalidate', 'open', 'controls', 'muted', 'loop', 'playsinline'].includes(k0)) { out.push(k); continue; }
    if ((k0 === 'src' || k0 === 'href') && val.startsWith('./')) { out.push(k + '=' + JSON.stringify(val.slice(1))); continue; }
    out.push(k + '=' + attrValue(k0, val, scope));
  }
  const open = '<' + outTag + (out.length ? ' ' + out.join(' ') : '');
  if (tag === 'textarea') {
    const t = n.childNodes.map((c) => c.value || '').join('');
    return open + (t ? ' defaultValue=' + JSON.stringify(t) : '') + ' />';
  }
  if (VOID.has(tag)) return open + ' />';
  const inner = kids(scope);
  if (!inner) return open + ' />';
  return open + '>\n' + pad + '  ' + inner + '\n' + pad + '</' + outTag + '>';
}

const find = (n, f) => { if (f(n)) return n; for (const c of n.childNodes || []) { const r = find(c, f); if (r) return r; } };

fs.mkdirSync(outDir, { recursive: true });
const base = fs.readFileSync(path.join(inDir, '404.html'), 'utf8');
const css = (s) => s.slice(s.indexOf('<style>') + 7, s.indexOf('</style>'));
const baseRules = new Set(css(base).split('\n').map((l) => l.trim()).filter(Boolean));

for (const file of fs.readdirSync(inDir).filter((f) => f.endsWith('.html'))) {
  const name = file.replace('.html', '');
  const src = fs.readFileSync(path.join(inDir, file), 'utf8');
  const doc = parse(src.replace(/<sc-(for|if)\b/g, '<template data-sc="sc-$1"').replace(/<\/sc-(for|if)>/g, '</template>'));
  const main = find(doc, (n) => n.tagName === 'main');
  linkUsed = false;
  const body = main.childNodes.map((c) => node(c, new Set(), 'main', 2)).filter((x) => x && x !== '{" "}').join('\n    ');
  const comp = 'View' + name.replace(/^\d/, (d) => 'P' + d);
  const jsx = `// Généré depuis la maquette (${name}.dc.html) puis adapté à la main.
import { Fragment } from 'react';
${linkUsed ? "import { Link } from 'react-router-dom';\n" : ''}import { css } from '../lib/css.js';

export default function ${comp}({ v }) {
  return (
    <>
    ${body}
    </>
  );
}
`;
  fs.writeFileSync(path.join(outDir, name + '.view.jsx'), jsx);
  const extra = css(src).split('\n').map((l) => l.trim()).filter((l) => l && !baseRules.has(l));
  if (extra.length) fs.writeFileSync(path.join(outDir, name + '.css'), extra.join('\n') + '\n');
  // logique de la page, pour référence
  const m = src.match(/<script type="text\/x-dc" data-dc-script[^>]*>([\s\S]*?)<\/script>/);
  if (m) fs.writeFileSync(path.join(outDir, name + '.logic.txt'), m[1]);
  console.log('ok', name);
}
fs.writeFileSync(path.join(outDir, '_base.css'), [...baseRules].join('\n') + '\n');
