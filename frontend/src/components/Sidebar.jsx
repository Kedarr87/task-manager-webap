import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { TbLayoutDashboard } from "react-icons/tb";
import { GoTasklist } from "react-icons/go";
import { FiLogOut } from "react-icons/fi";

const Sidebar = () => {

  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");   // Remove JWT token
    alert("Logged out successfully!");
    navigate("/login");                 // Redirect to login page
  };

  return (
    <div className="flex flex-col justify-between border-r border-gray-200 h-screen w-16 md:w-56 pt-6 transition-all duration-300">
      
      {/* Top Section */}
      <div className="flex flex-col">
        <NavLink
          end
          to="/dashboard"
          className={({ isActive }) =>
            `flex items-center gap-3 py-3.5 px-3 md:px-9 cursor-pointer ${
              isActive ? "bg-cyan-200 rounded border-r-4 border-primary" : ""
            }`
          }
        >
          {({ isActive }) => (
            <>
              <TbLayoutDashboard className={`w-5 h-5 ${isActive ? "text-primary" : "text-black"}`} />
              <p className="hidden md:inline-block">Dashboard</p>
            </>
          )}
        </NavLink>

        <NavLink
          to="/dashboard/tasks"
          className={({ isActive }) =>
            `flex items-center gap-3 py-3.5 px-3 md:px-9 cursor-pointer ${
              isActive ? "bg-cyan-200 rounded border-r-4 border-primary" : ""
            }`
          }
        >
          {({ isActive }) => (
            <>
              <GoTasklist className={`w-5 h-5 ${isActive ? "text-primary" : "text-black"}`} />
              <p className="hidden md:inline-block">Task Hub</p>
            </>
          )}
        </NavLink>
      </div>


      <div
        onClick={handleLogout}
        className="flex items-center text-xl rounded gap-3 py-3.5 px-3 md:px-9 cursor-pointer hover:bg-red-100"
      >
        <FiLogOut className="w-5 h-5 text-red-600" />
        <p className="hidden md:inline-block text-red-600">Logout</p>
      </div>

    </div>
  );
};

export default Sidebar;
