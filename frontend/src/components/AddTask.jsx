import React, { useState } from 'react'
import api from '../utils/axiosInstance'
import { toast } from "react-toastify";

const AddTask = () => {

  const [task, setTask] = useState({
    title: "",
    description: "",
    status: "pending"
  });


  const handleChange = (e) => {
    setTask({
      ...task,
      [e.target.name]: e.target.value
    });
  };

  
  const addTask = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/tasks", task);
      console.log("Task added:", res.data);
      toast.success("Task Added Successfully");
    } catch (error) {
      console.error(error);
      alert("Failed to add task");
    }
  };

  return (
    <form
    onSubmit={addTask}
    className="
      w-full max-w-md 
      border-2 border-black 
      p-4 sm:p-6 
      rounded-lg 
      flex flex-col gap-4
    "
  >
    <input
      type="text"
      name="title"
      placeholder="Title"
      value={task.title}
      onChange={handleChange}
      className="border p-2 rounded w-full"
    />

    <input
      type="text"
      name="description"
      placeholder="Description"
      value={task.description}
      onChange={handleChange}
      className="border p-2 rounded w-full"
    />

    <select
      name="status"
      value={task.status}
      onChange={handleChange}
      className="border p-2 rounded w-full"
    >
      <option value="pending">Pending</option>
      <option value="completed">Completed</option>
    </select>

    <button
      type="submit"
      className="
        bg-black text-white p-2 rounded 
        transition-transform duration-200 
        hover:scale-105 active:scale-95
      "
    >
      Add Task
    </button>
  </form>
  );
};

export default AddTask;
