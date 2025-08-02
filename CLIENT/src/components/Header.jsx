import { useState } from "react";
import {Link} from 'react-router-dom'
import { FaAngleDown, FaAngleUp } from "react-icons/fa";

export default function Header() {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    const toggleDropdown = () => {
        setIsDropdownOpen((prevState) => !prevState);
    };

    return (
        <div className="h-[10vh] w-full bg-black text-white fixed flex items-center justify-between px-2 sm:px-12">
            <Link to={'/'} className="text-2xl">CRU<span className="text-red-600">D</span></Link>
          
            <div className="flex gap-2 items-center">
            <Link to={'/contact'} className="flex justify-end">Contact</Link>
                <Link to={'/login'} className="border border-white px-4 rounded-full pb-1">Login</Link>
                <div className="px-3 cursor-pointer flex items-center gap-1" onClick={toggleDropdown}>
                    Admin
                    {isDropdownOpen ? <FaAngleUp className="mt-1"/> : <FaAngleDown className="mt-1" />}
                </div>
                {isDropdownOpen && (
                    <div className="w-fit bg-black/80 mt-8 border-t text-[.9rem] flex flex-col justify-end ml-18">
                        <Link to={'/product'} className="cursor-pointer hover:bg-white/80 hover:text-black duration-500 pl-2 pr-8 py-[2px]">Product</Link>
                        <Link to={'/profile'} className="cursor-pointer hover:bg-white/80 hover:text-black duration-500 pl-2 pr-8 py-[2px]">Profile</Link>
                        <Link to={'/logout'} className="cursor-pointer hover:bg-white/80 hover:text-black duration-500 pl-2 pr-8 py-[2px]">Logout</Link>
                    </div>
                )}
            </div>
            
        </div>
    );
}