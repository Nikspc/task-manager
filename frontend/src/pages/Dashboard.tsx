import { useEffect, useState } from "react";
import API from "../../api";
import TaskForm from "../components/TaskForm";

interface Task {
  _id: string;
  title: string;
  description: string;
}

const Dashboard = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const role = localStorage.getItem("role");

  const fetchTasks = async () => {
    const { data } = await API.get("/tasks");
    setTasks(data);
  };

  const deleteTask = async (id: string) => {
    await API.delete(`/tasks/${id}`);
    fetchTasks();
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-2xl mx-auto">

        <h2 className="text-2xl font-bold mb-4 text-center">
          Task Dashboard
        </h2>

        {role === "admin" && <TaskForm refresh={fetchTasks} />}

        {tasks.map((task) => (
          <div
            key={task._id}
            className="bg-white p-4 rounded shadow mb-3"
          >
            <h3 className="font-semibold text-lg">
              {task.title}
            </h3>

            <p className="text-gray-600">
              {task.description}
            </p>

            {role === "admin" && (
              <button
                onClick={() => deleteTask(task._id)}
                className="bg-red-500 text-white px-3 py-1 mt-2 rounded"
              >
                Delete
              </button>
            )}
          </div>
        ))}

      </div>
    </div>
  );
};

export default Dashboard;