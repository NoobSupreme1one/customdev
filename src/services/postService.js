const { OpenAI } = require('openai');
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

class PostService {
  async draftPost(projectId, subredditName) {
    const project = await prisma.project.findUnique({ where: { id: projectId } });
    if (!project) {
      throw new Error('Project not found');
    }

    const prompt = `The following is a project description: "${project.description}". Please draft an introductory post for the subreddit "${subredditName}". The post should be friendly, engaging, and ask for feedback.`;

    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [{ role: 'user', content: prompt }],
    });

    const postBody = response.choices[0].message.content;

    const post = await prisma.post.create({
      data: {
        projectId,
        subredditName,
        title: `Feedback on my new project: ${project.name}`,
        body: postBody,
        postId: 'draft-' + new Date().getTime(), // Placeholder
      },
    });

    return post;
  }
}

module.exports = PostService;
