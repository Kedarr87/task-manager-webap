import React, { useState } from "react";
import EditTaskModal from "./EditTaskModal";

const TaskCard = ({ task, deleteTask, updateTask }) => {
  const [openModal, setOpenModal] = useState(false);

  return (
    <div className="border border-gray-400 rounded-lg p-5 shadow-md bg-white flex flex-col justify-between w-full">

      <h2 className="text-xl font-semibold break-words">
        {task.title}
      </h2>

      <p className="text-gray-700 break-words line-clamp-3 mt-2">
        {task.description}
      </p>

      <p className="mt-3">
        <strong>Status: </strong>
        <span
          className={`px-2 py-1 rounded text-white ${
            task.status === "completed" ? "bg-green-600" : "bg-yellow-500"
          }`}
        >
          {task.status}
        </span>
      </p>

      <div className="flex justify-between mt-5">
        <button
          className="px-3 py-1 text-black border border-black w-30 cursor-pointer rounded hover:bg-blue-700"
          onClick={() => setOpenModal(true)}
        >
          Edit
        </button>

        <button
          className="px-3 py-1  text-black border border-black w-30 cursor-pointer rounded hover:bg-red-700"
          onClick={() => deleteTask(task._id)}
        >
          Delete
        </button>
      </div>

      {openModal && (
        <EditTaskModal
          task={task}
          onClose={() => setOpenModal(false)}
          onUpdate={updateTask}
        />
      )}
    </div>
  );
};

export default TaskCard;
