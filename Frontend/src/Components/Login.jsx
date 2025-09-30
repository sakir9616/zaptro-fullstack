import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    if (email === "sakirkhan7976@gmail.com" && pass === "123") {
      alert("Login Successful");
      navigate("/");
    } else {
      alert("Invalid Credentials");
    }
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-black via-purple-700 to-black flex justify-center items-center">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-xl p-8 w-[90%] max-w-sm flex flex-col items-center"
      >
        <h2 className="text-2xl font-bold mb-6 text-center text-black">Login</h2>
        
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border p-2 mb-4 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={pass}
          onChange={(e) => setPass(e.target.value)}
          className="w-full border p-2 mb-4 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
          required
        />

        <button
          type="submit"
          className="w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-red-500"
        >
          Login
        </button>

        <p className="mt-4 text-sm text-center text-gray-700">
          Don't have an account?{" "}
          <Link to="/register" className="text-blue-600 underline">
            Register here
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Login;
