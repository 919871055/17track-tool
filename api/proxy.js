export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, 17token');
  if (req.method === 'OPTIONS') { res.status(200).end(); return; }
  const endpoint = req.query.endpoint || 'gettrackinfo';
  const ver = req.query.ver || 'v2.2';
  const token = req.headers['17token'] || '';
  const response = await fetch(`https://api.17track.net/track/${ver}/${endpoint}`, {
    method: 'POST',
    headers: { '17token': token, 'Content-Type': 'application/json' },
    body: JSON.stringify(req.body),
  });
  const data = await response.json();
  res.status(response.status).json(data);
}
```
