import React, { useEffect, useState } from "react";
import {
  adminGetUsersApi,
  blockUserApi,
  unblockUserApi,
} from "../../services/allApi";

function Adminusers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch all users
  const getAllUsers = async () => {
    try {
      setLoading(true);
      const res = await adminGetUsersApi();
      if (res.status === 200) {
        setUsers(res.data);
      }
    } catch (err) {
      console.error("Failed to fetch users:", err);
    } finally {
      setLoading(false);
    }
  };

  // Block user
  const handleBlock = async (id) => {
    try {
      await blockUserApi(id);
      getAllUsers(); // refresh list
    } catch (err) {
      console.error("Failed to block user:", err);
    }
  };

  // Unblock user
  const handleUnblock = async (id) => {
    try {
      await unblockUserApi(id);
      getAllUsers(); // refresh list
    } catch (err) {
      console.error("Failed to unblock user:", err);
    }
  };

  useEffect(() => {
    getAllUsers();
  }, []);

  return (
    <div className="p-6">
      <h3 className="text-xl font-bold mb-4">Manage Users</h3>
      {loading ? (
        <p>Loading users...</p>
      ) : (
        <table className="min-w-full border border-gray-200">
          <thead className="bg-gray-100">
            <tr>
              <th className="border px-4 py-2 text-left">Name</th>
              <th className="border px-4 py-2 text-left">Email</th>
              <th className="border px-4 py-2 text-left">Status</th>
              <th className="border px-4 py-2 text-left">Action</th>
            </tr>
          </thead>
          <tbody>
            {users.length > 0 ? (
              users.map((user) => (
                <tr key={user._id}>
                  <td className="border px-4 py-2">{user.username}</td>
                  <td className="border px-4 py-2">{user.email}</td>
                  <td className="border px-4 py-2">
                    {user.isBlocked ? "Blocked" : "Active"}
                  </td>
                  <td className="border px-4 py-2">
                    {user.isBlocked ? (
                      <button
                        onClick={() => handleUnblock(user._id)}
                        className="bg-green-500 text-white px-3 py-1 rounded"
                      >
                        Unblock
                      </button>
                    ) : (
                      <button
                        onClick={() => handleBlock(user._id)}
                        className="bg-red-500 text-white px-3 py-1 rounded"
                      >
                        Block
                      </button>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="text-center py-4">
                  No users found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Adminusers;
