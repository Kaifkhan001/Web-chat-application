import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { name, phone, ownerId } = await req.json();

    if (!name || !phone || !ownerId) {
      return NextResponse.json({ message: "Missing required fields" }, { status: 400 });
    }

    // Check if this contact already exists for this owner
    const isContactExists = await prisma.contact.findFirst({
      where: { phone, ownerId },
    });

    if (isContactExists) {
      return NextResponse.json(
        { message: `Contact already exists as "${isContactExists.customName}"` },
        { status: 409 }  // 409 Conflict is more correct than 302 here
      );
    }

    // Make sure the user being added actually exists
    const userToAdd = await prisma.user.findFirst({ where: { phone } });

    if (!userToAdd) {
      return NextResponse.json(
        { message: "No user found with this phone number" },
        { status: 404 }
      );
    }

    const contact = await prisma.contact.create({
      data: {
        ownerId,
        phone,
        customName: name,
        contactId: userToAdd.id,
      },
    });

    return NextResponse.json(
      { message: "Contact added successfully", contact },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error while adding contact:", error);
    // Always return a NextResponse — never throw from a route handler
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}
