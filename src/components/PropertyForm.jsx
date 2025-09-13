import React, { useEffect, useState } from "react";
import { addPropertyApi } from "../services/allApi";
import { toast, ToastContainer } from "react-toastify";

function PropertyForm({ onSubmit }) {
  const [formData, setFormData] = useState({
    title: "",
    location: "",
    price: "",
    // imageUrl: "",
    description: "",
    images: [], // 👈 new state for uploaded images
  });

  const [token, settoken] = useState("")



  const handleReset = ()=>{
    setFormData({
      title: "",
    location: "",
    price: "",
    description: "",
     images: []

    })

    
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle file uploads
  const handleFileChange = (e) => {
    const newFiles = Array.from(e.target.files);

    // Merge with already selected images
    const updatedImages = [...formData.images, ...newFiles];

    // Restrict max 3
    if (updatedImages.length > 3) {
      alert("You can upload a maximum of 3 images.");
      return;
    }

    setFormData({ ...formData, images: updatedImages });
  };

  const handleSubmit = async(e) => {
    e.preventDefault();

    const { title, location, price,  description, images } = formData;

    if (!title || !location || !price  || !description || !images){
      alert('please fill the form completely')

    }
    else{
      // onSubmit(formData); // send all data including files
      const reqBody = new FormData()

      for(let key in formData){
        if(key!= 'images'){
        reqBody.append(key , formData[key])
        }
        else{
          formData.images.forEach((item)=>{
            reqBody.append("images",item)
          })
        }
      }


      const reqHeader = {
        "Authorization" : `Bearer ${token}`
      }

      const result = await addPropertyApi(reqBody,reqHeader)
      console.log(result);

      if(result.status == 200){
        toast.success('Book added successfully')
      }
      else if(result.status == 401){
        toast.warning('property already exists')
      }
      else{
        toast.error('something went wrong')
      }
      handleReset()
      


    }
      
  };


  useEffect(()=>{
    if(sessionStorage.getItem("token")){
      settoken(sessionStorage.getItem("token"))
    }

  },[])

  return (
    <>
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Title */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Property Title
        </label>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Ex: 3BHK Apartment in Bangalore"
          required
        />
      </div>

      {/* Location */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Location
        </label>
        <input
          type="text"
          name="location"
          value={formData.location}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Ex: Whitefield, Bangalore"
          required
        />
      </div>

      {/* Price */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Price (in ₹)
        </label>
        <input
          type="number"
          name="price"
          value={formData.price}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Ex: 7500000"
          required
        />
      </div>

      {/* Single Image URL (optional) */}
      {/* <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Image URL
        </label>
        <input
          type="text"
          name="imageUrl"
          value={formData.imageUrl}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="https://example.com/image.jpg"
        />
      </div> */}

      {/* Multiple Images Upload */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Upload Images (Max 3)
        </label>
        <input
          type="file"
          accept="image/*"
          multiple
          onChange={handleFileChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        {/* Show preview of ALL selected images */}
        {formData.images.length > 0 && (
          <div className="mt-3">
            <p className="text-sm text-gray-600 mb-2">
              {formData.images.length} image(s) selected
            </p>
            <div className="flex gap-3 flex-wrap">
              {formData.images.map((file, index) => (
                <div key={index} className="relative">
                  <img
                    src={URL.createObjectURL(file)}
                    alt={`preview-${index}`}
                    className="w-24 h-24 object-cover rounded border"
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Description */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Description
        </label>
        <textarea
          name="description"
          rows="4"
          value={formData.description}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Brief details about the property"
        ></textarea>
      </div>

      {/* Submit Button */}
      <div className="text-center">
        <button
          type="submit"
          // onClick={s}
          className="bg-blue-600 text-white font-semibold px-6 py-2 rounded-md hover:bg-blue-700 transition duration-200"
        >
          Submit
        </button>
      </div>
    </form>
    
    <ToastContainer position="top-center" theme="colored" autoClose={2000}/>
    </>
  );
}

export default PropertyForm;
