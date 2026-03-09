import React, { useState } from "react";
import { Link } from "react-router-dom";
import google from "../../public/images/icons8-google-48.png";

export default function Login() {
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');

  const handleLogin =()=>{
    const loginData = {email,password};
  }

  return (
    <section className="py-15 flex items-center justify-center bg-gray-100">
      <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold text-blue-600 text-center mb-6">
          Login
        </h1>

        <form className="space-y-4">
          <input
            type="email"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
            name="email"
            placeholder="Email Address"
            className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
          <input
            type="password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
            name="password"
            placeholder="Password"
            className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

          
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                name="rememberMe"
                className="h-4 w-4 text-blue-600 border-gray-300 rounded"
              />
              <span>Remember Me</span>
            </label>
            <Link to="/forgot-password" className="text-blue-600 hover:underline">
              Forgot Password?
            </Link>
          </div>

          <button
            type="submit"
            onClick={handleLogin}
            className="w-full bg-blue-600 text-white py-2 rounded font-semibold hover:bg-blue-700 transition"
          >
            Login
          </button>
        </form>

        
        <div className="flex items-center my-6">
          <hr className="flex-grow border-gray-300" />
          <span className="px-2 text-gray-500 text-sm">OR</span>
          <hr className="flex-grow border-gray-300" />
        </div>

        
        <button
          type="button"
          className="w-full flex items-center justify-center space-x-2 border border-gray-300 py-2 rounded hover:bg-gray-100 transition"
        >
          <img src={google} alt="Google Logo" className="h-5 w-5" />
          <span className="font-medium text-gray-700">Login with Google</span>
        </button>

        <p className="mt-4 text-center text-sm text-gray-600">
          Don’t have an account?{" "}
          <Link to="/register" className="text-blue-600 hover:underline">
            Register
          </Link>
        </p>
      </div>
    </section>
  );
}
