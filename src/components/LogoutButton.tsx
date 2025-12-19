"use client";

import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import toast from "react-hot-toast";

export default function LogoutButton() {
  const router = useRouter();

  const handleLogout = () => {
    try {
      localStorage.removeItem("token");
      sessionStorage.clear();

      toast.success("Logout realizado com sucesso!");

      router.push("/login");
    } catch (err) {
      console.error(err);
      toast.error("Erro ao fazer logout.");
    }
  };

  return (
    <button
      onClick={handleLogout}
      className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-full flex items-center justify-center cursor-pointer shadow-md transition"
      title="Sair"
    >
      <LogOut className="w-5 h-5" />
    </button>
  );
}
