// Étape 1 de la connexion : on envoie le membre sur Discord.
import crypto from 'node:crypto';
import { siteUrl } from '../_lib/admin.js';

export default function handler(req, res) {
  const state = crypto.randomBytes(16).toString('hex');
  const params = new URLSearchParams({
    client_id: process.env.DISCORD_CLIENT_ID || '',
    response_type: 'code',
    redirect_uri: siteUrl(req) + '/api/auth/callback',
    scope: 'identify guilds.members.read',
    state,
    prompt: 'none'
  });
  res.setHeader('Set-Cookie', `raw_state=${state}; Path=/api/auth; HttpOnly; Secure; SameSite=Lax; Max-Age=600`);
  res.writeHead(302, { Location: 'https://discord.com/oauth2/authorize?' + params });
  res.end();
}
