import React from "react";
import PropertyForm from "../components/PropertyForm";

function AddProperty() {
  return (
    <div
      className="min-h-screen bg-cover bg-center flex items-center justify-center px-4"
      style={{
       backgroundImage:
  "url('https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1600&q=80')"
,
      }}
    >

        <div className="absolute inset-0 bg-black opacity-40"></div>


      <div className="bg-white/50 backdrop-blur-lg shadow-xl rounded-2xl max-w-2xl w-full p-8">

        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
          Add New Property
        </h2>

        {/* Render the styled form here */}
       <PropertyForm />

      </div>
    </div>
  );
}

export default AddProperty;
