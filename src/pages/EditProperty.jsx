// import React, { useState, useEffect } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// // import { viewPropertyApi } from "../services/allApi";

// function EditProperty() {
//   const { id } = useParams(); // get property ID from URL
//   const navigate = useNavigate();

//   const [formData, setFormData] = useState({
//     title: "",
//     location: "",
//     price: "",
//     description: "",
//     image: "",
//   });

//   // fetch property details when component loads
//   useEffect(() => {
//     const fetchProperty = async () => {
//       try {
//         const result = await viewPropertyApi(id); // GET /properties/:id
//         if (result.status === 200) {
//           setFormData({
//             title: result.data.title,
//             location: result.data.location,
//             price: result.data.price,
//             description: result.data.description,
//             image: result.data.images?.[0]?.filename || "",
//           });
//         }
//       } catch (error) {
//         console.error("Error fetching property", error);
//       }
//     };

//     fetchProperty();
//   }, [id]);

//   // handle change for inputs
//   const handleChange = (e) => {
//     const { name, value, files } = e.target;
//     if (name === "image" && files.length > 0) {
//       setFormData((prev) => ({ ...prev, image: files[0] }));
//     } else {
//       setFormData((prev) => ({ ...prev, [name]: value }));
//     }
//   };

//   // handle save changes
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const updateData = new FormData();
//       updateData.append("title", formData.title);
//       updateData.append("location", formData.location);
//       updateData.append("price", formData.price);
//       updateData.append("description", formData.description);
//       if (formData.image instanceof File) {
//         updateData.append("image", formData.image);
//       }

//       const result = await updatePropertyApi(id, updateData); // PUT /properties/:id
//       if (result.status === 200) {
//         alert("Property updated successfully!");
//         navigate("/my-properties");
//       }
//     } catch (error) {
//       console.error("Error updating property", error);
//     }
//   };

//   return (
//     <div
//       className="min-h-screen flex items-center justify-center bg-cover bg-center p-6"
//       style={{
//         backgroundImage:
//           "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1470&q=80')",
//       }}
//     >
//       <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-2xl p-10 w-full max-w-2xl">
//         <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
//           ✏️ Edit Property
//         </h2>
//         <form onSubmit={handleSubmit} className="space-y-4">
//           <div>
//             <label className="block text-gray-700 mb-1">Property Title</label>
//             <input
//               type="text"
//               name="title"
//               value={formData.title}
//               onChange={handleChange}
//               placeholder="e.g. 3BHK Apartment in Kochi"
//               className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500"
//             />
//           </div>

//           <div>
//             <label className="block text-gray-700 mb-1">Location</label>
//             <input
//               type="text"
//               name="location"
//               value={formData.location}
//               onChange={handleChange}
//               placeholder="Enter property location"
//               className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500"
//             />
//           </div>

//           <div>
//             <label className="block text-gray-700 mb-1">Price (₹)</label>
//             <input
//               type="number"
//               name="price"
//               value={formData.price}
//               onChange={handleChange}
//               placeholder="Enter property price"
//               className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500"
//             />
//           </div>

//           <div>
//             <label className="block text-gray-700 mb-1">Description</label>
//             <textarea
//               name="description"
//               value={formData.description}
//               onChange={handleChange}
//               placeholder="Describe the property in detail..."
//               rows="4"
//               className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500"
//             ></textarea>
//           </div>

//           <div>
//             <label className="block text-gray-700 mb-1">Property Image</label>
//             <input
//               type="file"
//               name="image"
//               onChange={handleChange}
//               className="w-full border border-gray-300 rounded-lg p-3 bg-white"
//             />
//             {formData.image && typeof formData.image === "string" && (
//               <img
//                 src={`http://localhost:4000/Imguploads/${formData.image}`}
//                 alt="Property Preview"
//                 className="mt-3 rounded-lg shadow-md"
//               />
//             )}
//           </div>

//           <div className="flex justify-between items-center">
//             <button
//               type="button"
//               onClick={() => navigate("/my-properties")}
//               className="px-6 py-2 rounded-lg bg-gray-300 hover:bg-gray-400 transition font-semibold"
//             >
//               Cancel
//             </button>
//             <button
//               type="submit"
//               className="px-6 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold transition"
//             >
//               💾 Save Changes
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// }

// export default EditProperty;
