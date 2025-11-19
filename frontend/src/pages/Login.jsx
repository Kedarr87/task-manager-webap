import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../utils/axiosInstance";
import { AuthContext } from "../context/AuthContext";
import { toast } from "react-toastify";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();


    const data = {
      email: form.email.trim(),
      password: form.password.trim(),
    };


    try {
      const res = await api.post("/auth/login", data);


      login(res.data.token, res.data.user);

      toast.success("Login Successfull");
      navigate("/dashboard");

    } catch (error) {
      setError(error.response?.data?.message || "Login failed");
      toast.error(msg)
      console.log(error.response?.data || error.message);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-black">
      <form
        onSubmit={handleSubmit}
        className="bg-black text-white border-cyan-500 border p-8 rounded-lg shadow-md shadow-cyan-400 w-96"
      >
        <h2 className="text-[2rem] font-bold mb-8 text-center"><span className="text-cyan-500">Log</span>in</h2>

        {error && (
          <p className="bg-red-600 text-white px-3 py-2 mb-4 rounded">
            {error}
          </p>
        )}

        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
          className="w-full mb-4 p-2 border-b text-white"
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
          className="w-full mb-4 p-2 border-b text-white"
          required
        />

        <button className="bg-cyan-500 text-black w-full py-2 rounded mt-3 cursor-pointer hover:bg-black hover:text-white hover:border hover:border-cyan-500">
          Login
        </button>

        <p className="text-center mt-3 text-sm">
          Don't have an account?{" "}
          <Link to="/register" className="text-blue-500 underline">
            Register
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Login;
