"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react"; 

export default function BackButton() {
  const router = useRouter();
  return (
    <button
      onClick={() => router.push("/")}
      className="bg-blue-500 hover:bg-blue-600 text-white p-3 rounded-full shadow-md transition flex items-center justify-center"
      title="Voltar ao Dashboard"
    >
      <ArrowLeft className="w-5 h-5" />
    </button>
  );
}