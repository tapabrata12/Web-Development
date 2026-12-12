import dotenv from "dotenv";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";
dotenv.config();

const adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({
    adapter,
});

export { prisma };

export const connectDB = async () => {
    try {

        await prisma.$connect();
        console.log("DB Connected successfully ✅");
    } catch (e) {
        console.error(`❌ DB failed to connect because of: ${e}`);
    }
}