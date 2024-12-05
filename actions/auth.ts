"use server";

import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { z } from "zod";

const getUserByEmail = async (email: string) => {
  try {
    const user = await prisma.user.findUnique({
      where: {
        email,
      },
    });
    return user;
  } catch (error) {
    console.log(error);
    return null;
  }
};

const registerSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters long"),
});

export const registerUser = async (name: string, email: string, password: string) => {
  const parsedData = registerSchema.safeParse({ name, email, password });
  if (!parsedData.success) {
    throw new Error(parsedData.error.errors.map((err) => err.message).join(", "));
  }

  const existingUser = await getUserByEmail(email);

  if (existingUser) {
    throw new Error("Email is already in use");
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  try {
    const user = await prisma.user.create({
      data: {
        name,
        email,
        hashedPassword,
      },
    });
    return user;
  } catch (error) {
    console.log(error);
    throw new Error("User registration failed");
  }
};

