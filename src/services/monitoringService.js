const cron = require('node-cron');
const { PrismaClient } = require('@prisma/client');
const axios = require('axios');

const prisma = new PrismaClient();

class MonitoringService {
  start() {
    // Schedule a job to run every minute.
    cron.schedule('* * * * *', async () => {
      console.log('Running monitoring job...');

      const projects = await prisma.project.findMany({
        include: { user: true },
      });

      for (const project of projects) {
        const posts = await prisma.post.findMany({
          where: { projectId: project.id },
        });

        for (const post of posts) {
          const accessToken = project.user.oauthTokens.accessToken;

          const response = await axios.get(`https://oauth.reddit.com/r/${post.subredditName}/comments/${post.postId}`,
            {
              headers: {
                Authorization: `Bearer ${accessToken}`,
              },
            }
          );

          const comments = response.data[1].data.children;

          for (const comment of comments) {
            const existingComment = await prisma.comment.findUnique({
              where: { commentId: comment.data.id },
            });

            if (!existingComment) {
              await prisma.comment.create({
                data: {
                  postId: post.id,
                  commentId: comment.data.id,
                  body: comment.data.body,
                  extractedPainpoints: '' // Placeholder
                },
              });
            }
          }
        }
      }
    });
  }
}

module.exports = MonitoringService;
