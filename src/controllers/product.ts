import { Request, Response } from "express";
import prisma from "../prisma/client";
import { productSchema } from "../validation/product";

export const createProduct = async (req: Request, res: Response) => {
	try {
        const {error, value } = productSchema.validate(req.body)
        if (error) {
            return res.status(400).json({message: error.message})
        }

        const { name, price, quantity, supplierId} = value
        const product = await prisma.product.create({
            data: {
                name,
                price,
                quantity,
                supplierId : supplierId,
            }
        })
        return res.status(201).json({message: `created successfully`, 
            data: product})
	} catch (error) {
		return res.status(500).json({ message: `failed create product` });
	}
};

export const updateProduct = async (req: Request, res: Response) => {
    try {
        const productId = parseInt(req.params.id);
        const { name, price, quantity, supplierId } = req.body;

        // product id di database
        const product = await prisma.product.findUnique({
            where: { id: productId }
        });

        if (!product) {
            return res.status(404).json({ message: "Produk tidak ditemukan" });
        }

        // authorize jika bukan penyuplali brg tsb tdk boleh update
        if (product.supplierId !== parseInt(supplierId)) {
            return res.status(403).json({ 
                message: "you are not the owner" 
            });
        }

        // up kalo bener ownerny
        const updatedProduct = await prisma.product.update({
            where: { id: productId },
            data: {
                name,
                price,
                quantity
            }
        });

        return res.json({
            message: "update successfully",
            data: updatedProduct
        });

    } catch (error: any) {
        return res.status(500).json({ message: "update failed", error: error.message });
    }
};