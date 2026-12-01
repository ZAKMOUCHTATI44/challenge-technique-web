import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { isUserId } from "@/lib/auth";
import { getPhotos } from "@/lib/photos";

export async function GET(request: NextRequest) {
  const userId = cookies().get("stillroom_user")?.value;
  if (!userId || !isUserId(userId) || userId === "muser3") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const page = Math.max(1, Number(request.nextUrl.searchParams.get("page")) || 1);
  try {
    return NextResponse.json({ photos: await getPhotos(page) });
  } catch {
    return NextResponse.json({ error: "Impossible de charger les photos." }, { status: 502 });
  }
}
