import { Request, Response } from "express";
import prisma from "../prisma/client";

export const transferPoints = async (
	req: Request,
	res: Response,
	next: any
) => {
	// jumlah points yang di kirim, pengirim, peneerima points
	const { amount, senderId, receiverId } = req.body;

	try {
		// cari amount yang ada isinya
		if (amount <= 0) {
			res.status(400).json({message: `points must greater than 0`});
		}

		// cari sernder, receiverny
		const [sender, receiver] = await Promise.all([
			prisma.user.findUnique({ 
                where: {
                    id: senderId
                }  }),
			prisma.user.findUnique({ 
                where: {
                    id: receiverId
                } }),
		]);

		if (!sender) {
			res.status(404).json({ message: `sender not found` });
			return;
		}

		if (!receiver) {
			res.status(404).json({ message: `receiver not found` });
			return;
		}

		// point dari si pengirim ini
		if (sender.points < amount) {
            res.status(400).json({message: `points are not enough` });
		}

		await prisma.$transaction(async (tx) => {
			await tx.user.update({
				where: { id: senderId },
				data: {
					points: { decrement: amount },
				},
			});
		});

		await prisma.$transaction(async (tx) => {
			await tx.user.update({
				where: { id: receiverId },
				data: {
					points: { increment: amount },
				},
			});
		});
        res.status(200).json(`transfer successfully!`)
	} catch (error) {
		res.status(500).json({error: `internal server error`})
	}
};

export const getUserPoints = async (
	req: Request,
	res: Response,
	next: any
) => {
    try {
        const id = parseInt(req.params.id)
        const getUserPoints = await prisma.user.findUnique({
            where: {id: id},
            select: {
                id: true,
                points: true
            }
        })
        
        res.status(200).json({
            message: `fetch point user ID ${id} successfully!`,
            data: getUserPoints
        })
    } catch (error) {
        res.status(500).json({error: `cannot fetch point user`})
    }
    
}