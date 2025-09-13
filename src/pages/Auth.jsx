import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import { registerApi } from "../services/allApi";

function Auth() {
  const [userDetails, setuserDetails] = useState({
    username:"",
    email:"",
    password:"",
    confirmPassword:""
  })
  console.log(userDetails);

  const navigate = useNavigate()


  const handleRegister =async()=>{
    const {username , email, password , confirmPassword} = userDetails

    if(!username || !email || !password || !confirmPassword){
      toast.info('please fill the form completely')
    }
    else if(password != confirmPassword){
      toast.warning('password and confirm password should be equal')
    }
    else{
     const result = await registerApi({username ,email, password ,  confirmPassword})
     console.log(result);

     if(result.status==200){
      toast.success('Registration Successful')
      setuserDetails({
        username:"",
        email:"",
        password:"",
        confirmPassword:""
      })
      navigate('/login')
     }
     else if(result.status == 406){
      toast.warning(result.response.data)
      setuserDetails({
        username:"",
        email:"",
        password:"",
        confirmPassword:""
      })
     }
     else{
      toast.error('something went wrong')
      setuserDetails({
        username:"",
        email:"",
        password:"",
        confirmPassword:""
      })
     }
     
    }
  }
  
  
  return (
    <>
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="bg-white shadow-xl rounded-lg p-8 max-w-md w-full">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">Create an Account</h2>

        <form className="space-y-4">
          {/* Name */}
          <div>
            <label className="block text-gray-700 mb-1">Name</label>
            <input
              value={userDetails.username}
              onChange={(e)=>setuserDetails({...userDetails,username:e.target.value})}
              type="text"
              className="w-full border border-gray-300 px-4 py-2 rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="Your full name"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-gray-700 mb-1">Email</label>
            <input
            value={userDetails.email}
              onChange={(e)=>setuserDetails({...userDetails,email:e.target.value})}
              type="email"
              className="w-full border border-gray-300 px-4 py-2 rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="you@example.com"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-gray-700 mb-1">Password</label>
            <input
            value={userDetails.password}
              onChange={(e)=>setuserDetails({...userDetails,password:e.target.value})}
              type="password"
              className="w-full border border-gray-300 px-4 py-2 rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="••••••••"
            />
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-gray-700 mb-1">Confirm Password</label>
            <input
            value={userDetails.confirmPassword}
              onChange={(e)=>setuserDetails({...userDetails,confirmPassword:e.target.value})}
              type="password"
              className="w-full border border-gray-300 px-4 py-2 rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="••••••••"
            />
          </div>

          {/* Submit */}
          <button
            type="button"
            onClick={handleRegister}
            className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
          >
            Register
          </button>
        </form>

        <p className="text-sm text-gray-600 mt-4 text-center">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-600 hover:underline">
            Login here
          </Link>
        </p>
      </div>
    </div>

    <ToastContainer position="top-center" theme="colored" autoClose={2000}/>
    </>
  );
}

export default Auth;
