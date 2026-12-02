import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/db";
import { Admin } from "@/models/Admin";
import { createSessionToken, SESSION_COOKIE, SESSION_DAYS } from "@/lib/auth/session";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const email = String(body.email ?? "").trim().toLowerCase();
    const password = String(body.password ?? "");

    await connectDB();
    const admin = await Admin.findOne({ email });
    const passwordOk = admin ? await bcrypt.compare(password, admin.passwordHash) : false;

    // Same message for "no such email" and "wrong password", so nobody can
    // use this form to find out which emails are admins.
    if (!admin || !passwordOk) {
      return NextResponse.json(
        { success: false, message: "Invalid email or password" },
        { status: 401 }
      );
    }

    const token = await createSessionToken(String(admin._id));
    const res = NextResponse.json({ success: true });

    res.cookies.set(SESSION_COOKIE, token, {
      httpOnly: true,                                  // JavaScript can't read it
      secure: process.env.NODE_ENV === "production",   // HTTPS only when deployed
      sameSite: "lax",
      path: "/",
      maxAge: SESSION_DAYS * 24 * 60 * 60,
    });
    return res;
  } catch (error) {
    console.error("[auth/login]", error);
    return NextResponse.json({ success: false, message: "Login failed" }, { status: 500 });
  }
}