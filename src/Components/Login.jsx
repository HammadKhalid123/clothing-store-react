// import React, { useState } from 'react'
// import { FiUser } from "react-icons/fi";
// import { FiLock } from "react-icons/fi";
// import { FcGoogle } from "react-icons/fc";
// import { signInWithEmailAndPassword } from 'firebase/auth';
// import { auth } from '../Firebase';
// import { signInWithPopup, GoogleAuthProvider } from "firebase/auth";

// function Login() {
//    const [email,setemail]=useState("");
//    const [password,setpassword]=useState("");
//     const handleGoogleLogin = async () => {
//         try {
//           const provider = new GoogleAuthProvider();
//           const result = await signInWithPopup(auth, provider);
//           console.log("Google Logged In: ", result.user);
//           window.location.href = "/home";
//         } catch (error) {
//           console.error("Google Login Error: ", error.code);
//         }
//       };

//       const handleLogin = async () => 
//       {
//         try {
//            console.log("Email: ", email); // Check email value
//            console.log("Password: ", password); // Check password value
//             const userCredential = await signInWithEmailAndPassword(auth, email, password);
//             console.log("User Logged In: ", userCredential.user);
//            window.location.href = "/home";
//         } catch (error) {
//            console.error("Login Error: ", error.code);  // Use error.code instead of error.message
//         }
//       };
//   return (
//     <div>
//      <div className='min-h-screen flex justify-center items-center'>
//         <div className='flex flex-col gap-[10px] '>
//             <h1 className='text-3xl font-bold flex justify-center'>Login</h1>
//             <h4 className=' justify-center font-bold mb-[10px]'>Please enter your login and your password</h4>
            
//             <div className='flex flex-row border-2 border-black gap-[4px] px-[7px] rounded-[10px] py-[4px]'>
//             <FiUser  className='size-7 scale-110'/><input type="email" name="email" id="email" onChange={(e)=>setemail(e.target.value)}  placeholder="Username or Email"
//              className='placeholder:text-black text-[15px] font-bold focus:outline-none w-60 focus:placeholder-transparent'/>
//             </div>
//             <div className='flex flex-row border-2 border-black gap-[4px] px-[7px] rounded-[10px] py-[4px]'>
//             <FiLock  className='size-7 scale-110'/><input type="password" name="password" id="password" onChange={(e)=>setpassword(e.target.value)} placeholder="Password"
//              className='placeholder:text-black text-[15px] focus:outline-none font-bold w-60 focus:placeholder-transparent'/>
//             </div>
//             <button className='text-right mt-[-6px] text-[12px] mb-[10px] font-bold'>Forget Password</button>
//             <button className='border-2 border-black font-bold text-[15px] rounded-[10px] p-[7px] ' onClick={handleLogin}>Login</button>
//             <div className='flex flex-row border-2 border-black gap-[7px] p-[9px] rounded-[10px] bg-black text-white justify-center'>
//             <FcGoogle  className='size-5 scale-110 cursor-pointer' /><button className='text-[12px] font-bold' onClick={handleGoogleLogin}>Or,sign-in with Google</button>
//             </div>
//             <div className=' font-bold justify-center flex'>
//             Dont have Account <a href="" className=' text-blue-500'> Sign_Up</a>
//             </div>
//         </div>
        
          
//         </div>

//     </div>
//   )
// }

// export default Login


import React, { useState } from "react";
import { FiUser, FiLock } from "react-icons/fi";
import { FcGoogle } from "react-icons/fc";
import { signInWithEmailAndPassword, GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { auth } from "../Firebase";
import { motion } from "framer-motion"; // Framer Motion for animations

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleGoogleLogin = async () => {
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      console.log("Google Logged In: ", result.user);
      window.location.href = "/home";
    } catch (error) {
      console.error("Google Login Error: ", error.code);
    }
  };

  const handleLogin = async () => {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      console.log("User Logged In: ", userCredential.user);
      window.location.href = "/home";
    } catch (error) {
      console.error("Login Error: ", error.code);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-r from-purple-600 to-blue-500">
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md"
      >
        <h1 className="text-3xl font-bold text-center text-purple-800 mb-4">Login</h1>
        <p className="text-center text-gray-600 mb-6">
          Please enter your email and password
        </p>

        {/* Email Input */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex items-center border-2 border-gray-300 rounded-lg px-4 py-2 mb-4 focus-within:border-purple-500 transition-all"
        >
          <FiUser className="text-gray-500 text-xl" />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="ml-2 w-full placeholder-gray-500 focus:outline-none"
          />
        </motion.div>

        {/* Password Input */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex items-center border-2 border-gray-300 rounded-lg px-4 py-2 mb-6 focus-within:border-purple-500 transition-all"
        >
          <FiLock className="text-gray-500 text-xl" />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="ml-2 w-full placeholder-gray-500 focus:outline-none"
          />
        </motion.div>

        {/* Forget Password */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-right mb-6"
        >
        
        </motion.div>

        {/* Login Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleLogin}
          className="w-full bg-gradient-to-r from-purple-600 to-blue-500 text-white font-bold py-2 rounded-lg mb-4 hover:from-purple-700 hover:to-blue-600 transition-all"
        >
          Login
        </motion.button>

        {/* Google Login Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="flex items-center justify-center border-2 border-gray-300 rounded-lg px-4 py-2 bg-white hover:bg-gray-50 cursor-pointer transition-all"
          onClick={handleGoogleLogin}
        >
          <FcGoogle className="text-xl mr-2" />
          <span className="text-sm font-bold">Sign in with Google</span>
        </motion.div>

        {/* Sign Up Link */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1 }}
          className="text-center mt-6"
        >
          <p className="text-sm text-gray-600">
            Don't have an account?{" "}
            <a href="/signup" className="text-purple-600 hover:text-purple-800 font-bold transition-all">
              Sign Up
            </a>
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default Login;
