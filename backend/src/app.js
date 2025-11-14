const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const cors = require('cors');
const logger = require('./middlewares/logger');
const cron = require('node-cron');
const dailyJob = require('./jobs/dailyReportJob');

const ejsRoutes = require('./routes/ejsRoutes');
const authRoutes = require('./routes/auth');
const apiRoutes = require('./routes/api');

const app = express();
app.use(cors({ origin: process.env.FRONTEND_URL || '*' }));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(logger);

app.set('views', path.join(__dirname, '../views'));
app.set('view engine', 'ejs');

app.use('/ejs', ejsRoutes);
app.use('/auth', authRoutes);
app.use('/api', apiRoutes);

// start cron job: run every day at 00:05
cron.schedule('5 0 * * *', dailyJob);

app.get('/', (req,res)=> res.send('Cognifyz Backend Running'));

module.exports = app;
