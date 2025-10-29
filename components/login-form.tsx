'use client'
import { authClient } from "@/lib/auth-client";
import { Button } from "./ui/button"
import { Input } from "./ui/input"
import { redirect } from "next/navigation";
import { useState } from "react";

export default function LoginForm() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  function handleLogin(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const email = formData.get("email") as string;
    const senha = formData.get("senha") as string;

    authClient.signIn.email({
      email: email,
      password: senha
    }, {
      onSuccess: () => redirect("/dashboard"),
      onRequest: () => setLoading(true),
      onResponse: () => setLoading(false),
      onError: (ctx) => setError(ctx.error.message)
    })
  }

  return (
    <form onSubmit={handleLogin} className="space-y-4">
      <div>
        <label htmlFor="email">Email</label>
        <Input id="email" name="email" type="email" required />
      </div>
      <div>
        <label htmlFor="senha">Senha</label>
        <Input id="senha" name="senha" type="password" required />
      </div>
      <Button type="submit" disabled={loading}>
        {loading ? "Entrando..." : "Entrar"}
      </Button>
      {error && <p className="text-red-500">{error}</p>}
    </form>
  )
}