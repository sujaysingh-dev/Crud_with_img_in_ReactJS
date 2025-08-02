import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";

export default function Login() {
  const [email_id, setEmail_id] = useState(""); 
  const [password, setPassword] = useState(""); 
  const navigate = useNavigate(); 

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (email_id && password) {
      try {
        const response = await axios.post("http://localhost:8000/api/login", {
          email_id,
          password,
        });
        console.log("Login successful:", response.data);
        navigate("/dashboard");
      } catch (error) {
        console.error("Login failed:", error.response?.data?.message || error.message);
      }
    } else {
      console.log("All fields are required.");
    }
  };


  return(
    <div className="p-2 h-[80vh] flex items-center justify-center">
      <form onSubmit={handleSubmit} className="flex flex-col w-[18rem] sm:w-[22rem]">

        <h1 className="text-2xl">LOGIN USER</h1>

        <label className="text-[.9rem] mt-6">Email id</label>
        <input type="email" onChange={e => setEmail_id(e.target.value)}className="border h-[2rem] text-[.8rem] px-3" />

        <label className="text-[.9rem] mt-4">Password</label>
        <input type="password" onChange={e => setPassword(e.target.value)} className="border h-[2rem] text-[.8rem] px-3"/>

        <button className="border h-[2rem] text-[1rem] mt-4 bg-blue-500 hover:bg-blue-600 duration-500 text-white cursor-pointer">LOGIN</button>
        <p className="text-[.9rem]">I don't have account ? <Link to={'/register'} className="hover:text-blue-500 duration-500">Register</Link></p>

      </form>
    </div>
  )
}
