import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { name, email, phone } = await req.json();

    if (!name || !email || !phone) {
      return NextResponse.json({ message: "Missing required fields" }, { status: 400 });
    }

    const existing = await prisma.user.findFirst({
      where: {
        OR: [{ email }, { phone }],
      },
    });

    if (existing) {
      const field = existing.email === email ? "email" : "phone number";
      return NextResponse.json(
        { message: `An account with this ${field} already exists` },
        { status: 409 }
      );
    }

    const user = await prisma.user.create({
      data: { name, email, phone },
    });

    return NextResponse.json(
      { success: true, message: "Account created successfully", user },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error during signup:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}
