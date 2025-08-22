const { OpenAI } = require('openai');
const { PrismaClient } = require('@prisma/client');
const axios = require('axios');

const prisma = new PrismaClient();
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

class CommunityService {
  async discoverCommunities(projectId) {
    const project = await prisma.project.findUnique({ where: { id: projectId } });
    if (!project) {
      throw new Error('Project not found');
    }

    const prompt = `The following is a project description: "${project.description}". Please extract a list of relevant keywords and topics that can be used to find relevant communities on Reddit. Return a comma-separated list of these keywords.`;

    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [{ role: 'user', content: prompt }],
    });

    const keywords = response.choices[0].message.content.split(', ');

    const user = await prisma.user.findUnique({ where: { id: project.userId } });
    const accessToken = user.oauthTokens.accessToken;

    const discoveredCommunities = [];

    for (const keyword of keywords) {
      const searchResponse = await axios.get(`https://oauth.reddit.com/subreddits/search?q=${keyword}&sort=relevance`,
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      );

      const subreddits = searchResponse.data.data.children;

      for (const subreddit of subreddits) {
        const community = await prisma.community.create({
          data: {
            projectId,
            subredditName: subreddit.data.display_name,
            relevanceScore: 0, // Placeholder
            rules: {}, // Placeholder
          },
        });
        discoveredCommunities.push(community);
      }
    }

    return discoveredCommunities;
  }
}

module.exports = CommunityService;
