import { Level } from "level";

type LikeValue = { likedAt: string };

const globalForDb = globalThis as typeof globalThis & {
  photoDb?: Level<string, LikeValue>;
};

export const photoDb =
  globalForDb.photoDb ??
  new Level<string, LikeValue>(process.env.LEVEL_DB_PATH ?? "./data/likes", {
    valueEncoding: "json",
  });

if (process.env.NODE_ENV !== "production") globalForDb.photoDb = photoDb;

export function likeKey(userId: string, photoId: string) {
  return `like!${userId}!${photoId}`;
}
