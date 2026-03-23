import bcrypt from "bcrypt";
import { prisma } from "../lib/prisma";
export class UserService {
  async create(
    firstName: string,
    lastName: string,
    email: string,
    password: string,
  ) {
    try {
      const hashedPassword = await bcrypt.hash(password, 10);

      const newUser = await prisma.user.create({
        data: {
          firstName: firstName,
          lastName: lastName,
          email: email,
          password: hashedPassword,
        },
      });
      return newUser;
    } catch (error) {
      throw new Error("Unable to create user.");
    }
  }
}
