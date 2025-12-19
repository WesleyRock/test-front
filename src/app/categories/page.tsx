"use client";

import { useState } from "react";
import { createCategory } from "@/src/services/categoryService";
import toast from "react-hot-toast";
import BackButton from "@/src/components/BackButton";

export default function CreateCategoryPage() {
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);

  const handleCreate = async () => {
    if (!name.trim()) {
      toast.error("Digite o nome da categoria");
      return;
    }

    try {
      setLoading(true);
      await createCategory(name);
      toast.success("Categoria criada com sucesso!");
      setName("");
    } catch (err) {
      console.error(err);
      toast.error("Erro ao criar categoria");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="mt-5 ml-10">
        <BackButton />
      </div>
      <div className="max-w-md mx-auto p-4">
        <h1 className="text-2xl font-bold mb-4">Criar Categoria</h1>

        <div className="flex gap-2">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nome da categoria"
            className="border p-2 flex-1 rounded"
          />
          <button
            onClick={handleCreate}
            disabled={loading}
            className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition"
          >
            Criar
          </button>
        </div>
      </div>
    </div>
  );
}