import dotenv from "dotenv";
import express from "express";
import { prisma } from "./lib/prisma";

const app = express();

dotenv.config({
  path: "./.env",
});

// app.post("/create", async (req, res) => {
//     const {email , password } = req.body;
//     const user = await prisma.user.create({
//     data: {
//       data: {
//         email: email,
//         password: password,

//       },
//   });
// })

app.get("/test-db", async (req, res) => {
  try {
    await prisma.$connect();
    console.log("CONNECTED");
    const userCount = await prisma.user.count();
    res.json({ message: "Connected!", totalUsers: userCount });
  } catch (err) {
    res.status(500).json({ error: "Failed to connect to DB", details: err });
  }
});

app.listen(process.env.PORT, () => {
  console.log(`server is running on port: ${process.env.PORT}`);
});
