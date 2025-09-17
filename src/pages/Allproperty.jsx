import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { allPropertyUserApi } from "../services/allApi";

function Allproperty() {
  const [token, settoken] = useState("");
  const [allProperty, setallProperty] = useState([]);
  const [searchkey, setsearchkey] = useState("");

  const getallProperty = async (token, searchkey) => {
    const reqHeader = {
      Authorization: `Bearer ${token}`,
    };
    const result = await allPropertyUserApi(reqHeader, searchkey);

    // ✅ Filter only approved properties before setting state
    const approvedProperties = result.data.filter(
      (property) => property.status === "approved"
    );

    setallProperty(approvedProperties);
  };

  console.log(allProperty);
  console.log(searchkey);

  const backendUrl = import.meta.env.VITE_SERVER_URL;

  useEffect(() => {
    if (sessionStorage.getItem("token")) {
      const tok = sessionStorage.getItem("token");
      settoken(tok);
      getallProperty(tok, searchkey);
    }
  }, [searchkey]);
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-2xl font-bold mb-6 text-center">All Properties</h1>

      {/* Search Bar */}
      {token && (
        <div className="flex justify-center mb-6">
          <input
            type="text"
            value={searchkey}
            onChange={(e) => setsearchkey(e.target.value)}
            placeholder="Search by title or location..."
            className="w-full max-w-md p-3 border rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={() => {}}
            className="bg-blue-600 text-white px-4 rounded-r-lg hover:bg-blue-700"
          >
            Search
          </button>
        </div>
      )}

      {/* Grid for property cards */}
      {token ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {allProperty.length > 0 ? (
            allProperty.map((property) => (
              <div
                key={property._id}
                className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition"
              >
                {/* Image */}
                <div className="w-full h-48 bg-gray-300 flex items-center justify-center text-gray-500">
                  {property.images && property.images.length > 0 ? (
                    <img
                      src={
                        property?.images?.[0]?.filename
                          ? `${import.meta.env.VITE_SERVER_URL}/Imguploads/${
                              property.images[0].filename
                            }`
                          : "/default-placeholder.jpg"
                      }
                      alt={property.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    "No Image"
                  )}
                </div>

                {/* Content */}
                <div className="p-4">
                  <h2 className="text-xl font-semibold">{property.title}</h2>
                  <p className="text-gray-600">{property.location}</p>
                  <p className="text-green-600 font-bold mt-2">
                    ₹{property.price}
                  </p>
                  <p className="mt-2 text-sm text-gray-700 line-clamp-3">
                    {property.description}
                  </p>
                  <Link to={`/view-property/${property._id}`}>
                    <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">
                      View Details
                    </button>
                  </Link>
                </div>
              </div>
            ))
          ) : (
            <p className="col-span-3 text-center text-gray-500">
              No properties found.
            </p>
          )}
        </div>
      ) : (
        <div className="md:grid grid-cols-3 gap-6 px-5">
          <div></div>
          <div>
            <img
              src="https://assets-v2.lottiefiles.com/a/790b2fc0-1171-11ee-afd8-87913996c05d/JCzKThXsSJ.gif"
              alt="no image"
              style={{ width: "100%", height: "400px" }}
            />
            <h1 className="text-3xl text-center text-blue-700">
              Please{" "}
              <Link to="/login">
                <span className="text-red-400"> Login</span>
              </Link>{" "}
              to explore more...
            </h1>
          </div>
          <div></div>
        </div>
      )}
    </div>
  );
}

export default Allproperty;
