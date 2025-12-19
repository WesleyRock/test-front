"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Task } from "@/src/types/TaskType";
import { getTasks } from "@/src/services/taskService";
import TaskCard from "@/src/components/TaskCard";
import Filters from "@/src/components/Filters";
import LogoutButton from "@/src/components/LogoutButton";

type FiltersType = Partial<{
  status?: string;
  priority?: string;
  categoryId?: string;
}>;

export default function Dashboard() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filters, setFilters] = useState<FiltersType>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTasks = async () => {
    setLoading(true);
    setError(null);

    try {
      const validFilters = Object.fromEntries(
        Object.entries(filters).filter(([_, value]) => value !== undefined && value !== "")
      );

      const data = await getTasks(validFilters);
      setTasks(data);
    } catch (err) {
      console.error(err);
      setError("Erro ao buscar tarefas");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [filters]);

  return (
    <div className="p-4 max-w-4xl mx-auto">      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <div className="flex gap-4 items-center">
          <Link
            href="/tasks/new"
            className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition"
          >
            Nova Tarefa
          </Link>
          <Link
            href="/categories"
            className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition"
          >
            Nova Categoria
          </Link>
        
            <LogoutButton />
        </div>
      </div>

      <Filters
        filters={{
          status: filters.status || "",
          priority: filters.priority || "",
          categoryId: filters.categoryId || "",
        }}
        setFilters={setFilters}
      />


      {loading && <p>Carregando tarefas...</p>}
      {error && <p className="text-red-500">{error}</p>}
      {!loading && !error && tasks.length === 0 && <p>Nenhuma tarefa encontrada.</p>}

      <div className="grid gap-4 md:grid-cols-2">
        {!loading &&
          !error &&
          tasks.map((task) => <TaskCard key={task.id} task={task} />)}
      </div>
    </div>
  );
}
