
import { getErrorMessage } from "@/lib/errors";
import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import User from "@/models/User";
import bcrypt from "bcryptjs";

export async function GET() {
  try {
    await connectToDatabase();

    // Check if user already exists
    const userCount = await User.countDocuments();
    if (userCount > 0) {
      return NextResponse.json({ message: "System already initialized" }, { status: 400 });
    }

    // Create default admin user
    const hashedPassword = await bcrypt.hash("admin123", 10);
    const admin = await User.create({
      email: "admin@iamabubakar.com",
      password: hashedPassword,
    });

    

    return NextResponse.json({
      message: "Initialization successful",
      admin: admin.email,
      defaultPassword: "admin123 (Please change this immediately)"
    });
  } catch (error) {
    return NextResponse.json({ error: getErrorMessage(error) }, { status: 500 });
  }
}
