import React, { useState } from "react";
import { toast } from "react-toastify";

const EditTaskModal = ({ task, onClose, onUpdate }) => {
  const [formData, setFormData] = useState({
    title: task.title,
    description: task.description,
    status: task.status,
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await onUpdate(task._id, formData);

      toast.success("Task Updated Successfully");

      onClose(); 
    } 
    catch (error) {
      console.error(error);
      alert("Failed to update task!");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
      <form
        className="bg-white p-5 rounded-lg w-[90%] max-w-md"
        onSubmit={handleSubmit}
      >
        <h2 className="text-xl font-semibold mb-4">Edit Task</h2>

        <input
          type="text"
          className="border p-2 w-full rounded mb-3"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
        />

        <textarea
          className="border p-2 w-full rounded mb-3"
          value={formData.description}
          onChange={(e) =>
            setFormData({ ...formData, description: e.target.value })
          }
        />

        <select
          className="border p-2 w-full rounded mb-3"
          value={formData.status}
          onChange={(e) =>
            setFormData({ ...formData, status: e.target.value })
          }
        >
          <option value="pending">Pending</option>
          <option value="completed">Completed</option>
        </select>

        <div className="flex justify-end gap-2">
          <button
            type="button"
            className="px-4 py-2 bg-gray-500 text-white rounded"
            onClick={onClose}
          >
            Cancel
          </button>

          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            Update
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditTaskModal;
