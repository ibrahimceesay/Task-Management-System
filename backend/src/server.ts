import dotenv from "dotenv";
import express from "express";
import { prisma } from "./lib/prisma";
dotenv.config();

const app = express();

dotenv.config({
  path: "./.env",
});

app.get("/test-db", async (req, res) => {
  try {
    const userCount = await prisma.user.count();
    res.json({ message: "Connected!", totalUsers: userCount });
  } catch (err) {
    res.status(500).json({ error: "Failed to connect to DB", details: err });
  }
});

app.listen(process.env.PORT, () => {
  console.log(`server is running on port: ${process.env.PORT}`);
});
