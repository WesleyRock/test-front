"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Task } from "@/src/types/TaskType";
import { getTaskById, deleteTask } from "@/src/services/taskService";
import toast from "react-hot-toast";
import Link from "next/link";
import BackButton from "@/src/components/BackButton";

export default function TaskDetailPage() {
  const { id } = useParams();
  const taskId = Array.isArray(id) ? id[0] : id;
  const [task, setTask] = useState<Task | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    if (!taskId) return;

    const fetchTask = async () => {
      setLoading(true);
      try {
        const taskData = await getTaskById(taskId);
        setTask(taskData);
      } catch {
        toast.error("Erro ao carregar a tarefa");
      } finally {
        setLoading(false);
      }
    };

    fetchTask();
  }, [taskId]);

  const handleDelete = async () => {
    if (!taskId) return;
    if (!confirm("Deseja realmente excluir esta tarefa?")) return;

    try {
      await deleteTask(taskId);
      toast.success("Tarefa deletada com sucesso!");
      router.push("/");
    } catch {
      toast.error("Erro ao deletar tarefa");
    }
  };

  if (loading) return <p>Carregando...</p>;
  if (!task) return <p>Tarefa não encontrada.</p>;

  return (
    <div className="flex justify-center mt-15 max-w-2xl mx-auto p-4">
      <div className="mb-4">
        <h1 className="text-2xl font-bold mb-4">{task.title}</h1>
        <p className="mb-2"><strong>Descrição:</strong> {task.description}</p>
        <p className="mb-2"><strong>Status:</strong> {task.status}</p>
        <p className="mb-2"><strong>Prioridade:</strong> {task.priority}</p>
        <p className="mb-2"><strong>Data de Vencimento:</strong> {new Date(task.dueDate).toLocaleDateString()}</p>
        <p className="mb-2"><strong>Categorias:</strong> {task.categories.map(c => c.name).join(", ")}</p>

        <div className="mt-4 flex gap-4">
          <Link href={`/tasks/${task.id}/edit`} className="bg-green-500 text-white px-4 py-2 rounded">
            Editar
          </Link>
          <button onClick={handleDelete} className="bg-red-500 text-white px-4 py-2 cursor-pointer rounded">
            Excluir
          </button>
        </div>
      </div>
    </div>
  );
}
