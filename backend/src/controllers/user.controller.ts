import { Request, Response } from "express";
import { UserService } from "../services/user.service";
import jwt from "jsonwebtoken";
import { prisma } from "../lib/prisma";

const userService = new UserService();

const Create = async (req: Request, res: Response) => {
  try {
    const { firstName, lastName, email, password } = req.body;

    if (!firstName || !lastName || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const user = await userService.create(firstName, lastName, email, password);

    res.status(201).json({ user: user });
  } catch (error) {
    return res.status(500).json({ message: "Internal server Error" });
  }
};
const Login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const user = await prisma.user.findUnique({
      where: {
        email: email,
      },
    });

    if (!user) {
      return res
        .status(404)
        .json({ message: `User with email: ${email}, not found` });
    }

    const secret: string = String(process.env.ACCESS_TOKEN_SECRET);

    const access_token = jwt.sign(
      { userId: user.id, email: email, password: password },
      secret,
    );
    return res.status(200).json({ message: "Login Successful", access_token });
  } catch (error) {
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

export { Create, Login };
