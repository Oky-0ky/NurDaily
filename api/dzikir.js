const { meta, data } = require('../Dzikir Pagi & Petang.json');

const allowedWaktu = new Set(['pagi', 'petang']);

module.exports = (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET, OPTIONS');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const waktuParam = req.query && req.query.waktu;
  if (waktuParam !== undefined) {
    if (typeof waktuParam !== 'string' || !allowedWaktu.has(waktuParam.toLowerCase())) {
      return res.status(400).json({
        error: 'Parameter waktu harus bernilai "pagi" atau "petang".',
      });
    }
  }

  const waktu = typeof waktuParam === 'string' ? waktuParam.toLowerCase() : undefined;
  const filteredData = waktu
    ? data.filter((item) => Array.isArray(item.waktu) && item.waktu.includes(waktu))
    : data;

  return res.status(200).json({ meta, data: filteredData });
};
