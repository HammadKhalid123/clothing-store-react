import React, { useState } from "react";
import { FiUser, FiLock } from "react-icons/fi";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../Firebase"; // Firebase config import karo
import { motion } from "framer-motion"; // Framer Motion import karo

function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(""); // Error handle karne ke liye

  const handleSignup = async () => {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      console.log("User Created: ", userCredential.user);
      alert("Signup Successful! Now you can login.");
      window.location.href = "/"; // Signup ke baad login page pe redirect karo
    } catch (error) {
      console.error("Signup Error: ", error.message);
      setError(error.message); // Error ko state me store karo
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-r from-purple-500 to-pink-500 relative overflow-hidden">
      {/* Left Side Animation - Floating Circles */}
      <motion.div
        initial={{ x: -100, y: -100, opacity: 0 }}
        animate={{ x: 0, y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="absolute left-0 top-0"
      >
        <motion.div
          className="w-20 h-20 bg-white rounded-full opacity-20"
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        />
      </motion.div>

      <motion.div
        initial={{ x: -150, y: -150, opacity: 0 }}
        animate={{ x: 0, y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute left-0 top-0"
      >
        <motion.div
          className="w-12 h-12 bg-white rounded-full opacity-20"
          animate={{ y: [0, -30, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
        />
      </motion.div>

      {/* Right Side Animation - Moving Shapes */}
      <motion.div
        initial={{ x: 100, y: -100, opacity: 0 }}
        animate={{ x: 0, y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="absolute right-0 top-0"
      >
        <motion.div
          className="w-24 h-24 bg-white opacity-20 rotate-45"
          animate={{ x: [0, 20, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        />
      </motion.div>

      <motion.div
        initial={{ x: 150, y: -150, opacity: 0 }}
        animate={{ x: 0, y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute right-0 top-0"
      >
        <motion.div
          className="w-16 h-16 bg-white opacity-20 rounded-lg"
          animate={{ x: [0, -20, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
        />
      </motion.div>

      {/* Signup Form */}
      <div className="bg-white p-8 rounded-lg shadow-2xl transform transition-all hover:scale-105 z-10">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">Signup</h1>

        {error && <p className="text-red-500 text-center mb-4">{error}</p>}

        <div className="flex flex-row border-2 border-gray-300 gap-2 px-3 rounded-lg py-2 mb-4 focus-within:border-purple-500 transition-all">
          <FiUser className="size-7 scale-110 text-gray-500" />
          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="placeholder:text-gray-500 font-bold focus:outline-none w-60"
          />
        </div>

        <div className="flex flex-row border-2 border-gray-300 gap-2 px-3 rounded-lg py-2 mb-6 focus-within:border-purple-500 transition-all">
          <FiLock className="size-7 scale-110 text-gray-500" />
          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="placeholder:text-gray-500 font-bold focus:outline-none w-60"
          />
        </div>

        <button
          onClick={handleSignup}
          className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold text-lg rounded-lg p-2 hover:from-purple-700 hover:to-pink-700 transition-all"
        >
          Signup
        </button>

        <p className="text-center text-gray-600 mt-4">
          Already have an account?{" "}
          <a href="/" className="text-purple-600 hover:text-purple-800 transition-all">
            Login
          </a>
        </p>
      </div>
    </div>
  );
}

export default Signup;