import { useState } from "react";
import API from "../../api";

interface Props {
  refresh: () => void;
}

const TaskForm = ({ refresh }: Props) => {
  const [task, setTask] = useState({
    title: "",
    description: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setTask({ ...task, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();
    await API.post("/tasks", task);
    setTask({ title: "", description: "" });
    refresh();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-4 rounded shadow mb-4"
    >
      <input
        name="title"
        placeholder="Title"
        value={task.title}
        onChange={handleChange}
        className="w-full mb-2 p-2 border rounded"
      />

      <input
        name="description"
        placeholder="Description"
        value={task.description}
        onChange={handleChange}
        className="w-full mb-2 p-2 border rounded"
      />

      <button className="bg-blue-500 text-white px-4 py-1 rounded">
        Add Task
      </button>
    </form>
  );
};

export default TaskForm;