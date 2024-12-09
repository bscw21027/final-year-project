import { prisma } from '@/lib/prisma'
import { User } from '@prisma/client'

export async function createUser(data: User) {
  try {
    // Use Prisma's upsert method to handle both creating and updating the user
    const user = await prisma.user.upsert({
      where: { clerkUserId: data.clerkUserId }, // Look for an existing user with the same clerkUserId
      update: {
        email: data.email,
        firstName: data.firstName,
        lastName: data.lastName,
        imageUrl: data.imageUrl,
      },
      create: {
        clerkUserId: data.clerkUserId,
        email: data.email,
        firstName: data.firstName,
        lastName: data.lastName,
        imageUrl: data.imageUrl,
      },
    });

    return { user }; // Returning the created or updated user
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