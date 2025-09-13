// import React from 'react'

// function Footer() {
//   return (
//     <div>Footer</div>
//   )
// }

// export default Footer


// import React, { useState } from 'react'
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { faBars, faHouse } from '@fortawesome/free-solid-svg-icons';



// function Navbar() {
//   const [clicked, setclicked] = useState(false)




//   return (
//     <>
//     <div className='md:flex align-items justify-between p-5 bg-amber-300'>
//     <h1 className='text-2xl text-blue-900 font-bold text-start mt-3'> <FontAwesomeIcon icon={faHouse} className='mx-2 ' /> SELL IT</h1>

//     {/* mobile */}

//     <div className='md:hidden  '>
//       <button onClick={()=>setclicked(!clicked)} className='mx-0.5 mt-2'><FontAwesomeIcon icon={faBars} /></button>
 
//     </div>




//    <div className='hidden md:flex items-center justify-center text-xl '>
//      <p className='hover:text-blue-400 px-5 mt-1'>Home</p>
//     <p className='hover:text-blue-400 px-5 mt-1'>About</p>
//     <p className='hover:text-blue-400 px-5 mt-1'>Projects</p>
//     <p className='hover:text-blue-400 px-5 mt-1'>Testimonials</p>
   

//    <button className='p-3 rounded text-green-500 font-medium bg-white'>Sign up</button>
//     </div>
//     </div>

//     <div>
//       {clicked && <div className="flex justify-between items-start text-xl bg-amber-100 py-4 px-6 md:hidden">
//   {/* Left: Navigation Links */}
//   <div className="flex flex-col space-y-4">
//     <p className="hover:text-blue-400 cursor-pointer">Home</p>
//     <p className="hover:text-blue-400 cursor-pointer">About</p>
//     <p className="hover:text-blue-400 cursor-pointer">Projects</p>
//     <p className="hover:text-blue-400 cursor-pointer">Testimonials</p>
//   </div>

//   {/* Right: Sign Up Button */}
//   <div>
//     <button className="p-2 rounded text-green-500 font-medium bg-white">
//       Sign up
//     </button>
//   </div>
// </div>}
//     </div>



//     </>
//   )
// }

// export default Navbar





// import React from 'react'
// import PropertyForm from '../components/PropertyForm';

// function Addproperty() {
//   return (
//     <>
//      <div
//       className="min-h-screen bg-cover bg-center flex items-center justify-center px-4"
//       style={{
//         backgroundImage:
//           "url('https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1600&q=80')",
//       }}
//     >
    
//     <div className="min-h-screen bg-gray-100 flex items-start justify-center pt-10 px-4">
//       <div className="w-full max-w-2xl bg-white rounded-xl shadow-lg p-8">
//         <h2 className="text-3xl font-bold mb-6 text-center text-gray-800">
//           Add New Property
//         </h2>
//         <PropertyForm onSubmit={() => {}} />
//       </div>
//     </div>
//     </div>
//     </>
  


//   )
// }

// export default Addproperty;



// src/pages/EditProperty.jsx
// import React, { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import PropertyForm from "../components/PropertyForm";

// function EditProperty() {
//   const { id } = useParams(); // e.g., /edit/2
//   const [formValues, setFormValues] = useState(null);
//   const [loading, setLoading] = useState(true);

//   // Simulate loading (design only; no real API call)
//   useEffect(() => {
//     setTimeout(() => {
//       // This is fake data for design demo
//       setFormValues({
//         title: "2BHK Apartment in Mumbai",
//         location: "Andheri West",
//         price: "8500000",
//         imageUrl: "https://via.placeholder.com/400x250",
//         description: "Spacious 2BHK apartment near metro with good ventilation.",
//       });
//       setLoading(false);
//     }, 500); // simulate a delay
//   }, [id]);

//   if (loading) return <p className="text-center mt-10 text-lg">Loading...</p>;

//   return (
//     <div className="min-h-screen bg-gray-100 flex items-start justify-center pt-10 px-4">
//       <div className="w-full max-w-2xl bg-white rounded-xl shadow-lg p-8">
//         <h2 className="text-3xl font-bold mb-6 text-center text-gray-800">
//           Edit Property
//         </h2>

//         {/* Reuse PropertyForm with initialValues */}
//         <PropertyForm
//           initialValues={formValues}
//           onSubmit={() => {
//             console.log("Updated values:", formValues);
//           }}
//         />
//       </div>
//     </div>
//   );
// }

// export default EditProperty;
