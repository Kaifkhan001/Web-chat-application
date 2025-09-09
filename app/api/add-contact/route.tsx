import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req: Request){
   try {
     const { name, phone, ownerId} = await req.json();
     console.log("What comes from the add-contact frontend backened", name, phone, ownerId);

     if(!name || !phone || !ownerId){
      return NextResponse.json({ message:"No data found" }, { status: 404})
     }

     const userToAdd = await prisma.user.findFirst({
      where: {
         phone
      }
     });

     console.log("User found in the db in the add contact route.ts:- ", userToAdd);

     if(!userToAdd){
      return NextResponse.json({ message: "User with this contact doesn't exist"}, { status: 404 });
     }

     const contactData: any = {
      ownerId,
      phone, 
      customName: name,
      contactId: userToAdd.id,
     }

     const contact = await prisma.contact.create({
      data: contactData,
     });

     return NextResponse.json({ message: "User added to contact successfully", contact}, { status: 201});

   } catch (error: any) {
    console.log("Error while adding a new contact:- ", error);
    throw new Error("Contact adding error", error);
   }


}