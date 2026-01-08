import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
	// clear old data dan balik ke id 1 lagi
	await prisma.$executeRawUnsafe(
		`TRUNCATE TABLE "Stock" RESTART IDENTITY CASCADE`
	);
	await prisma.$executeRawUnsafe(
		`TRUNCATE TABLE "Product" RESTART IDENTITY CASCADE`
	);
	await prisma.$executeRawUnsafe(
		`TRUNCATE TABLE "Supplier" RESTART IDENTITY CASCADE`
	);

	// data dummy untuk product
	const product = await prisma.product.createMany({
		data: [
			{ name: "moisturizer", price: 54000 },
			{ name: "lipstik", price: 150000 },
			{ name: "cleansing oil", price: 35000 },
		],
	});

	// data dummy untuk supplier
	const supplier = await prisma.supplier.createMany({
		data: [
			{ name: "bapak Surya" },
			{ name: "ibu pujiati" },
			{ name: "ibu marya" },
			{ name: "bapak darius" },
		],
	});

	// data dummy buat stock
	const stock = await prisma.stock.createMany({
		data: [
			{ quantity: 50, productId: 3, supplierId: 1 },
			{ quantity: 35, productId: 1, supplierId: 4 },
			{ quantity: 78, productId: 2, supplierId: 2 },
			{ quantity: 40, productId: 2, supplierId: 3 },
		],
	});
}

main()
	.then(() => {
		console.log("seeding mini store finish");
	})
	.catch((e) => {
		console.error(e);
	})
	.finally(async () => {
		await prisma.$disconnect();
	});
