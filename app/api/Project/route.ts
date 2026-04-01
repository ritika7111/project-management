import connectMongoDB from "@/libs/mongodb";
import Project from "@/models/project";
import { NextResponse } from "next/server";

export async function POST(request) {
    connectMongoDB()
    const { title, description , status } = await request.json()
    await Project.create({ title, description, status });
    return NextResponse.json(
        {
            success: true,
            message: "record has been inserted!"
        },
        { status: 201 }
    );
}

export async function GET() {
    connectMongoDB();
    const project = await Project.find();
    return NextResponse.json({
        success: true,
        project
    })
}

export async function DELETE(request) {
    connectMongoDB()
    const id = request.nextUrl.searchParams.get('id')
    await Project.findByIdAndDelete(id)
    return NextResponse.json(
        {
            success: true,
            message: "record deleted"
        },
        {
            status: 200
        }
    )
}