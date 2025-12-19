"use client";

import { useEffect, useState } from "react";
import { Category } from "../types/CategoryType";
import { getCategories } from "../services/categoryService";

type FiltersProps = {
  filters: { status: string; priority: string; categoryId: string };
  setFilters: (filters: FiltersProps["filters"]) => void;
};

export default function Filters({ filters, setFilters }: FiltersProps) {
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    getCategories().then((categories) => setCategories(categories));
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  return (
    <div className="flex gap-4 mb-4">
      <select name="status" value={filters.status} onChange={handleChange} className="border rounded p-2">
        <option value="">Todos Status</option>
        <option value="PENDING">Pendente</option>
        <option value="IN_PROGRESS">Em Progresso</option>
        <option value="DONE">Concluída</option>
      </select>

      <select name="priority" value={filters.priority} onChange={handleChange} className="border rounded p-2">
        <option value="">Todas Prioridades</option>
        <option value="LOW">Baixa</option>
        <option value="MEDIUM">Média</option>
        <option value="HIGH">Alta</option>
      </select>

      <select name="categoryId" value={filters.categoryId} onChange={handleChange} className="border rounded p-2">
        <option value="">Todas Categorias</option>
        {categories.map((c) => (
          <option key={c.id} value={c.id}>{c.name}</option>
        ))}
      </select>
    </div>
  );
}
