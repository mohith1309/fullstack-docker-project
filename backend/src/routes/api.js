const express = require('express');
const { Item } = require('../models');
const auth = require('../middlewares/authMiddleware');
const NodeCache = require('node-cache');
const cache = new NodeCache({ stdTTL: 60 });

const router = express.Router();

router.get('/items', async (req,res)=>{
  const cached = cache.get('items_all');
  if (cached) return res.json(cached);
  const items = await Item.findAll();
  cache.set('items_all', items);
  res.json(items);
});

router.post('/items', auth, async (req,res)=>{
  const { title, description } = req.body;
  const item = await Item.create({ title, description, ownerId: req.user.id });
  cache.del('items_all');
  res.json(item);
});

router.put('/items/:id', auth, async (req,res)=>{
  const id = req.params.id;
  const item = await Item.findByPk(id);
  if (!item) return res.status(404).json({ error:'Not found' });
  if (item.ownerId !== req.user.id) return res.status(403).json({ error:'Forbidden' });
  await item.update({ title: req.body.title, description: req.body.description });
  cache.del('items_all');
  res.json(item);
});

router.delete('/items/:id', auth, async (req,res)=>{
  const id = req.params.id;
  const item = await Item.findByPk(id);
  if (!item) return res.status(404).json({ error:'Not found' });
  if (item.ownerId !== req.user.id) return res.status(403).json({ error:'Forbidden' });
  await item.destroy();
  cache.del('items_all');
  res.json({ success:true });
});

const fetch = require('node-fetch');
router.get('/weather', async (req,res)=>{
  const city = req.query.city || 'London';
  const key = process.env.OPENWEATHER_API_KEY || '';
  if (!key) return res.status(400).json({ error: 'Missing OPENWEATHER_API_KEY in .env' });
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${key}&units=metric`;
  try {
    const r = await fetch(url);
    const data = await r.json();
    res.json(data);
  } catch(err){
    res.status(500).json({ error: 'Failed to fetch weather' });
  }
});

module.exports = router;
