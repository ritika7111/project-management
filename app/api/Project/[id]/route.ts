import connectMongoDB from "@/libs/mongodb";
import Project from "@/models/project";
import { NextRequest, NextResponse } from "next/server";

export async function PUT(request : NextRequest, { params  }) {
    const { id } = await params;
    console.log("id...................")
    console.log(id)
    connectMongoDB();
    const { title, description, status } = await request.json()
    await Project.findByIdAndUpdate(id, {
        title, description, status
    })
    return NextResponse.json(
        {
            success: true,
            message: "record has been updated!"
        },
        {
            status: 200
        }
    )
}

export async function GET(_, { params }) {
    const { id } = await params;
    connectMongoDB();
    const project = await Project.findById(id)
    return NextResponse.json(
        {
            success: true,
            project
        },
        {
            status: 200
        }
    )
}