"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import Link from "next/link";
import api from "@/src/services/api";
import { RegisterType } from "@/src/types/RegisterType";

export default function Register() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<RegisterType>();

  const onSubmit = async (data: RegisterType) => {
    if (data.password !== data.confirmPassword) {
      toast.error("As senhas não coincidem!");
      return;
    }

    try {
      setLoading(true);
      await api.post("/auth/register", {
        name: data.name,
        email: data.email,
        password: data.password,
      });
      toast.success("Conta criada com sucesso!");
      router.push("/login");
    } catch (err) {
      console.error(err);
      toast.error("Erro ao criar conta");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-15 p-6 rounded shadow-md bg-gray-700">
      <h1 className="text-2xl font-bold mb-6 text-center">Criar Conta</h1>
      
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="font-semibold">Nome</label>
          <input
            {...register("name", { required: "Nome é obrigatório" })}
            className="border p-2 w-full rounded"
          />
          {errors.name && <p className="text-red-500">{errors.name.message}</p>}
        </div>
        <div>
          <label className="font-semibold">Email</label>
          <input
            type="email"
            {...register("email", { required: "Email é obrigatório" })}
            className="border p-2 w-full rounded"
          />
          {errors.email && <p className="text-red-500">{errors.email.message}</p>}
        </div>
        <div>
          <label className="font-semibold">Senha</label>
          <input
            type="password"
            {...register("password", { required: "Senha é obrigatória", minLength: { value: 6, message: "Mínimo 6 caracteres" } })}
            className="border p-2 w-full rounded"
          />
          {errors.password && <p className="text-red-500">{errors.password.message}</p>}
        </div>
        <div>
          <label className="font-semibold">Confirmar Senha</label>
          <input
            type="password"
            {...register("confirmPassword", { required: "Confirme sua senha" })}
            className="border p-2 w-full rounded"
          />
          {errors.confirmPassword && <p className="text-red-500">{errors.confirmPassword.message}</p>}
        </div>
        <button
          type="submit"
          disabled={loading}
          className="bg-green-500 text-white mt-4 p-2 w-full rounded hover:bg-green-600 transition"
        >
          {loading ? "Criando..." : "Cadastrar"}
        </button>
      </form>

      <p className="mt-4 text-center text-sm">
        Já tem conta?{" "}
        <Link href="/login" className="text-blue-500 hover:underline">
          Entrar
        </Link>
      </p>
    </div>
  );
}
