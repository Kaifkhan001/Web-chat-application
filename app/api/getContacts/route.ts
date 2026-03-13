import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req: Request){
    const { id } = await req.json();
    if(!id) return NextResponse.json({ message: "No data found"}, { status: 404 });

    try {
        const user = await prisma.user.findFirst({
            where: {
                id
            },
            include: {
                contacts: true
            }
        });
    
        if(!user) return NextResponse.json({ message: "No user found with this id"}, { status: 404 });
    
        return NextResponse.json({ message: "User contact fetched successfully ", contact: user}, { status: 200 });
    } catch (error) {
        console.log("Error finding the user contacts with this id");
        return NextResponse.json({ message: "Something went wrong" }, { status: 500 });
    }
}