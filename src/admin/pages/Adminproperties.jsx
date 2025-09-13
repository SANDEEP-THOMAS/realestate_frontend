import React, { useEffect, useState } from "react";
import { adminGetPropertiesApi, approvePropertyApi, rejectPropertyApi } from "../../services/allApi";

function Adminproperties() {
  const [properties, setProperties] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  // Fetch all properties
  const getAllProperties = async () => {
    try {
      const result = await adminGetPropertiesApi();
      if (result.status === 200) {
        setProperties(result.data);
      }
    } catch (err) {
      console.log("Error fetching properties:", err);
    }
  };

  useEffect(() => {
    getAllProperties();
  }, []);

  // Approve property
const handleApprove = async (id) => {
  try {
    const result = await approvePropertyApi(id);
    if (result.status === 200) {
      alert("✅ Property approved");
      getAllProperties(); // refresh
    }
  } catch (err) {
    console.log("Error approving property:", err);
  }
};

  // Reject property
const handleReject = async (id) => {
  try {
    const result = await rejectPropertyApi(id);
    if (result.status === 200) {
      alert("❌ Property rejected");
      getAllProperties(); // refresh
    }
  } catch (err) {
    console.log("Error rejecting property:", err);
  }
};

  // 🔍 Search + Filter logic
  const filteredProperties = properties.filter((p) => {
    const matchesSearch =
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.location.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "all" ? true : p.status.toLowerCase() === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h3 className="text-2xl font-bold text-gray-800 mb-6">
        🏠 Manage Properties
      </h3>

      {/* 🔍 Search & Filter Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6">
        <input
          type="text"
          placeholder="Search by title or location..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full md:w-1/3 px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
        />

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="w-full md:w-1/5 px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
        >
          <option value="all">All</option>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>

      {filteredProperties.length === 0 ? (
        <p className="text-gray-600">No properties found.</p>
      ) : (
        <div className="overflow-x-auto shadow-lg rounded-lg">
          <table className="min-w-full bg-white border border-gray-200 rounded-lg">
            <thead className="bg-indigo-600 text-white">
              <tr>
                <th className="py-3 px-4 text-left">Title</th>
                <th className="py-3 px-4 text-left">Location</th>
                <th className="py-3 px-4 text-left">Price</th>
                <th className="py-3 px-4 text-left">Status</th>
                <th className="py-3 px-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProperties.map((p, index) => (
                <tr
                  key={p._id}
                  className={`border-b ${
                    index % 2 === 0 ? "bg-gray-50" : "bg-white"
                  } hover:bg-indigo-50 transition`}
                >
                  <td className="py-3 px-4">{p.title}</td>
                  <td className="py-3 px-4">{p.location}</td>
                  <td className="py-3 px-4">₹{p.price}</td>
                  <td className="py-3 px-4 font-medium">
                    {p.status === "pending" && (
                      <span className="px-2 py-1 bg-yellow-100 text-yellow-700 text-sm rounded-full">
                        Pending
                      </span>
                    )}
                    {p.status === "approved" && (
                      <span className="px-2 py-1 bg-green-100 text-green-700 text-sm rounded-full">
                        Approved
                      </span>
                    )}
                    {p.status === "rejected" && (
                      <span className="px-2 py-1 bg-red-100 text-red-700 text-sm rounded-full">
                        Rejected
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-center">
                    {p.status === "pending" && (
                      <div className="flex justify-center gap-2">
                        <button
                          onClick={() => handleApprove(p._id)}
                          className="px-3 py-1 bg-green-500 text-white text-sm rounded-lg hover:bg-green-600 transition"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => handleReject(p._id)}
                          className="px-3 py-1 bg-red-500 text-white text-sm rounded-lg hover:bg-red-600 transition"
                        >
                          Reject
                        </button>
                      </div>
                    )}
                    {p.status === "approved" && (
                      <span className="text-green-600 font-bold">✅</span>
                    )}
                    {p.status === "rejected" && (
                      <span className="text-red-600 font-bold">❌</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default Adminproperties;
