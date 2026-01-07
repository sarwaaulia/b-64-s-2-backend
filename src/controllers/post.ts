import prisma from "../prisma/client";
import { Request, Response } from "express";

export const getPosts = async (req: Request, res: Response) => {
	const { categoryId, sortBy, order, limit, offset } = req.query;

	const filters: any = {};
	if (categoryId) {
		filters.categoryId = Number(categoryId);
	}
	try {
		const posts = await prisma.post.findMany({
			where: filters,
			orderBy: {
				[sortBy as string]: order as "asc" | "desc",
			},
			take: Number(limit),
			skip: Number(offset),
			include: {
				category: true
			},
		});
		const total = await prisma.post.count({ where: filters });

		res.status(200).json({
			message: `fetch posts successfully`,
			data: posts,
			total,
		});
	} catch (error) {
		res.status(500).json({ error: `cannot fetch data` });
	}
};

export const getComment  = async (req: Request, res: Response) => {
    const id = parseInt(req.params.id)
    const { limit, offset } = req.query;

    // hitung total coment
    const total = await prisma.comment.count({
        where: {postId: id}
    })

    try {
        const comment = await prisma.comment.findMany({
            where: {
                postId: id
            },
            take: Number(limit),
            skip: Number(offset),
            orderBy : {
                // terbaru
                id: "desc"
            }
        })
        res.status(200).json({
            message: `fetch comment id ${id} successfully!`,
            data: comment, total
        })
    } catch (error) {
        res.status(500).json({error : `cannot fetch comment`})
    }
}

export const commentSumm =  async (req: Request, res: Response) => {
    try {
        const summ = await prisma.comment.groupBy({
            by: ['postId'],
            // berdasarkan id di post nanti di jitung jml komentarnya berdasar id di bawah
            _count: {
                _all: true
            },
            // jumlah coment yg ada di dlm post
            having: {
                postId: {
                    _count: {gt: 1}
                }
            }
        })

        const result = summ.map(s => ({
            postId: s.postId,
            totalComments: s._count._all
        }))
        res.status(200).json({
            message: `fetched successfully!`,
            data: result
        })  
    } catch (error) {
        res.status(500).json({error: `cannot fetch`})
    }
}