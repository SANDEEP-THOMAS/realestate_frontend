import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom"; // added useNavigate
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
} from "recharts";
import { getPropertiesCountApi, getPropertyStatsApi, getUsersCountApi } from "../../services/allApi";

function Dashboard() {
  const propertyData = [
    { month: "Jan", properties: 20 },
    { month: "Feb", properties: 35 },
    { month: "Mar", properties: 50 },
    { month: "Apr", properties: 40 },
    { month: "May", properties: 65 },
    { month: "Jun", properties: 80 },
  ];

  const userData = [
    { day: "Mon", users: 5 },
    { day: "Tue", users: 8 },
    { day: "Wed", users: 12 },
    { day: "Thu", users: 7 },
    { day: "Fri", users: 15 },
    { day: "Sat", users: 10 },
    { day: "Sun", users: 20 },
  ];

  const [propertyCount, setPropertyCount] = useState(0);
  const [pendingCount, setPendingCount] = useState(0);
  const [recent, setRecent] = useState([]);
  const [userCount, setUserCount] = useState(0);

  const navigate = useNavigate(); // navigation hook

  // logout function
  const handleLogout = () => {
    sessionStorage.clear(); // remove all stored session data
    navigate("/login"); // redirect to admin login
  };

  const fetchCounts = async () => {
    try {
      const propertyRes = await getPropertyStatsApi(); // gives total + pending + recent
      const userRes = await getUsersCountApi();

      setPropertyCount(propertyRes?.data?.totalProperties || 0);
      setPendingCount(propertyRes?.data?.pendingProperties || 0);
      setRecent(propertyRes?.data?.recentProperties || []);
      setUserCount(userRes?.data?.totalUsers || 0);
    } catch (err) {
      console.error("Error fetching stats:", err);
    }
  };

  useEffect(() => {
    fetchCounts();
  }, []);

  return (
    <div className="min-h-screen bg-white px-6 py-10">
      {/* Header */}
      <div className="flex justify-between items-center mb-10">
        <div className="text-center flex-1">
          <h1 className="text-4xl font-extrabold text-gray-900">
            Admin Dashboard
          </h1>
          <p className="text-lg text-gray-500 mt-2">
            Monitor growth, users & approvals
          </p>
          <div className="w-20 h-1 bg-indigo-600 mx-auto mt-4 rounded"></div>
        </div>
        <button
          onClick={handleLogout}
          className="ml-4 px-4 py-2 bg-red-600 text-white rounded-full hover:bg-red-700 transition font-medium"
        >
          Logout
        </button>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-white shadow-lg rounded-2xl p-6 text-center">
          <h6 className="uppercase text-gray-500 font-medium">Total Properties</h6>
          <h2 className="text-3xl font-bold text-gray-900 mt-2">{propertyCount}</h2>
        </div>

        <div className="bg-white shadow-lg rounded-2xl p-6 text-center">
          <h6 className="uppercase text-gray-500 font-medium">Pending Approvals</h6>
          <h2 className="text-3xl font-bold text-gray-900 mt-2">{pendingCount}</h2>
          <p className="text-yellow-600 font-medium mt-1">⚠ Needs review</p>
        </div>

        <div className="bg-white shadow-lg rounded-2xl p-6 text-center">
          <h6 className="uppercase text-gray-500 font-medium">Registered Users</h6>
          <h2 className="text-3xl font-bold text-gray-900 mt-2">{userCount}</h2>
        </div>
      </div>

      {/* Graphs */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        <div className="bg-white shadow rounded-2xl p-6">
          <h5 className="text-xl font-bold text-gray-900 text-center mb-4">
            🏠 Properties Growth
          </h5>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={propertyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
              <XAxis dataKey="month" stroke="#333" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="properties" fill="#6366f1" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white shadow rounded-2xl p-6">
          <h5 className="text-xl font-bold text-gray-900 text-center mb-4">
            👥 Daily User Signups
          </h5>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={userData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
              <XAxis dataKey="day" stroke="#333" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="users"
                stroke="#10b981"
                strokeWidth={3}
                dot={{ r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Quick Links */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        <div className="bg-white shadow rounded-2xl p-6 flex flex-col items-center justify-between">
          <h5 className="text-2xl font-bold text-gray-900">Manage Properties</h5>
          <p className="text-gray-500 text-center mt-2">
            Approve, reject, and maintain listing quality.
          </p>
          <Link
            to="/admin/properties"
            className="mt-4 px-6 py-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition font-medium"
          >
            Go to Properties →
          </Link>
        </div>

        <div className="bg-white shadow rounded-2xl p-6 flex flex-col items-center justify-between">
          <h5 className="text-2xl font-bold text-gray-900">Manage Users</h5>
          <p className="text-gray-500 text-center mt-2">
            View accounts, manage roles & registrations.
          </p>
          <Link
            to="/admin/users"
            className="mt-4 px-6 py-2 border border-gray-900 text-gray-900 rounded-full hover:bg-gray-900 hover:text-white transition font-medium"
          >
            Go to Users →
          </Link>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white shadow rounded-2xl p-6">
        <h5 className="text-xl font-bold text-gray-900 mb-4 text-center">
          Recent Activity
        </h5>
        <ul className="text-gray-600 space-y-2 text-center">
          {recent.length > 0 ? (
            recent.map((property, index) => (
              <li key={index}>🏠 {property.title} added in {property.location}</li>
            ))
          ) : (
            <li>No recent properties</li>
          )}
        </ul>
      </div>
    </div>
  );
}

export default Dashboard;
