import { prisma } from "@/app/libs/prisma";

export async function GET(req: Request) {
    try {
        const tasks = await prisma.tasks.findMany({
            orderBy: {
                createdAt: "asc",
            },
        });

        return new Response(JSON.stringify(tasks), {
            status: 200,
            headers: {
                "Content-Type": "application/json",
            },
        });
    } catch (error) {
        console.error("Error fetching tasks:", error);
        return new Response(
            JSON.stringify({ error: "Internal Server Error" }),
            {
                status: 500,
                headers: {
                    "Content-Type": "application/json",
                },
            }
        );
    }
}

export async function POST(req: Request) {
    const body = await req.json();
    const task = body.task;
    try {
        const taskData = await prisma.tasks.create({
            data: {
                description: task,
                completed: false,
                createdAt: new Date(),
            },
        });
        return Response.json(taskData, {
            status: 200,
            headers: { "Content-Type": "application/json" },
        });
    } catch (error) {
        console.error("Error creating task:", error);
        return Response.json(
            { error: "Internal Server Error" },
            { status: 500 }
        );
    }
}

