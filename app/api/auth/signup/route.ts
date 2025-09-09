import prisma from "@/lib/prisma";
// import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";

export async function POST(req:Request){
    // const prisma = new PrismaClient();
    try {
        const { name, email, phone } = await req.json();
        console.log("Incoming details in signup:- ", name, email, phone);

        const isExistingUser = await prisma.user.findFirst({
            where: {
                OR: [
                    { email: email },
                    { phone: phone }
                ]
            }
        });
        console.log("Existing user true?", isExistingUser);

        if(isExistingUser) return NextResponse.json({ message: "User already Exist" }, { status: 409 });

        const user = await prisma.user.create({
            data: {
                name,
                email, 
                phone
            }
        });

        console.log("User created with credentials:- ", user);
        return NextResponse.json({ message: "User Created Successfully", user}, { status: 201 });
    } catch (error) {
        console.log("Error while signup", error);
        return NextResponse.json({ message: "Internal Server Error"}, { status: 500 });
    }
}