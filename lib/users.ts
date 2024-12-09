import { prisma } from '@/lib/prisma'
import { User } from '@prisma/client'

export async function createUser(data: User) {
  try {
    // Check if the user already exists
    const existingUser = await prisma.user.findUnique({
      where: { clerkUserId: data.clerkUserId },
    });

    if (existingUser) {
      // If the user exists, update it
      const user = await prisma.user.update({
        where: { clerkUserId: data.clerkUserId },
        data,
      });
      return { user };
    } else {
      // If the user does not exist, create it
      const user = await prisma.user.create({
        data,
      });
      return { user };
    }
  } catch (error) {
    console.error("Error creating or updating user:", error);
    return { error };
  }
}


export async function getUserById({
  id,
  clerkUserId
}: {
  id?: string
  clerkUserId?: string
}) {
  try {
    if (!id && !clerkUserId) {
      throw new Error('id or clerkUserId is required')
    }

    const query = id ? { id } : { clerkUserId }

    const user = await prisma.user.findUnique({ where: query })
    return { user }
  } catch (error) {
    return { error }
  }
}

export async function UpdateUser(id: string, data: Partial<User>) {
  try {
    const user = await prisma.user.update({
      where: { id },
      data
    })
    return { user }
  } catch (error) {
    return { error }
  }
}