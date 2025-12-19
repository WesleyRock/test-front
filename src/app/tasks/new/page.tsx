import TaskForm from "../../../components/TaskForm";
import BackButton from "@/src/components/BackButton";

export default function NewTaskPage() {
  return (
    <div className="mt-10">
      <div className="mt-5 ml-10">
        <BackButton />
      </div>
      <TaskForm />
    </div>
  );
}