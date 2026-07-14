import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const toggleLike = async (req: Request, res: Response) => {
try {
// @ts-ignore
const userId = req.userId;
const { postId } = req.params;

const existingLike = await prisma.like.findUnique({
where: {
userId_postId: {
userId,
postId,
},
},
});

if (existingLike) {
await prisma.like.delete({
where: {
userId_postId: {
userId,
postId,
},
},
});
res.json({ liked: false });
} else {
await prisma.like.create({
data: {
userId,
postId,
},
});
res.json({ liked: true });
}
} catch (error) {
console.error('❌ Toggle like error:', error);
res.status(500).json({ message: 'Failed to toggle like' });
}
};

export const getLikeCount = async (req: Request, res: Response) => {
try {
const { postId } = req.params;

const count = await prisma.like.count({
where: { postId },
});

res.json({ count });
} catch (error) {
console.error('❌ Get like count error:', error);
res.status(500).json({ message: 'Failed to get like count' });
}
};
