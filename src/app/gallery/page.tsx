import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { isUserId, DEMO_USERS } from "@/lib/auth";
import { getPhotos } from "@/lib/photos";
import { photoDb, likeKey } from "@/lib/db";
import { Gallery } from "@/components/gallery";

export const dynamic = "force-dynamic";

export default async function GalleryPage() {
  const userId = cookies().get("stillroom_user")?.value;
  if (!userId || !isUserId(userId) || userId === "muser3") redirect("/");
  const photos = await getPhotos(1);
  const likedIds: string[] = [];
  await photoDb.open();
  for await (const [key] of photoDb.iterator({ gte: `like!${userId}!`, lt: `like!${userId}!\uffff` })) {
    likedIds.push(key.slice(`like!${userId}!`.length));
  }
  const user = DEMO_USERS[userId];
  return <Gallery initialPhotos={photos} initialLikedIds={likedIds} user={user} />;
}
