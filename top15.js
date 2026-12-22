export default async function handler(req, res) {
  try {
    const r = await fetch('https://furiazm.com/api/top15.php', { headers: { 'User-Agent': 'furia-web-top15/1.0' } });
    const text = await r.text();
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Cache-Control', 's-maxage=60, stale-while-revalidate=300');
    res.status(r.status).send(text);
  } catch (e) {
    res.status(502).json({ live: false, rows: [], message: 'Top15 kaynağına ulaşılamıyor.' });
  }
}
