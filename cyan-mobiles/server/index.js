const express = require('express');
const bodyParser = require('body-parser');
const fetch = require('node-fetch');
const path = require('path');
const app = express();
app.use(bodyParser.json());

// Simple in-memory bookings (for demo). In production use a DB like SQLite/Postgres.
let bookings = [];

app.post('/api/book', (req, res) => {
  const b = req.body;
  if (!b.name || !b.phone) return res.status(400).json({error:'name & phone required'});
  bookings.push(b);
  return res.json({ok:true, booking:b});
});

app.get('/api/bookings', (req,res)=>{
  res.json(bookings);
});

// Chat proxy to OpenAI - requires OPENAI_API_KEY env var. Set on deployment platform.
app.post('/api/chat', async (req,res)=>{
  const msg = req.body.message || 'Hello';
  const key = process.env.OPENAI_API_KEY;
  if (!key) return res.status(500).json({error:'OPENAI_API_KEY not configured on server.'});
  try {
    const r = await fetch('https://api.openai.com/v1/chat/completions', {
      method:'POST',
      headers: {'Content-Type':'application/json', 'Authorization': 'Bearer ' + key},
      body: JSON.stringify({
        model: 'gpt-4o-mini', // replace with available model on your account
        messages: [{role:'system', content:'You are Cyan Mobiles assistant.'},{role:'user', content: msg}],
        max_tokens: 400
      })
    });
    const j = await r.json();
    const reply = j.choices && j.choices[0] && j.choices[0].message && j.choices[0].message.content || JSON.stringify(j);
    res.json({reply});
  } catch (e) {
    console.error(e);
    res.status(500).json({error:'chat failed'});
  }
});

// Serve frontend in production (if built into /frontend/dist)
app.use(express.static(path.join(__dirname, '..', 'frontend', 'dist')));
app.get('*', (req,res)=>{
  res.sendFile(path.join(__dirname, '..', 'frontend', 'dist', 'index.html'));
});

const port = process.env.PORT || 5178;
app.listen(port, ()=> console.log('Server running on', port));
