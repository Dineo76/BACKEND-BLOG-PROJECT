const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

exports.getWall = async (req, res) => {
  const posts = await prisma.post.findMany({
    include: { author: true },
    orderBy: { createdAt: 'desc' }
  });
  res.json(posts);
};

exports.createPost = async (req, res) => {
  const post = await prisma.post.create({
    data: {
      content: req.body.content,
      authorId: req.user.id
    },
    include: { author: true }
  });
  res.json(post);
};
