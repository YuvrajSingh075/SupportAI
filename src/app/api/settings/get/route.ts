import connectDb from "@/config/db";
import Settings from "@/models/settings.model";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    try {
        const { ownerId } = await req.json()

        if (!ownerId) {
            return NextResponse.json(
                { message: "Owner id is required!" },
                { status: 400 }
            )
        }

        await connectDb();

        const settings = await Settings.findOne(
            { ownerId }
        )

        return NextResponse.json(settings)
    } catch (error) {
        return NextResponse.json(
            { message: `settings error ${error}` },
            { status: 400 }
        )
    }
}
