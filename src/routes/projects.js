const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const CommunityService = require('../services/communityService');

const prisma = new PrismaClient();
const communityService = new CommunityService();

// Middleware to check if the user is authenticated
const isAuthenticated = (req, res, next) => {
  if (req.isAuthenticated()) {
    return next();
  }
  res.status(401).json({ error: 'Unauthorized' });
};

router.post('/', isAuthenticated, async (req, res) => {
  const { name, description, keywords, repoUrl, siteUrl } = req.body;
  const userId = req.user.id;

  try {
    const project = await prisma.project.create({
      data: {
        name,
        description,
        keywords,
        repoUrl,
        siteUrl,
        userId,
      },
    });
    res.json(project);
  } catch (error) {
    res.status(500).json({ error: 'Something went wrong' });
  }
});

router.post('/:id/discover-communities', isAuthenticated, async (req, res) => {
  const { id } = req.params;

  try {
    const keywords = await communityService.discoverCommunities(id);
    res.json({ keywords });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
