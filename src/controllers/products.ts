import { Request, Response } from "express";
import { products, Product } from "../models/products";

// get all products
export const getProducts = (req: Request, res: Response) => {
	res.status(200).json(products);
};

// add new data
export const createProduct = (req: Request, res: Response) => {
	try {
		const { name, price } = req.body;

		const newProduct: Product = {
			productId: products.length + 1,
			name,
			price,
		};

		products.push(newProduct);
		res.status(201).send({
			message: `create successfully!`,
			data: newProduct,
		});
	} catch (error) {
		res.status(500).send({ message: `internal server error`, error });
	}
};

// get by id
export const productById = (req: Request, res: Response) => {
	const id = parseInt(req.params.id, 10);
	if (!id) {
		return res.status(400).send({ message: `invalid id` });
	}

	try {
		const product = products.find((p) => p.productId === id);
		if (!product) {
			res.status(404).send({ message: `product not found` });
		}
		res.status(200).json(product);
	} catch (error) {
		res.status(500).send({ message: `internal server error`, error });
	}
};

export const updateProduct = (req: Request, res: Response) => {
	try {
		const id = parseInt(req.params.id, 10);
		if (!id) {
			res.status(400).send({ message: `invalid id` });
		}

		const { name, price } = req.body;

		const index = products.findIndex((p) => p.productId === id);
		if (index === -1) {
			res.status(404).send({ message: `product not found` });
		}

		products[index].name = name;
		products[index].price = price;

		res.status(201).json(products[index]);
	} catch (error) {
		res.status(500).send({ message: `internal server error` });
	}
};

export const deleteProduct = (req: Request, res: Response) => {
	try {
		const id = parseInt(req.params.id, 10);
		if (!id) {
			res.status(400).send({ message: `invalid id` });
		}

		const index = products.findIndex((p) => p.productId === id);
		if (index === -1) {
			res.status(404).send({ message: `product not found` });
		}

		const product = products.splice(index, 1);
		res
			.status(200)
			.send({ message: `delete product ${id} succcessfully!`, product });
	} catch (error) {
		res.status(500).send({ message: `internal server error`, error });
	}
};
