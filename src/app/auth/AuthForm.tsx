"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth/client";

export function AuthForm({ mode }: { mode: "sign-in" | "sign-up" }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setBusy(true);
    const form = new FormData(e.currentTarget);
    const email = String(form.get("email"));
    const password = String(form.get("password"));
    const { error } =
      mode === "sign-up"
        ? await authClient.signUp.email({ email, password, name: String(form.get("name")) })
        : await authClient.signIn.email({ email, password });
    setBusy(false);
    if (error) return setError(error.message ?? "Something went wrong");
    router.push("/dashboard");
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="mx-auto flex max-w-sm flex-col gap-3 p-8">
      <h1 className="text-xl font-semibold">{mode === "sign-up" ? "Create account" : "Sign in"}</h1>
      {mode === "sign-up" && <input name="name" placeholder="Name" required className="border p-2" />}
      <input name="email" type="email" placeholder="Email" required className="border p-2" />
      <input name="password" type="password" placeholder="Password" required minLength={8} className="border p-2" />
      {error && <p role="alert" className="text-red-600">{error}</p>}
      <button disabled={busy} className="bg-black p-2 text-white">{busy ? "..." : mode === "sign-up" ? "Sign up" : "Sign in"}</button>
    </form>
  );
}
