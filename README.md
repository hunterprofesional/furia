# Furia CS 1.6 Web Sitesi

Vercel'de yayınlamak için hazır statik site + 2 serverless API.

## İçerik
- `index.html` — Ana site (2 sunucu canlı durum + Top 15 tablo)
- `api/status.js` — OyunYoneticisi tracker API proxy (CORS/cache için)
- `api/top15.js` — FuriaZM Top 15 proxy (CORS/cache için)
- `vercel.json` — Vercel ayarı

## Sunucular
- 95.173.173.155:27015 (Zombie Plague)
- 95.173.173.154:27015 (Zombie Escape)

## Vercel ile yayınlama
1. Bu klasörü bir GitHub reposuna yükle (veya Vercel'e doğrudan import et).
2. Vercel'de "New Project" -> repoyu seç -> Deploy.
3. Ek ayar gerekmez (framework: Other).

## Notlar
- Sunucu durumu `tracker.oyunyoneticisi.com` üzerinden çekilir.
- Top 15 tablosu `furiazm.com/api/top15.php` üzerinden çekilir.
- Sayfa 45 saniyede bir sunucu durumunu, 2 dakikada bir Top 15'i yeniler.
