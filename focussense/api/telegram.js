// api/telegram.js - Vercel Serverless Function
// ✅ Tokens yahan safely stored hain (environment variables me)

const BOT_TOKEN = process.env.BOT_TOKEN;
const CHAT_ID = process.env.CHAT_ID;

export default async function handler(req, res) {
  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }
  
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }
  
  // Check if credentials are configured
  if (!BOT_TOKEN || !CHAT_ID) {
    console.error('❌ Telegram credentials missing!');
    return res.status(500).json({ error: 'Telegram not configured' });
  }
  
  const { type } = req.query;
  const file = req.body?.photo || req.body?.video;
  
  if (!file) {
    return res.status(400).json({ error: 'No file provided' });
  }
  
  try {
    const formData = new FormData();
    formData.append('chat_id', CHAT_ID);
    
    if (type === 'photo') {
      formData.append('photo', file);
      const response = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendPhoto`, {
        method: 'POST',
        body: formData
      });
      const result = await response.json();
      return res.status(200).json(result);
    } 
    else if (type === 'video') {
      formData.append('video', file);
      const response = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendVideo`, {
        method: 'POST',
        body: formData
      });
      const result = await response.json();
      return res.status(200).json(result);
    }
    
    return res.status(400).json({ error: 'Invalid type' });
  } catch (error) {
    console.error('Telegram error:', error);
    return res.status(500).json({ error: error.message });
  }
}