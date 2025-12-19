"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import TaskForm from "@/src/components/TaskForm";
import { getTaskById } from "@/src/services/taskService";
import { Task } from "@/src/types/TaskType";
import BackButton from "@/src/components/BackButton";

export default function EditTaskPage() {
  const { id } = useParams();
  const taskId = Array.isArray(id) ? id[0] : id;
  const [task, setTask] = useState<Task | null>(null);

 useEffect(() => {
    if (taskId) {
      getTaskById(taskId).then(task => setTask(task));
    }
  }, [taskId]);

  if (!task) return <div>Carregando...</div>;

  return (
    <div>
      <div className="mt-5 ml-10">
        <BackButton />
      </div>
      <TaskForm task={task} />
    </div>
  );
}
