'use client'
import { authClient } from "@/lib/auth-client";
import { Button } from "./ui/button"
import { Input } from "./ui/input"
import { redirect } from "next/navigation";
import { useState } from "react";

export default function RegisterForm() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  function handleRegister(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const senha = formData.get("senha") as string;

    authClient.signUp.email({
      name: name,
      email: email,
      password: senha
    }, {
      onSuccess: () => redirect("/login"),
      onRequest: () => setLoading(true),
      onResponse: () => setLoading(false),
      onError: (ctx) => setError(ctx.error.message)
    })
  }

  return (
    <form onSubmit={handleRegister} className="space-y-4">
      <div>
        <label htmlFor="name">Nome</label>
        <Input id="name" name="name" required />
      </div>
      <div>
        <label htmlFor="email">Email</label>
        <Input id="email" name="email" type="email" required />
      </div>
      <div>
        <label htmlFor="senha">Senha</label>
        <Input id="senha" name="senha" type="password" required />
      </div>
      <Button type="submit" disabled={loading}>
        {loading ? "Registrando..." : "Criar Conta"}
      </Button>
      {error && <p className="text-red-500">{error}</p>}
    </form>
  )
}