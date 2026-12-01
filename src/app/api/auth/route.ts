import { NextRequest, NextResponse } from "next/server";
import { DEMO_USERS, isUserId } from "@/lib/auth";

export async function POST(request: NextRequest) {
  const { username, password } = (await request.json()) as { username?: string; password?: string };
  if (username === "muser3" && password === DEMO_USERS.muser3.password) {
    return NextResponse.json({ error: "Ce compte a été bloqué." }, { status: 403 });
  }
  if (!username || !isUserId(username) || username === "muser3" || DEMO_USERS[username].password !== password) {
    return NextResponse.json({ error: "Informations de connexion invalides" }, { status: 401 });
  }
  const response = NextResponse.json({ ok: true });
  response.cookies.set("stillroom_user", username, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 14,
  });
  return response;
}

export async function DELETE() {
  const response = NextResponse.json({ ok: true });
  response.cookies.delete("stillroom_user");
  return response;
}
