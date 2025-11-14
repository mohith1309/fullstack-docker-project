const express = require('express');
const router = express.Router();

let submissions = [];

router.get('/form', (req,res)=>{
  res.render('form', { message: null });
});

router.post('/submit', (req,res)=>{
  const { name, email, message } = req.body;
  if (!name || !email) return res.render('form', { message: 'Name and email required' });
  submissions.push({ name, email, message, date: new Date() });
  res.render('form', { message: 'Submitted successfully' });
});

router.get('/submissions', (req,res)=>{
  res.render('submissions', { submissions });
});

module.exports = router;
