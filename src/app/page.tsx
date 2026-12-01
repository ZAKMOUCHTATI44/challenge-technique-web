import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { isUserId } from "@/lib/auth";
import { SignIn } from "@/components/sign-in";

export default function Home() {
  const userId = cookies().get("stillroom_user")?.value;
  if (userId && isUserId(userId) && userId !== "muser3") {
    redirect("/gallery");
  }
  return <SignIn />;
}
