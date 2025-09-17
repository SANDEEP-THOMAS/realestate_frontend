import React, { useEffect, useState } from "react";
import { deletePropertyApi, myPropertiesApi } from "../services/allApi";
import { Link } from "react-router-dom";

function Myproperties() {
  const [myProperties, setMyProperties] = useState([]);

  // Get token from session storage
  const token = sessionStorage.getItem("token");

  const fetchMyProperties = async () => {
    const reqHeader = {
      Authorization: `Bearer ${token}`,
    };
    const result = await myPropertiesApi(reqHeader);
    if (result.status === 200) {
      setMyProperties(result.data);
    }
  };

  const handleDelete = async (id) => {
    const reqHeader = {
      Authorization: `Bearer ${token}`,
    };
    const result = await deletePropertyApi(id, reqHeader);
    console.log(result.data);

    fetchMyProperties(); // refresh after delete
  };

  const backendUrl = import.meta.env.VITE_SERVER_URL;

  useEffect(() => {
    fetchMyProperties();
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">My Properties</h2>
      <div className="grid gap-6">
        {myProperties?.map((property) => (
          <div key={property._id} className="p-4 border rounded-lg shadow">
            <img
              src={
                property?.images?.[0]?.filename
                  ? `${import.meta.env.VITE_SERVER_URL}/Imguploads/${
                      property.images[0].filename
                    }`
                  : "/default-placeholder.jpg"
              }
              alt={property.title}
              className="h-48 w-full object-cover rounded"
            />
            <h3 className="text-lg font-semibold mt-2">{property.title}</h3>
            <p className="text-gray-600">{property.location}</p>
            <p className="font-bold">₹ {property.price}</p>

            <p
              className={`mt-1 px-2 py-1 rounded text-sm font-semibold 
    ${property.status === "approved" ? "bg-green-100 text-green-600" : ""} 
    ${property.status === "pending" ? "bg-yellow-100 text-yellow-600" : ""} 
    ${property.status === "rejected" ? "bg-red-100 text-red-600" : ""}`}
            >
              {property.status}
            </p>

            <div className="flex gap-2 mt-3">
              {/* <Link to={`/edit-property/${property._id}`}><button className="bg-blue-500 text-white px-3 py-1 rounded">
                Edit
              </button></Link> */}
              <button
                onClick={() => handleDelete(property._id)}
                className="bg-red-500 text-white px-3 py-1 rounded"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Myproperties;
