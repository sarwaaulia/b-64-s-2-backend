import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient()

async function main() {
    // untuk bersihin data lama 
    await prisma.user.deleteMany()

    // data dummy user 
    await prisma.user.createMany({
        data: [
            {
                name: "alice",
                email: "alice@gmail.com",
                points: 1500
            },
            {
                name: "bob",
                email: "bob@gmail.com",
                points: 800
            },
            {
                name: "charlie",
                email: "charlie@gmail.com",
                points: 300
            }
        ]
    })
}

main()
    .then(()=>{
        console.log("seeding success brow");
    })
    .catch((e)=>{
        console.error(e);
    })
    .finally(async()=>{
        await prisma.$disconnect()
    })