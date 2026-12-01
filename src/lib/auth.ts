export const DEMO_USERS = {
  muser1: { password: "mpassword1", name: "Maya Chen", initials: "MC" },
  muser2: { password: "mpassword2", name: "Alex Morgan", initials: "AM" },
  muser3: { password: "mpassword3", name: "Sam Taylor", initials: "ST" },
} as const;

export type UserId = keyof typeof DEMO_USERS;

export function isUserId(value: string): value is UserId {
  return value in DEMO_USERS;
}
