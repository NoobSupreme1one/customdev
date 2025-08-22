const express = require('express');
const passport = require('passport');
const router = express.Router();

router.get('/reddit', passport.authenticate('reddit'));

router.get('/reddit/callback', passport.authenticate('reddit', { failureRedirect: '/' }), (req, res) => {
  // Successful authentication, redirect home.
  res.redirect('/');
});

module.exports = router;
