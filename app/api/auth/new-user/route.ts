import { NextResponse } from 'next/server';
import { auth, currentUser } from '@clerk/nextjs/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET() {
  console.log("GET request received");

  // Use the auth() function to get the authenticated user's information
  const { userId, redirectToSignIn } = await auth();
  console.log("Authenticated userId:", userId);

  // If no user is authenticated, redirect them to the sign-in page
  if (!userId) {
    console.log("No user authenticated, redirecting to sign-in");
    return redirectToSignIn();
  }

  // Fetch the complete user details from Clerk using the currentUser() function
  const user = await currentUser();
  console.log("Fetched user details from Clerk:", user);

  // If the user details are not found, return an error response
  if (!user) {
    console.log("User not found");
    return new NextResponse('User not found', { status: 404 });
  }

  // Check if the user already exists in MongoDB (using Prisma)
  let dbUser = await prisma.user.findUnique({
    where: { clerkId: user.id },
  });
  console.log("Checked if user exists in MongoDB:", dbUser);

  // If the user doesn't exist, create a new user in the MongoDB database
  if (!dbUser) {
    console.log("User does not exist in MongoDB, creating new user");
    dbUser = await prisma.user.create({
      data: {
        clerkId: user.id,
        firstName: user.firstName ?? '',
        lastName: user.lastName ?? '',
        email: user.emailAddresses[0]?.emailAddress ?? '',
      },
    });
    console.log("Created new user in MongoDB:", dbUser);
  } else {
    console.log("User already exists in MongoDB");
  }

  // If user was successfully created or already exists, redirect to the dashboard
  console.log("Redirecting to the dashboard");
  return new NextResponse(null, {
    status: 302,
    headers: {
      Location: '/', // Redirect the user to the dashboard
    },
  });
}