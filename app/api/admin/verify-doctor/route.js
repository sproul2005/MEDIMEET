import { NextResponse } from "next/server";
import { db } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";

export async function POST(request) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Check if the current user is admin
    const currentUser = await db.user.findUnique({
      where: { clerkUserId: userId },
    });

    if (!currentUser || currentUser.role !== "ADMIN") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const body = await request.json();
    const { clerkUserIdToVerify } = body;

    if (!clerkUserIdToVerify) {
      return NextResponse.json({ error: "Missing clerkUserIdToVerify" }, { status: 400 });
    }

    // Update the verificationStatus to VERIFIED
    await db.user.update({
      where: { clerkUserId: clerkUserIdToVerify },
      data: { verificationStatus: "VERIFIED" },
    });

    return NextResponse.json({ success: true, message: "User verified successfully" });
  } catch (error) {
    console.error("Failed to verify doctor:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
