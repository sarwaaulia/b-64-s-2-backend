import { Request, Response } from "express";
import prisma from "../prisma/client";

export const getProducts = async (req: Request, res: Response) => {
	const { sortBy, order, maxPrice, minPrice, limit, offset } = req.query;

	const filters: any = {};
	if (minPrice) filters.price = { gte: parseFloat(minPrice as string) };
	if (maxPrice) {
		filters.price = {
			...(filters.price || {}),
			lte: parseFloat(maxPrice as string),
		};
	}

	try {
		const products = await prisma.product.findMany({
			where: filters,
			orderBy: {
				[sortBy as string]: order as "asc" | "desc",
			},
			// nentuin brp byk baris yang ada di respon nanti. misal 10, nanti muncul di layar 10 data
			take: Number(limit),
			// mulai dari data ke brp yg di ambil, misal dari data 20, maka data 21 - sekian yg ada di layar
			skip: Number(offset),
		});
		// buat tau ada berapa total halaman yg buat nampilin data
		const total = await prisma.product.count({ where: filters });

		const orderUser = await prisma.order.groupBy({
			by: ["userId"],
		});

		const productInfo = await prisma.product.groupBy({
			by: ["price", "stock"],
		});
		res.status(200).json({
			message: `fetch data successfully!`,
			data: products,
			total,
			productInfo,
			orderUser,
		});
	} catch (error) {
		res.status(500).json({ message: `failed fetch data` });
	}
};

export const getOrderSummary = async (req: Request, res: Response) => {
    const { limit, offset, minQuantity }= req.query

    try {
        const summ =  await prisma.order.groupBy({
            by: ['userId'],
            _sum: {
                // total product yang di beli user
                quantity: true
            },
            _count: {
                id: true
            },
            having: {
                // filter total quantity
                quantity: {
                    _sum: {
                        gt: Number(minQuantity)
                    }
                }
            },
            orderBy: {
                // dari pembeli yg paling banyak
                _sum: {
                    quantity: "desc"
                }
            },
            take: Number(limit),
            skip: Number(offset)
        });

        const summResult = summ.map(s => ({
            userId: s.userId,
            quantity: s._sum.quantity,
            total: s._count.id
        }))

        res.status(200).json({
            message: `fetched order success`,
            data: summResult
        })
    } catch (error) {
        res.status(500).json({error: `cannot fetch`})
    }
};
