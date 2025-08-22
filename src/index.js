const express = require('express');
const session = require('express-session');
const passport = require('passport');
require('dotenv').config();
require('./config/passport'); // Passport configuration

const authRoutes = require('./routes/auth');
const projectRoutes = require('./routes/projects');
const postRoutes = require('./routes/posts');
const MonitoringService = require('./services/monitoringService');

const app = express();
const port = process.env.PORT || 3000;
const monitoringService = new MonitoringService();

app.use(express.json());
app.use(session({
  secret: process.env.SESSION_SECRET || 'a secret',
  resave: false,
  saveUninitialized: false
}));

app.use(passport.initialize());
app.use(passport.session());

app.use('/auth', authRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/posts', postRoutes);

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
  monitoringService.start();
});
