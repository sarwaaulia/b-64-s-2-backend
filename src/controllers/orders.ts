import { Request, Response } from "express";
import { orders, OrderItem, Order } from "../models/orders";
import { products } from "../models/products";

export const getOrders = (req: Request, res: Response) => {
	res.status(200).json(orders);
};

export const createOrder = (req: Request, res: Response) => {
	try {
		const { items } = req.body;

		let totalOrder = 0;
		const orderItems: OrderItem[] = items.map((item: OrderItem) => {
			const product = products.find((p) => p.productId === item.productId);
			if (!product) {
				return res.status(404).send({ message: `product not found` });
			}

			const subtotal = item.productPrice * item.quantity;
			totalOrder += subtotal;

			return {
				productId: product?.productId,
				productName: product?.name,
				productPrice: product?.price,
				quantity: item.quantity,
				subtotal,
			};
		});

		const newOrder: Order = {
			orderId: orders.length + 1,
			items: orderItems,
			total: totalOrder,
		};

		orders.push(newOrder);
		res.status(201).json({
			message: `create new order successfully!`,
			data: newOrder,
		});
	} catch (error) {
		res.status(500).json({ error: `internal server error` });
	}
};

export const orderById = (req: Request, res: Response) => {
	try {
		const id = parseInt(req.params.id, 10);
		if (!id) {
			return res.status(400).send({ message: `invalid id` });
		}

		const order = orders.find((o) => o.orderId === id);
		if (!order) {
			return res.status(404).send({ message: `order not found` });
		}
		res.status(200).json(order);
	} catch (error) {
		res.status(500).json({ error: `internal server error` });
	}
};

export const updateOrder = (req: Request, res: Response) => {
	try {
		const id = parseInt(req.params.id, 10);
		if (!id) {
			return res.status(400).json({ message: `invalid id` });
		}

		const { items } = req.body;

		const index = orders.findIndex((o) => o.orderId === id);
		if (index === -1) {
			return res.status(404).json({ message: `order not found` });
		}

		// jika ordernya ada
        // set default
		let totalOrderUpdated = 0

        const updateItem = items.map((item: OrderItem) => {
            const subtotal = Number(item.productPrice * item.quantity)
            totalOrderUpdated += subtotal

            return {
                productId: item.productId,
                productPrice: item.productPrice,
                quantity: item.quantity,
                subtotal: item.subtotal
            }
        })

        orders[index] = {
            orderId: id,
            items: updateItem,
            total: totalOrderUpdated,
        }

        res.status(201).json({
            message: `update order successfully`,
        data: orders[index]})
	} catch (error) {
        res.status(500).json({error: `internal server error`})
    }
};

export const deleteOrder = (req: Request, res: Response) => {
	try {
		const id = parseInt(req.params.id, 10);
		if (!id) {
			return res.status(400).send({ message: `invalid id` });
		}

		const index = orders.findIndex((o) => o.orderId === id);
		if (index === -1) {
			return res.status(404).send({ message: `order not found` });
		}

		const order = orders.splice(index, 1);
		res
			.status(200)
			.send({ message: `delete order ID ${id} successfully`, order });
	} catch (error) {
		res.status(500).json({ error: `internal server error` });
	}
};
