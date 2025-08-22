const { OpenAI } = require('openai');
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

class InsightService {
  async extractInsights(commentId) {
    const comment = await prisma.comment.findUnique({ where: { id: commentId } });
    if (!comment) {
      throw new Error('Comment not found');
    }

    const prompt = `The following is a comment from a Reddit thread: "${comment.body}". Please analyze this comment and extract any pain points or feature requests. Return a comma-separated list of these pain points and feature requests. If there are none, return an empty string.`;

    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [{ role: 'user', content: prompt }],
    });

    const insights = response.choices[0].message.content;

    await prisma.comment.update({
      where: { id: commentId },
      data: { extractedPainpoints: insights },
    });

    // TODO: Store the extracted pain points in the Painpoints table.
  }
}

module.exports = InsightService;
