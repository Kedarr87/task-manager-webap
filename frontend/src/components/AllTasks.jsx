import React, { useEffect, useState, useContext } from "react";
import api from "../utils/axiosInstance";
import { AuthContext } from "../context/AuthContext";
import TaskCard from "./TaskCard";
import { toast } from "react-toastify";

const AllTasks = () => {
  const { token } = useContext(AuthContext);

  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const getAllTasks = async () => {
    try {
      const res = await api.get("/tasks", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setTasks(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const deleteTask = async (id) => {
    try {
      await api.delete(`/tasks/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setTasks((prev) => prev.filter((task) => task._id !== id));
      toast.success("Task Deleted Successfully");
    } catch (error) {
      console.error(error);
    }
  };

  const updateTask = async (id, updatedData) => {
    try {
      await api.put(`/tasks/${id}`, updatedData, {
        headers: { Authorization: `Bearer ${token}` },
      });

      getAllTasks();
    } catch (error) {
      console.error(error);
      alert("Failed to update task!");
    }
  };

  useEffect(() => {
    getAllTasks();
  }, []);



  const filteredTasks = tasks
    .filter((task) =>
      task.title.toLowerCase().includes(search.toLowerCase())
    )
    .filter((task) =>
      filter === "all" ? true : task.status === filter
    );

  return (
    <div className="p-6 w-full flex flex-col items-center gap-6">
      <h1 className="text-3xl font-bold">Your Tasks</h1>

      <div className="w-full max-w-6xl flex flex-col md:flex-row gap-3 justify-between">

   
        <input
          type="text"
          placeholder="Search by title..."
          className="border p-2 rounded w-full md:w-1/2"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />


        <select
          className="border p-2 rounded w-full md:w-1/4"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="all">All Tasks</option>
          <option value="pending">Pending</option>
          <option value="completed">Completed</option>
        </select>

      </div>


      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 w-full max-w-6xl">
        {filteredTasks.length > 0 ? (
          filteredTasks.map((task) => (
            <TaskCard
              key={task._id}
              task={task}
              deleteTask={deleteTask}
              updateTask={updateTask}
            />
          ))
        ) : (
          <p>No tasks match your search/filter.</p>
        )}
      </div>
    </div>
  );
};

export default AllTasks;
