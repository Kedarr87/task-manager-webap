import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../utils/axiosInstance";
import { toast } from "react-toastify";

const Register = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    lastName: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("")
  };

  const handleSubmit = async (e) => {
    e.preventDefault();


    try {
      await api.post("/auth/register", form);
      toast.success("Registered Successfull");
      navigate("/login");
    } catch (error) {
      setError(error.response?.data?.message || "Registration failed");
      console.log(error.message)
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-black">
      <form
        onSubmit={handleSubmit}
        className="bg-black text-white border-cyan-500 border p-8 rounded-lg shadow-md shadow-cyan-400 w-96"
      >
        <h2 className="text-[2rem] font-bold mb-8 text-center "><span className="text-cyan-500">Create</span> account</h2>

        {error && (
          <p className="bg-red-200 text-red-700 px-3 py-2 mb-3 rounded">
            {error}
          </p>
        )}

        <input
          type="text"
          name="name"
          placeholder="First Name"
          onChange={handleChange}
          className="w-full mb-4 p-2 border-b"
          required
        />

        <input
          type="text"
          name="lastName"
          placeholder="Last Name"
          onChange={handleChange}
          className="w-full mb-4 p-2 border-b"
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
          className="w-full mb-4 p-2 border-b"
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
          className="w-full mb-4 p-2 border-b"
          required
        />

        <button className="bg-cyan-500 text-black w-full py-2 rounded mt-3 cursor-pointer hover:bg-black hover:text-white hover:border hover:border-cyan-500">
          Register
        </button>

        <p className="text-center mt-3 text-sm">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-600">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Register;
