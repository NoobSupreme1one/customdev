const express = require('express');
const router = express.Router();
const PostService = require('../services/postService');

const postService = new PostService();

// Middleware to check if the user is authenticated
const isAuthenticated = (req, res, next) => {
  if (req.isAuthenticated()) {
    return next();
  }
  res.status(401).json({ error: 'Unauthorized' });
};

router.post('/draft', isAuthenticated, async (req, res) => {
  const { projectId, subredditName } = req.body;

  try {
    const post = await postService.draftPost(projectId, subredditName);
    res.json(post);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
