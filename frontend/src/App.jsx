import { useContext } from "react";
import { AuthContext } from "./context/AuthContext";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Tasks from "./pages/Tasks";
import Layout from "./pages/Layout";
import { Routes, Route, Navigate, Outlet } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ProtectedRoute = ({ token }) => {
  return token ? <Outlet /> : <Navigate to="/login" />;
};

const App = () => {
  const { token } = useContext(AuthContext);

  return (
    <div className="min-h-screen bg-gray-100">
      <Routes>

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />


        <Route
          path="/"
          element={token ? <Navigate to="/dashboard" /> : <Navigate to="/register" />}
        />

  
        <Route element={<ProtectedRoute token={token} />}>
          <Route path="/dashboard" element={<Layout />}>
            <Route index element={<Dashboard />} /> 
            <Route path="tasks" element={<Tasks />} /> 
          </Route>
        </Route>


        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
      <ToastContainer position="top-right" autoClose={2000} />
    </div>
  );
};

export default App;
