// Couche de données : Firestore si Firebase est configuré, sinon un mode démo
// qui garde tout dans le navigateur (localStorage) avec les données de la maquette.
import { useEffect, useState } from 'react';
import { seed } from './seed.js';
import { memberCards } from './members.js';

// Config publique du projet Firebase de RAW (ces valeurs finissent de toute façon dans le navigateur).
// Les variables VITE_FIREBASE_* de Vercel ne servent que si elles sont bien formées.
const RAW_FIREBASE = {
  apiKey: 'AIzaSyAV1rRyAlJ4F4wN-BP33H9P7yhnO1oNURg',
  authDomain: 'raw-site-f932e.firebaseapp.com',
  projectId: 'raw-site-f932e',
  appId: '1:355297491356:web:8a2ddf1b6c00b2e04ff059'
};
const clean = (v) => (v || '').trim().replace(/^["']|["']$/g, '').trim();
const pick = (v, ok, dflt) => (ok.test(clean(v)) ? clean(v) : dflt);
const demoBuild = import.meta.env.VITE_DEMO === '1';
const cfg = demoBuild ? {} : {
  apiKey: pick(import.meta.env.VITE_FIREBASE_API_KEY, /^AIza[\w-]{35}$/, RAW_FIREBASE.apiKey),
  authDomain: pick(import.meta.env.VITE_FIREBASE_AUTH_DOMAIN, /^[\w.-]+\.(firebaseapp\.com|web\.app)$/, RAW_FIREBASE.authDomain),
  projectId: pick(import.meta.env.VITE_FIREBASE_PROJECT_ID, /^[a-z0-9-]{4,40}$/, RAW_FIREBASE.projectId),
  appId: pick(import.meta.env.VITE_FIREBASE_APP_ID, /^1:\d+:web:[0-9a-f]+$/, RAW_FIREBASE.appId)
};
/** Pour le diagnostic : fin de la clé réellement utilisée (publique). */
export const keyHint = cfg.apiKey ? cfg.apiKey.length + '…' + cfg.apiKey.slice(-4) : '';

export const isDemo = !cfg.apiKey || !cfg.projectId;

let fb = null; // { app, db, auth, fs, au }
export async function firebase() {
  if (isDemo) return null;
  if (fb) return fb;
  const [{ initializeApp }, fs, au] = await Promise.all([
    import('firebase/app'), import('firebase/firestore'), import('firebase/auth')
  ]);
  const app = initializeApp(cfg);
  fb = { app, db: fs.initializeFirestore(app, { ignoreUndefinedProperties: true }), auth: au.getAuth(app), fs, au };
  return fb;
}

// ---------- mode démo ----------
const KEY = 'raw-demo-db-v1';
const listeners = new Set();
let mem = null;
function load() {
  if (mem) return mem;
  try { mem = JSON.parse(localStorage.getItem(KEY)); } catch { mem = null; }
  if (!mem) mem = seed();
  return mem;
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch { /* quota */ }
  listeners.forEach((l) => l());
}
export function resetDemo() { mem = seed(); save(); }
const isCol = (path) => path.split('/').length % 2 === 1;
function demoRead(path) {
  const m = load();
  if (!isCol(path)) return m[path] ? { id: path.split('/').pop(), ...m[path] } : null;
  const pre = path + '/';
  return Object.keys(m)
    .filter((k) => k.startsWith(pre) && !k.slice(pre.length).includes('/'))
    .map((k) => ({ id: k.slice(pre.length), ...m[k] }));
}

// ---------- API commune ----------
/** Écoute un document ("a/b") ou une collection ("a/b/c"). Renvoie la fonction d'arrêt. */
export function watch(path, cb) {
  if (isDemo) {
    const run = () => cb(demoRead(path));
    listeners.add(run);
    run();
    return () => listeners.delete(run);
  }
  let stop = () => {};
  let dead = false;
  firebase().then(({ db, fs }) => {
    if (dead) return;
    const onErr = (e) => { console.warn('[RAW] lecture refusée', path, e.code); cb(isCol(path) ? [] : null); };
    if (isCol(path)) {
      stop = fs.onSnapshot(fs.collection(db, path), (s) => cb(s.docs.map((d) => ({ id: d.id, ...d.data() }))), onErr);
    } else {
      stop = fs.onSnapshot(fs.doc(db, path), (d) => cb(d.exists() ? { id: d.id, ...d.data() } : null), onErr);
    }
  });
  return () => { dead = true; stop(); };
}

/** Écrit (fusionne) un document. */
export async function put(path, data) {
  if (isDemo) { const m = load(); m[path] = { ...(m[path] || {}), ...data }; save(); return; }
  const { db, fs } = await firebase();
  await fs.setDoc(fs.doc(db, path), data, { merge: true });
}

/** Ajoute un document avec un identifiant automatique. */
export async function add(colPath, data) {
  if (isDemo) {
    const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    const m = load(); m[colPath + '/' + id] = data; save(); return id;
  }
  const { db, fs } = await firebase();
  const r = await fs.addDoc(fs.collection(db, colPath), data);
  return r.id;
}

/** Supprime un document. */
export async function remove(path) {
  if (isDemo) { const m = load(); delete m[path]; save(); return; }
  const { db, fs } = await firebase();
  await fs.deleteDoc(fs.doc(db, path));
}

/** Hook React : données d'un document ou d'une collection (undefined pendant le chargement). */
export function useWatch(path) {
  const [data, setData] = useState(undefined);
  useEffect(() => {
    if (!path) { setData(undefined); return undefined; }
    setData(undefined);
    return watch(path, setData);
  }, [path]);
  return data;
}

/** Membres : lus directement par un membre connecté, sinon via la liste publique du serveur. */
export function usePublicMembers(signedIn) {
  const direct = useWatch(isDemo || signedIn ? 'members' : null);
  const chars = useWatch(isDemo || signedIn ? 'chars' : null);
  const [remote, setRemote] = useState(undefined);
  useEffect(() => {
    if (isDemo || signedIn) return;
    fetch('/api/members').then((r) => (r.ok ? r.json() : [])).then(setRemote).catch(() => setRemote([]));
  }, [signedIn]);
  if (isDemo || signedIn) return direct && chars ? memberCards(direct, chars) : direct;
  return remote;
}
