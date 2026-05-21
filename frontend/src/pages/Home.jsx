import { useEffect, useState } from "react";
import API from "../services/api";

export default function Home() {
  const [tasks, setTasks] = useState([]);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
  });

  const fetchTasks = async () => {
    try {
      const response = await API.get("/tasks");

      setTasks(response.data);

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/tasks", formData);

      fetchTasks();

      setFormData({
        title: "",
        description: "",
      });

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <div className="max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-xl">
        <h1 className="text-3xl font-bold mb-6">
          Task Manager
        </h1>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="title"
            placeholder="Task title"
            value={formData.title}
            onChange={handleChange}
            className="w-full p-3 mb-4 border rounded-lg"
          />

          <input
            type="text"
            name="description"
            placeholder="Description"
            value={formData.description}
            onChange={handleChange}
            className="w-full p-3 mb-4 border rounded-lg"
          />

          <button
            type="submit"
            className="bg-blue-500 text-white p-3 rounded-lg w-full"
          >
            Add Task
          </button>
        </form>

        <div className="mt-8">
          {tasks.map((task) => (
            <div
              key={task._id}
              className="border p-4 rounded-lg mb-4"
            >
              <h3 className="font-bold text-xl">
                {task.title}
              </h3>

              <p>{task.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}