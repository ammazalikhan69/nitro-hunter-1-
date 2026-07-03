import { getIronSession } from 'iron-session';
import { sessionOptions } from '../../lib/session';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Method not allowed' });
  }

  const { token } = req.body;
  if (!token || token.trim().length < 10) {
    return res.status(400).json({ success: false, error: 'Token is required' });
  }

  const trimmedToken = token.trim();

  let discordRes;
  try {
    discordRes = await fetch('https://discord.com/api/v10/users/@me', {
      headers: {
        Authorization: trimmedToken,
        'Content-Type': 'application/json',
      },
    });
  } catch (err) {
    return res.status(502).json({
      success: false,
      error: 'Could not reach Discord. Check that outbound HTTPS is allowed on this host.',
    });
  }

  if (discordRes.status !== 200) {
    return res.status(200).json({ success: false, error: 'Invalid or expired token' });
  }

  const data = await discordRes.json();
  if (!data.username) {
    return res.status(200).json({ success: false, error: 'Invalid or expired token' });
  }

  const username = data.global_name || data.username;
  const avatar = data.avatar
    ? `https://cdn.discordapp.com/avatars/${data.id}/${data.avatar}.png?size=128`
    : '';

  const session = await getIronSession(req, res, sessionOptions);
  session.token = trimmedToken;
  session.username = username;
  session.avatar = avatar;
  await session.save();

  return res.status(200).json({ success: true, username, avatar });
}
