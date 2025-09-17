import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { viewPropertyApi } from "../services/allApi";

function Viewproperty() {
  const [viewProperty, setviewProperty] = useState({});

  const { id } = useParams();
  console.log(id);

  const getViewPropertyDetails = async (id) => {
    const result = await viewPropertyApi(id);
    setviewProperty(result.data);
  };
  console.log(viewProperty);

  const backendUrl = import.meta.env.VITE_SERVER_URL;

  useEffect(() => {
    getViewPropertyDetails(id);
  }, []);

  return (
    <div className="max-w-6xl mx-auto p-6">
      {/* Search Bar */}
      {/* <form  className="mb-6">
        <input
          type="text"
         
          placeholder="Search property by ID..."
          className="border rounded-l-lg p-3 w-80 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white p-3 rounded-r-lg hover:bg-blue-700"
        >
          Search
        </button>
      </form> */}

      {/* Title + Price */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold">{viewProperty?.title}</h1>
          <p className="text-gray-600">{viewProperty?.location}</p>

          {/* Show property status */}
          {viewProperty?.status && (
            <p
              className={`mt-2 inline-block px-3 py-1 rounded text-sm font-medium ${
                viewProperty.status === "available"
                  ? "bg-green-100 text-green-700"
                  : viewProperty.status === "sold"
                  ? "bg-red-100 text-red-700"
                  : "bg-yellow-100 text-yellow-700"
              }`}
            >
              {viewProperty.status.toUpperCase()}
            </p>
          )}
        </div>

        <div className="text-right">
          <h2 className="text-2xl font-bold text-green-600">
            {viewProperty?.price}
          </h2>
          <p className="text-gray-500">Negotiable</p>
        </div>
      </div>

      {/* Image Gallery */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        {viewProperty?.images?.map((img, index) => (
          <img
            key={index}
            src={
              img?.filename
                ? `${import.meta.env.VITE_SERVER_URL}/Imguploads/${
                    img.filename
                  }`
                : "/default-placeholder.jpg"
            }
            alt={`Property Image ${index + 1}`}
            className={`w-full object-cover rounded-lg shadow 
    ${index === 0 ? "col-span-2 h-96" : "h-48"}`}
          />
        ))}
      </div>

      {/* Description & Features */}
      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2">
          <h3 className="text-xl font-semibold mb-2">
            {viewProperty?.description}
          </h3>
        </div>

        <div className="border p-4 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold mb-2">Contact Agent</h3>
          <p className="font-medium">Roni C Mathew</p>
          <p className="text-gray-600">+91 8595756555</p>
          <p className="text-gray-600 mb-4">Ronicm@gmail.com</p>
          <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">
            Contact Now
          </button>
        </div>
      </div>
    </div>
  );
}

export default Viewproperty;
