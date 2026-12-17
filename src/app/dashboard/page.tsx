import { Suspense } from "react";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth/server";
import { SignOut } from "./SignOut";

async function Session() {
  const { data: session } = await auth.getSession();
  if (!session?.user) redirect("/auth/sign-in");
  return (
    <main className="flex flex-col gap-3 p-8">
      <h1 className="text-xl font-semibold">Signed in as {session.user.email}</h1>
      <SignOut />
    </main>
  );
}

export default function Dashboard() {
  return (
    <Suspense fallback={<p className="p-8">Loading...</p>}>
      <Session />
    </Suspense>
  );
}
