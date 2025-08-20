import { PrismaClient } from "@prisma/client";
// import { withAccelerate } from '@prisma/extension-accelerate'

// export const prisma = new PrismaClient({
//     errorFormat: 'pretty',
// }).$extends(withAccelerate())

export const prisma = new PrismaClient({
    errorFormat: "pretty",
    log: ["query"], // opsional untuk debugging
});

// import { PrismaClient } from "@prisma/client";

// const globalForPrisma = global as unknown as { prisma: PrismaClient };

// export const prisma =
//     globalForPrisma.prisma ||
//     new PrismaClient({
//         errorFormat: "pretty",
//         log: ["query"], // opsional untuk debugging
//     });

// if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
