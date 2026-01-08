import { Request, Response } from "express";
import prisma from "../prisma/client";
import AppError from "../utils/app-error";

export const getStocks = async (req: Request, res: Response) => {
	const stocks = await prisma.stock.findMany({
		select: {
			quantity: true,
			product: {
				select: {
					id: true,
					name: true,
				},
			},
			supplier: {
				select: {
					id: true,
					name: true,
				},
			},
		},
	});
	res.status(200).json(stocks);
};

export const stockId = async (req: Request, res: Response) => {
	const id = parseInt(req.params.id);

	try {
		const stock = await prisma.stock.findUnique({
			where: {
				id: id,
			},
			select: {
				quantity: true,
				product: {
					select: { id: true, name: true },
				},
				supplier: {
					select: { id: true, name: true },
				},
			},
		});

		if (!stock) throw new AppError("supplier is not found", 404);

		res.status(200).json({
			message: `fetch id ${id} successfully`,
			data: stock,
		});
	} catch (error) {}
};

export const updateStock = async (req: Request, res: Response) => {
	const { updateQuery } = req.body;

	try {
		const allQuery = [];

		for (const item of updateQuery) {
			// cari stock saat ini
			const currentStock = await prisma.stock.findUnique({
				where: {
					productId_supplierId: {
						productId: Number(item.productId),
						supplierId: Number(item.supplierId),
					},
				},
			});

			// set nilai default buat nentuin quantity awal
			const currentQty = currentStock ? currentStock.quantity : 0;
			const finalQty = currentQty + item.quantity;

			// validation biar stok ga negarf
			if (finalQty < 0) {
				return res.status(400).json({
					message: `invalid id`,
				});
			}

			// upsert, unutk cari data jika ada maka di update, kalo bellum maka create data
			const action = prisma.stock.upsert({
				where: {
					productId_supplierId: {
						productId: Number(item.productId),
						supplierId: Number(item.supplierId),
					},
				},
				update: { quantity: finalQty },
				create: {
					productId: Number(item.productId),
					supplierId: Number(item.supplierId),
					quantity: finalQty,
				},
			});

			allQuery.push(action);
		}

		await prisma.$transaction(allQuery);

		return res.status(200).json({
			message: `success!`,
			total: allQuery.length,
		});
	} catch (error) {
		return res.status(500).json({ message: `internal serveer error`});
	}
};

export const deleteStock = async (req: Request, res: Response) => {
	const id = parseInt(req.params.id);
	if (!id) throw new AppError("id not found", 404);

	try {
		const stockDeleted = await prisma.stock.delete({
			where: { id: id },
		});

		res.json({
			message: "deleted successfully",
			data: stockDeleted,
		});
	} catch (error) {
		res.status(500).json(error);
	}
};
