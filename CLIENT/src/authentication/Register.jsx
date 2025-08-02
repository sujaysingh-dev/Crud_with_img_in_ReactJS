import axios from "axios";
import { useState } from "react";
import toast, { Toaster } from 'react-hot-toast';
import { Link, useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate(); 
  const [photo, setPhoto] = useState(null);
  const [username, setUsername] = useState("");
  const [email_id, setEmail_id] = useState("");
  const [password, setPassword] = useState("");
  const [repassword, setRepassword] = useState("");

  const notify = () => toast.success(`New user created as : ${username}.`);
  const errornotify = () => toast.error('Password not matched, Try again...');

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("photo", photo);
    formData.append("username", username);
    formData.append("email_id", email_id);
    formData.append("password", password);

    if(password !== repassword){
      errornotify();
    }else{
      try {
        const response = await axios.post("http://localhost:8000/api/register", formData,{
            headers: { "Content-Type": "multipart/form-data" },
          }
        );
        notify();
        setTimeout(() => {
          navigate("/login"); 
        }, 2000); 
      } catch (error) {
        if (error.response) {
          console.error("Error Response:", error.response.data);
          alert(`Error: ${error.response.data.message || "Something went wrong!"}`);
        } else {
          console.error("Error:", error.message);
          alert("An unexpected error occurred. Please try again later.");
        }
      }
    }    
  };

  return (
    <div className="p-2 h-[80vh] flex items-center justify-center">
      <form onSubmit={handleSubmit} className="flex flex-col w-[18rem] sm:w-[22rem]">
        <h1 className="text-2xl">REGISTER USER</h1>

        <label className="text-[.9rem] mt-4">User Photo</label>
        <input type="file" onChange={(e) => setPhoto(e.target.files[0])} className="border h-[2rem] text-[.8rem] px-3 cursor-pointer pt-[4px] capitalize"/>

        <label className="text-[.9rem] mt-2">Username</label>
        <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} className="border h-[2rem] text-[.8rem] px-3 capitalize"/>

        <label className="text-[.9rem] mt-2">Email id</label>
        <input type="email" value={email_id} onChange={(e) => setEmail_id(e.target.value)} className="border h-[2rem] text-[.8rem] px-3 capitalize"/>

        <label className="text-[.9rem] mt-2">Password</label>
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="border h-[2rem] text-[.8rem] px-3"/>

        <label className="text-[.9rem] mt-2">Re-Password</label>
        <input type="password" value={repassword} onChange={(e) => setRepassword(e.target.value)} className="border h-[2rem] text-[.8rem] px-3"/>

        <button className="border h-[2rem] text-[1rem] mt-4 bg-blue-500 hover:bg-blue-600 duration-500 text-white cursor-pointer">REGISTER</button>
        
        <p className="text-[.9rem]">I have already an account?{" "}<Link to={"/login"} className="hover:text-blue-500 duration-500">Login</Link></p>
      
        <Toaster/>

      </form>
    </div>
  );
}