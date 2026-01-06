import prisma from "../connection/client";
import { Request, Response } from "express";

export const getProducts = async (req: Request, res: Response) => {
	try {
		const products = await prisma.product.findMany();
		res.status(200).json({ message: `success get all datas!`, products });
	} catch (error) {
		res.status(500).json({
			error: "failed fetch data"
		});
	}
};

export const createProduct = async (req: Request, res: Response) => {
	try {
		const { name, price } = req.body;
		const product = await prisma.product.create({
			data: { name, price: parseFloat(price) },
		});
		res
			.status(201)
			.json({ message: `created new datas successfully!`, product });
	} catch (error) {
		res.status(500).json({ error: `failed create new datas` });
	}
};

export const getProductbyId = async (req: Request, res: Response) => {
	try {
		const id = parseInt(req.params.id);
		const product = await prisma.product.findUnique({
			where: { id },
		});
		res
			.status(200)
			.json({ message: `get data ID ${id} successfully!`, product });
	} catch (error) {
		res.status(500).json({ message: `failed get product` });
	}
};

export const updateProduct = async (req: Request, res: Response) => {
    try {
        const id = parseInt(req.params.id)
        
        const { name, price } = req.body;

        const product = await prisma.product.update({
            where: {id},
            data: {name, price}
        })
        if (!product) {
            return res.status(404).json({message: `product not found`})
        }
        res.status(200).json({message: `updated ID ${id} succecssfully!`, product})
    } catch (error) {
        res.status(500).json({message: `internal server error`})
    }

}

export const deleteProduct = async (req: Request, res: Response) => {
	try {
		const id = parseInt(req.params.id);
		const product = await prisma.product.delete({
			where: { id },
		});
		res
			.status(200)
			.json({ message: `deleted ID ${id} successfully!`, product });
	} catch (error) {
		res.status(500).json({ message: `failed delete a data` });
	}
};
