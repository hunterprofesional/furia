export default async function handler(req, res) {
  const ip = (req.query.ip || '95.173.173.155').toString();
  const port = (req.query.port || '27015').toString();
  // Basic validation to avoid open proxy abuse
  const allowed = new Set(['95.173.173.155:27015', '95.173.173.154:27015', '95.173.173.51:27015']);
  const key = `${ip}:${port}`;
  if (!allowed.has(key)) {
    res.status(400).json({ success: false, error: 'Server not allowed' });
    return;
  }

  const url = `http://tracker.oyunyoneticisi.com/api.php?ip=${encodeURIComponent(ip)}&port=${encodeURIComponent(port)}`;
  try {
    const r = await fetch(url, { headers: { 'User-Agent': 'furia-web-status/1.0' } });
    const text = await r.text();
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Cache-Control', 's-maxage=15, stale-while-revalidate=30');
    res.status(r.status).send(text);
  } catch (e) {
    res.status(502).json({ success: false, error: 'Status source unreachable' });
  }
}
