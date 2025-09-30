
import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function Registration() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = { username, password, email, address };

    try {
      const ans = await axios.post("http://localhost:8000/api/register", formData);
      console.log("data aa gaya", ans.data.data);

      // token save
      localStorage.setItem("token", ans.data.token);

      alert("Form submitted successfully!");

      // reset fields
      setUsername("");
      setPassword("");
      setEmail("");
      setAddress("");
    } catch (error) {
      console.error("Error while submitting:", error);
      alert("Registration failed, please try again!");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-purple-700 via-pink-600 to-red-500 p-4">
      <div className="w-full max-w-md bg-white/20 backdrop-blur-lg shadow-2xl rounded-2xl p-8 border border-white/30">
        <h2 className="text-3xl font-bold text-center text-white mb-6 drop-shadow-md">
          Create Account
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            value={username}
            placeholder="Enter your name"
            onChange={(e) => setUsername(e.target.value)}
            className="w-full px-4 py-2 rounded-xl bg-white/30 text-white placeholder-gray-200 outline-none focus:ring-2 focus:ring-pink-400"
          />
          <input
            type="password"
            value={password}
            placeholder="Enter your password"
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-2 rounded-xl bg-white/30 text-white placeholder-gray-200 outline-none focus:ring-2 focus:ring-pink-400"
          />
          <input
            value={email}
            placeholder="Enter your email"
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2 rounded-xl bg-white/30 text-white placeholder-gray-200 outline-none focus:ring-2 focus:ring-pink-400"
          />
          <input
            value={address}
            placeholder="Enter your address"
            onChange={(e) => setAddress(e.target.value)}
            className="w-full px-4 py-2 rounded-xl bg-white/30 text-white placeholder-gray-200 outline-none focus:ring-2 focus:ring-pink-400"
          />

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold py-2 rounded-xl hover:opacity-90 transition-all duration-300"
          >
            Register
          </button>
        </form>

        <p className="text-center text-white mt-4">
          Already have an account?{" "}
          <Link to="/login" className="text-yellow-300 font-semibold underline">
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Registration;

