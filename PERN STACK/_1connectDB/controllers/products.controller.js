import { prisma } from "../config/db.js";
const createProduct = async (req, res) => {


    try {
        const userName = req.body.name;
        if (!userName || userName === undefined) return res.status(400).json("Invalid request");

        const newUser = await prisma.User.create({
            data: {
                name: userName
            }
        });

        return res.status(201).json({ "message": "User create successfully", newUser });

    } catch (error) {
        console.error(`Error happend: ${error}`);
    }
}