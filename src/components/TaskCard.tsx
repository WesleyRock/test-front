"use client";

import Link from "next/link";
import { Task } from "../types/TaskType";
import { useRouter } from "next/navigation";

type TaskCardProps = {
  task: Task;
};

export default function TaskCard({ task }: TaskCardProps) {
  const statusColor = {
    PENDING: "bg-yellow-200 text-yellow-800",
    IN_PROGRESS: "bg-blue-200 text-blue-800",
    DONE: "bg-green-200 text-green-800",
  };

  const priorityColor = {
    LOW: "text-green-700",
    MEDIUM: "text-yellow-700",
    HIGH: "text-red-700",
  };

   const router = useRouter();

  return (
    <div className="
      p-4
      rounded-lg 
      shadow-md 
      transform 
      transition 
      duration-300 
      hover:-translate-y-1 
      hover:shadow-xl
      cursor-pointer" 
      style={
        { 
          backgroundColor: 'grey', 
        }
      }
      onClick={() => router.push(`/tasks/${task.id}`)}
    >
      <Link href={`/tasks/${task.id}`}></Link>
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-semibold">{task.title}</h2>
        <span className={`px-2 py-1 rounded ${statusColor[task.status]}`}>{task.status}</span>
      </div>
      <p>Descrição: {task.description}</p>
      <p>Vencimento: {new Date(task.dueDate).toLocaleDateString()}</p>
      <p className={priorityColor[task.priority]}>Prioridade: {task.priority}</p>
      <p>Categorias: {task.categories.map((c) => c.name).join(", ")}</p>

    </div>
  );
}
