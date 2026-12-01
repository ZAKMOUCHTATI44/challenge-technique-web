import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { isUserId } from "@/lib/auth";
import { likeKey, photoDb } from "@/lib/db";

function currentUser() {
  const userId = cookies().get("stillroom_user")?.value;
  return userId && isUserId(userId) && userId !== "muser3" ? userId : null;
}

export async function POST(request: NextRequest) {
  const userId = currentUser();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { photoId } = (await request.json()) as { photoId?: string };
  if (!photoId || photoId.length > 120 || /[!\s]/.test(photoId)) {
    return NextResponse.json({ error: "Photo invalide." }, { status: 400 });
  }
  const key = likeKey(userId, photoId);
  try {
    await photoDb.open();
    const existingLike = await photoDb.get(key);
    if (existingLike) {
      await photoDb.del(key);
      return NextResponse.json({ liked: false });
    }
    await photoDb.put(key, { likedAt: new Date().toISOString() });
    return NextResponse.json({ liked: true });
  } catch (error) {
    return NextResponse.json({ error: "Impossible de mettre à jour le like." }, { status: 500 });
  }
}
