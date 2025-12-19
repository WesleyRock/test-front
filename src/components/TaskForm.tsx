"use client";

import { useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

import { Task } from "../types/TaskType";
import { TaskPriority, TaskStatus } from "../enums/TaskEnum";
import { Category } from "../types/CategoryType";
import { getCategories } from "../services/categoryService";
import { createTask, updateTask } from "../services/taskService";

type TaskFormData = {
  title: string;
  description: string;
  dueDate: string;
  priority: TaskPriority;
  status: TaskStatus;
  categories: string[];
};

type TaskFormProps = {
  task?: Task;
};

export default function TaskForm({ task }: TaskFormProps) {
  const router = useRouter();
  const [categories, setCategories] = useState<Category[]>([]);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<TaskFormData>({
    defaultValues: {
      title: task?.title || "",
      description: task?.description || "",
      dueDate: task?.dueDate ? task.dueDate.split("T")[0] : "",
      priority: task?.priority || "MEDIUM",
      status: task?.status || "PENDING",
      categories: task?.categories?.map((c) => c.id) || [],
    },
  });

  useEffect(() => {
    getCategories().then(setCategories).catch(console.error);
  }, []);

  const onSubmit = async (data: TaskFormData) => {
    if (!data.categories.length) {
      toast.error("Selecione ao menos uma categoria");
      return;
    }

    const payload = {
      title: data.title,
      description: data.description,
      dueDate: data.dueDate,
      priority: data.priority,
      status: data.status,
      categories: data.categories,
    };

    try {
      if (task) {
        await updateTask(task.id, payload);
        toast.success("Tarefa atualizada com sucesso!");
      } else {
        await createTask(payload);
        toast.success("Tarefa criada com sucesso!");
      }
      router.push("/");
    } catch (err) {
      console.error(err);
      toast.error("Erro ao salvar tarefa");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 max-w-lg mx-auto p-4 border rounded shadow">
      <div>
        <label className="font-semibold">Título</label>
        <input
          {...register("title", { required: "Título é obrigatório", minLength: { value: 3, message: "Mínimo 3 caracteres" } })}
          className="border rounded p-2 w-full"
        />
        {errors.title && <p className="text-red-500">{errors.title.message}</p>}
      </div>

      <div>
        <label className="font-semibold">Descrição</label>
        <textarea
          {...register("description", { required: "Descrição é obrigatória", minLength: { value: 5, message: "Mínimo 5 caracteres" } })}
          className="border rounded p-2 w-full"
        />
        {errors.description && <p className="text-red-500">{errors.description.message}</p>}
      </div>

      <div>
        <label className="font-semibold">Data de Vencimento</label>
        <input
          type="date"
          {...register("dueDate", {
            required: "Data de vencimento é obrigatória",
            validate: (value) => /^\d{4}-\d{2}-\d{2}$/.test(value) || "Formato de data inválido",
          })}
          className="border rounded p-2 w-full"
        />
        {errors.dueDate && <p className="text-red-500">{errors.dueDate.message}</p>}
      </div>

      <div>
        <label className="font-semibold">Prioridade</label>
        <select
          {...register("priority", {
            required: "Prioridade é obrigatória",
            validate: (value) => ["LOW", "MEDIUM", "HIGH"].includes(value) || "Valor de prioridade inválido",
          })}
          className="border rounded p-2 w-full"
        >
          <option value="LOW">Baixa</option>
          <option value="MEDIUM">Média</option>
          <option value="HIGH">Alta</option>
        </select>
        {errors.priority && <p className="text-red-500">{errors.priority.message}</p>}
      </div>

      <div>
        <label className="font-semibold">Status</label>
        <select
          {...register("status", {
            required: "Status é obrigatório",
            validate: (value) => ["PENDING", "IN_PROGRESS", "DONE"].includes(value) || "Valor de status inválido",
          })}
          className="border rounded p-2 w-full"
        >
          <option value="PENDING">Pendente</option>
          <option value="IN_PROGRESS">Em progresso</option>
          <option value="DONE">Concluída</option>
        </select>
        {errors.status && <p className="text-red-500">{errors.status.message}</p>}
      </div>

      <div>
        <label className="font-semibold">Categorias</label>
        <Controller
          name="categories"
          control={control}
          rules={{ validate: (value) => value.length > 0 || "Selecione ao menos uma categoria" }}
          render={({ field }) => (
            <div className="flex flex-col gap-2 max-h-60 overflow-y-auto border p-2 rounded">
              {categories.map((cat) => (
                <label key={cat.id} className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    value={cat.id}
                    checked={field.value?.includes(cat.id) || false}
                    onChange={(e) => {
                      if (e.target.checked) {
                        field.onChange([...(field.value || []), cat.id]);
                      } else {
                        field.onChange((field.value || []).filter((id: string) => id !== cat.id));
                      }
                    }}
                    className="accent-blue-500"
                  />
                  {cat.name}
                </label>
              ))}
            </div>
          )}
        />
        {errors.categories && <p className="text-red-500">{errors.categories.message}</p>}
      </div>
      <div className="flex justify-end">
        <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition">
          {task ? "Atualizar Tarefa" : "Criar Tarefa"}
        </button>
      </div>
    </form>
  );
}
