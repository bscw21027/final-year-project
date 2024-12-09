import { prisma } from '@/lib/prisma'
import { User } from '@prisma/client'

export async function createUser(data: User) {
  try {
    // Check if the user already exists by clerkUserId
    const existingUser = await prisma.user.findUnique({
      where: { clerkUserId: data.clerkUserId },
    });

    if (existingUser) {
      // If user exists, update them (optional)
      const updatedUser = await prisma.user.update({
        where: { clerkUserId: data.clerkUserId },
        data: {
          email: data.email,
          firstName: data.firstName,
          lastName: data.lastName,
          imageUrl: data.imageUrl,
        },
      });
      console.log('User updated:', updatedUser);
      return { user: updatedUser };
    } else {
      // If user doesn't exist, create a new user
      const newUser = await prisma.user.create({
        data: {
          clerkUserId: data.clerkUserId,
          email: data.email,
          firstName: data.firstName,
          lastName: data.lastName,
          imageUrl: data.imageUrl,
        },
      });
      console.log('New user created:', newUser);
      return { user: newUser };
    }
  } catch (error) {
    console.error('Error creating or updating user:', error);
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