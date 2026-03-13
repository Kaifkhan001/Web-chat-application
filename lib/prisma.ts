import { PrismaClient } from "@prisma/client";


class GlobalPrisma {
    private static instance: PrismaClient;

    private constructor(){}

    public static getInstance(): PrismaClient{
        if(!GlobalPrisma.instance){
            GlobalPrisma.instance = new PrismaClient();
        }
        return GlobalPrisma.instance;
    }
}

const prisma = GlobalPrisma.getInstance();

export default prisma;