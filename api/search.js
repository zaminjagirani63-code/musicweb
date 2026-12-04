// Vercel server function: API key yahan chhupi rehti hai
module.exports = async (req, res) => {
  const q = String(req.query.q || '').trim().slice(0, 100);
  const key = process.env.YOUTUBE_API_KEY;
  if (!q) return res.status(400).json({ error: 'Song ka naam likhein' });
  if (!key) return res.status(500).json({ error: 'YOUTUBE_API_KEY set nahi hai' });
  const p = new URLSearchParams({ part: 'snippet', type: 'video', videoEmbeddable: 'true', videoCategoryId: '10', maxResults: '20', q, key });
  try {
    const r = await fetch('https://www.googleapis.com/youtube/v3/search?' + p);
    const data = await r.json();
    if (r.ok) res.setHeader('Cache-Control', 's-maxage=86400');
    res.status(r.status).json(data);
  } catch (e) {
    res.status(502).json({ error: 'YouTube se rabta nahi hua' });
  }
};
