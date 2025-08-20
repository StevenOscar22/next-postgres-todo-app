import { prisma } from "@/app/libs/prisma";

export async function PATCH(
    req: Request,
    context: { params: Promise<{ id: string }> }
) {
    const { id } = await context.params; // ini mirip req.params.id di Express
    const body = await req.json();

    try {
        const taskData = await prisma.tasks.update({
            where: { id: id },
            data: {
                ...body,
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

export async function DELETE(
    req: Request,
    context: { params: Promise<{ id: string }> }
) {
    const { id } = await context.params;
    try {
        const task = await prisma.tasks.delete({
            where: { id: id },
        });
        return Response.json(task, {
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
