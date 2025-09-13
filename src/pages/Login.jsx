import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import { loginApi } from "../services/allApi";

function Login() {
  const [loginDetails, setloginDetails] = useState({
    email: "",
    password: "",
  });
  const navigate = useNavigate();

  const handleLogin = async () => {
    const { email, password } = loginDetails;

    if (!email || !password) {
      toast.info("please fill the form completely");
    } else {
      const result = await loginApi({ email, password });
      console.log(result);

      if (result.status == 200) {
        toast.success("Login successful");

        sessionStorage.setItem(
          "existingUser",
          JSON.stringify(result.data.existingUser)
        );
        sessionStorage.setItem("token", result.data.token);
        sessionStorage.setItem("email", result.data.existingUser.email);

        setloginDetails({
          email: "",
          password: "",
        });

        setTimeout(() => {
          // ✅ check if admin
          if (result.data.existingUser.email === "admin@gmail.com") {
            navigate("/admin/dashboard");
          } else {
            navigate("/");
          }
        }, 2000);
      } else if (result.status == 403 || result.status == 406) {
        toast.warning(result.response.data);
        setloginDetails({
          email: "",
          password: "",
        });
      } else {
        toast.error("something went wrong");
        setloginDetails({
          email: "",
          password: "",
        });
      }
    }
  };

  return (
    <>
      <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
        <div className="bg-white shadow-xl rounded-lg p-8 max-w-md w-full">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
            Login to Your Account
          </h2>

          <form className="space-y-4">
            {/* Email */}
            <div>
              <label className="block text-gray-700 mb-1">Email</label>
              <input
                value={loginDetails.email}
                onChange={(e) =>
                  setloginDetails({ ...loginDetails, email: e.target.value })
                }
                type="email"
                className="w-full border border-gray-300 px-4 py-2 rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="you@example.com"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-gray-700 mb-1">Password</label>
              <input
                value={loginDetails.password}
                onChange={(e) =>
                  setloginDetails({ ...loginDetails, password: e.target.value })
                }
                type="password"
                className="w-full border border-gray-300 px-4 py-2 rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="••••••••"
              />
            </div>

            {/* Submit */}
            <button
              type="button"
              onClick={handleLogin}
              className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
            >
              Login
            </button>
          </form>

          <p className="text-sm text-gray-600 mt-4 text-center">
            New user?{" "}
            <Link to="/register" className="text-blue-600 hover:underline">
              Create an account
            </Link>
          </p>
        </div>
      </div>

      <ToastContainer position="top-center" theme="colored" autoClose={2000} />
    </>
  );
}

export default Login;
