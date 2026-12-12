// Vercel serverless proxy: API key එක browser එකට පේන්නේ නෑ
export default async function handler(req, res) {
  const q = String(req.query.q || '').trim().slice(0, 80);
  const page = Math.max(1, parseInt(req.query.page, 10) || 1);
  const key = process.env.SASA_API_KEY;
  if (!key) return res.status(500).json({ error: 'SASA_API_KEY set කරලා නෑ' });
  if (!q) return res.status(400).json({ error: 'q අවශ්‍යයි' });
  const url = new URL('https://sasa-dev-api.xyz/api/animost-lk/search');
  url.search = new URLSearchParams({ apikey: key, q, page });
  try {
    const r = await fetch(url);
    const data = await r.json();
    res.setHeader('Cache-Control', 's-maxage=300');
    res.status(r.status).json(data);
  } catch {
    res.status(502).json({ error: 'API එක respond කරන්නේ නෑ' });
  }
}
