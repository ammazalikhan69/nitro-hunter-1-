import { getIronSession } from 'iron-session';
import { sessionOptions } from '../../lib/session';

export default async function handler(req, res) {
  const session = await getIronSession(req, res, sessionOptions);

  if (!session.token) {
    return res.status(401).json({ error: 'Not authenticated' });
  }

  const code = (req.query.code || '').replace(/[^a-zA-Z0-9]/g, '');
  if (code.length < 8) {
    return res.status(400).json({ error: 'Invalid code' });
  }

  const link = `https://discord.gift/${code}`;

  let discordRes;
  try {
    discordRes = await fetch(
      `https://discord.com/api/v10/entitlements/gift-codes/${code}?with_application=false&with_subscription_plan=true`,
      {
        headers: {
          Authorization: session.token,
          'Content-Type': 'application/json',
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        },
      }
    );
  } catch {
    return res.status(200).json({ valid: false, rateLimited: false, code, link });
  }

  if (discordRes.status === 429) {
    return res.status(200).json({ valid: false, rateLimited: true, code, link, alreadyRedeemed: false, plan: null });
  }

  if (discordRes.status === 200) {
    const data = await discordRes.json();
    if (data.subscription_plan) {
      const redeemed = !!data.redeemed;
      const plan = data.subscription_plan.name || 'Nitro';
      return res.status(200).json({ valid: !redeemed, rateLimited: false, code, link, alreadyRedeemed: redeemed, plan });
    }
  }

  return res.status(200).json({ valid: false, rateLimited: false, code, link, alreadyRedeemed: false, plan: null });
}
