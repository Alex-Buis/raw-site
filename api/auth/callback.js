// Étape 2 : Discord nous renvoie ici. On vérifie le rôle de membre (AION) sur le serveur de la guilde,
// puis on fabrique un jeton Firebase avec le rang (Soldat, Officier d'élite, Commandant).
import { admin, env, siteUrl } from '../_lib/admin.js';

const cookie = (req, name) => {
  const m = (req.headers.cookie || '').match(new RegExp('(?:^|; )' + name + '=([^;]+)'));
  return m ? m[1] : '';
};

export default async function handler(req, res) {
  const base = siteUrl(req);
  const fail = (code, etape) => { res.writeHead(302, { Location: base + '/connexion?erreur=' + code + (etape ? '&etape=' + encodeURIComponent(String(etape).slice(0, 60)) : '') }); res.end(); };
  const url = new URL(req.url, base);
  if (url.searchParams.get('error')) return fail('denied');
  const code = url.searchParams.get('code');
  if (!code || !url.searchParams.get('state') || url.searchParams.get('state') !== cookie(req, 'raw_state')) return fail('state');

  let step = 'discord';
  try {
    const tok = await fetch('https://discord.com/api/oauth2/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        client_id: env('DISCORD_CLIENT_ID'), client_secret: env('DISCORD_CLIENT_SECRET'),
        grant_type: 'authorization_code', code, redirect_uri: base + '/api/auth/callback'
      })
    }).then((r) => r.json());
    // Code court seulement (ex. invalid_client), jamais de secret.
    if (!tok.access_token) return fail('server', 'discord-' + (tok.error || 'jeton'));

    const r = await fetch('https://discord.com/api/users/@me/guilds/' + env('DISCORD_GUILD_ID') + '/member', {
      headers: { Authorization: 'Bearer ' + tok.access_token }
    });
    if (r.status === 404) return fail('guild');
    if (!r.ok) return fail('server', 'membre-' + r.status);
    const m = await r.json();
    const roles = m.roles || [];
    // Chaque variable peut contenir plusieurs ID de rôles séparés par des virgules (ou rester vide).
    const has = (v) => (v || '').split(',').map((x) => x.trim()).filter(Boolean).some((id) => roles.includes(id));
    // DISCORD_ADMIN_IDS : ID d'utilisateurs Discord qui sont Commandant sur le site seulement.
    const siteAdmin = env('DISCORD_ADMIN_IDS').split(',').map((x) => x.trim()).includes(m.user.id);
    // shown = rang affiché (celui des rôles Discord) ; rank = droits sur le site (un admin du site est Commandant en coulisse).
    const shown = has(env('DISCORD_ROLE_COMMANDER')) ? 'Commandant'
      : has(env('DISCORD_ROLE_OFFICER')) ? "Officier d'élite" : 'Soldat';
    const rank = siteAdmin ? 'Commandant' : shown;
    if (rank === 'Soldat' && !has(env('DISCORD_ROLE_MEMBER'))) return fail('role');
    const name = (m.nick || m.user.global_name || m.user.username || 'Membre').slice(0, 32);
    const uid = 'discord_' + m.user.id;

    step = 'firebase';
    const { db, auth } = admin();
    const ref = db.doc('members/' + uid);
    const snap = await ref.get();
    const today = new Date().toISOString().slice(0, 10);
    const joined = (m.joined_at || '').slice(0, 10) || today;
    if (!snap.exists) {
      await ref.set({ name, rank: shown, cls: '', cp: '', ilvl: '', bio: '', build: '', stigma: '', joined, since: joined.slice(0, 4) });
    } else {
      await ref.set({ name, rank: shown }, { merge: true });
    }
    await db.doc('accounts/' + uid).set({ discordId: m.user.id, lastLogin: today }, { merge: true });

    step = 'jeton';
    const token = await auth.createCustomToken(uid, { rank, shown, name });
    res.setHeader('Set-Cookie', 'raw_state=; Path=/api/auth; Max-Age=0');
    res.writeHead(302, { Location: base + '/connexion#token=' + encodeURIComponent(token) });
    res.end();
  } catch (e) {
    console.error(e);
    fail('server', step + '-' + ((e && (e.code || e.errorInfo?.code)) || 'erreur'));
  }
}
