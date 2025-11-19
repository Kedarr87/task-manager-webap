import React, { useEffect, useState, useContext } from 'react';
import api from '../utils/axiosInstance';
import { AuthContext } from '../context/AuthContext';
import AddTask from '../components/AddTask';

const Dashboard = () => {
  const { token, user } = useContext(AuthContext);
  const [userData, setUserData] = useState(null);

  const getUserData = async () => {
    try {
      if (!user?.id) return;

      const response = await api.get(`/user/getUser/${user.id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      console.log(response.data);
      setUserData(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getUserData();
  }, [user?.id]);

  if (!userData) {
    return <p className="p-6">Loading user...</p>;
  }

  return (
    <div className="w-full min-h-screen flex flex-col items-center p-4 sm:p-6 gap-10">

 
    <div className="w-full sm:w-[90%] lg:w-[80%] bg-cyan-200 border-2 border-black rounded-lg 
                    flex flex-col items-center justify-center p-4 md:p-6">

      <p className="text-2xl md:text-3xl font-semibold text-center">
        Welcome {userData.name} {userData.lastName}, have a great day!
      </p>

      <div className="mt-4 w-full flex flex-col md:flex-row justify-between items-center 
                      text-lg gap-2 md:gap-0 px-2 md:px-5">
        <p><strong>Name:</strong> {userData.name}</p>
        <p><strong>Last Name:</strong> {userData.lastName}</p>
        <p><strong>Email:</strong> {userData.email}</p>
      </div>
    </div>

    
    <div className="w-full sm:w-[90%] lg:w-[80%] flex flex-col items-center gap-4">
      <p className="text-lg sm:text-xl font-medium">Start your day by</p>
      <AddTask />
    </div>

  </div>
  );
};

export default Dashboard;
