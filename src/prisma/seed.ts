import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient()

async function main() {
    await prisma.$executeRawUnsafe(`TRUNCATE TABLE "Comment" RESTART IDENTITY CASCADE`);
    await prisma.$executeRawUnsafe(`TRUNCATE TABLE "Post" RESTART IDENTITY CASCADE`);
    await prisma.$executeRawUnsafe(`TRUNCATE TABLE "Category" RESTART IDENTITY CASCADE`);

    await prisma.category.createMany({
        data: [
            { name: "tech" }, 
            { name: "education" },
            { name: "traveling" } 
        ]
    });
    
    // 3. CREATE POSTS
    await prisma.post.createMany({
        data: [
            { title: "january 23", content: "traveling", categoryId: 3 },
            { title: "february 3", content: "learning", categoryId: 2 }, 
            { title: "december 01", content: "code", categoryId: 1 },   
            { title: "march 5", content: "music", categoryId: 2 },
            { title: "july 9", content: "random", categoryId: 1 },
        ]
    });

    // 4. CREATE COMMENT
    await prisma.comment.createMany({
        data: [
            { content: "great", postId: 3 },
            { content: "good job", postId: 2 },
            { content: "halo", postId: 2 },
            { content: "enjoy", postId: 1 },
            { content: "enjoy", postId: 1 },
        ]
    });
}

main()
    .then(()=>{
        console.log("seeding success");
    })
    .catch((e)=>{
        console.error(e);
    })
    .finally(async()=>{
        await prisma.$disconnect()
    })