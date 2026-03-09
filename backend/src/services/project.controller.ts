import { prisma } from "../lib/prisma";

async function CreateProject(name: string, userId: number) {
  try {
    const findUser = await prisma.user.findUnique({
      where: { id: userId },
    });

    if (findUser === null) {
      return "User not found";
    }

    // const newProject = await prisma.project.create({
    //   data: {
    //     name: name,
    //     members: {
    //       create: {
    //         role: "OWNER",
    //         userId: userId,
    //       },
    //     },
    //   },
    //   include: {
    //     members: true,
    //   },
    // });

    // return newProject;
  } catch (error) {
    throw new Error("Could not create project");
  }
}
