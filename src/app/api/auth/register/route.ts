import connectDb from "@/config/db";
import User from "@/models/user.models";
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";

export async function POST(request: NextRequest) {
    try {
        const { name, email, password } = await request.json()

        if (!name || !email || !password) {
            return NextResponse.json(
                { message: "All fields are required" },
                { status: 400 }
            );
        }

        await connectDb();

        const userExits = await User.findOne({ email })

        if (userExits) {
            return NextResponse.json(
                { message: "User already exists with this email" },
                { status: 400 }
            )
        }

        if (typeof password !== "string" || password.length < 6) {
            return NextResponse.json(
                { message: "Password must be atleast 6 characters!" },
                { status: 400 }
            )
        }

        const hashPassword = await bcrypt.hash(password, 10)

        const user = await User.create({
            name,
            email,
            password: hashPassword
        })

        return NextResponse.json(
            {
                message: "User created Successfully.",
                user
            },
            { status: 201 },
        )
    } catch (error) {
        return NextResponse.json(
            { message: `register error ${error}` },
            { status: 500 }
        )
    }
}
