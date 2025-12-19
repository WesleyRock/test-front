"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { login } from "@/src/services/authService";
import { setToken } from "@/src/utils/auth";
import toast from "react-hot-toast";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await login({ email, password });
      setToken(res.access_token);
      toast.success("Login realizado com sucesso!");
      router.push("/");
    } catch {
      toast.error("Email ou senha inválidos");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen">
      <form onSubmit={handleSubmit} className="bg-gray-700 p-8 rounded shadow-md w-full max-w-sm">
        <h1 className="text-2xl font-bold mb-4">Login</h1>

        <label className="block mb-2">Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border rounded p-2 w-full mb-4"
          required
        />

        <label className="block mb-2">Senha</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="border rounded p-2 w-full mb-4"
          required
        />

        <button type="submit" disabled={loading} className="bg-blue-500 text-white p-2 w-full cursor-pointer rounded">
          {loading ? "Entrando..." : "Entrar"}
        </button>
        <button type="submit" disabled={loading} className="bg-green-500 text-white mt-5 cursor-pointer p-2 w-full rounded"  onClick={() => router.push(`/register`)}>
          {"Cadastrar"}
        </button>
      </form>
    </div>
  );
}
