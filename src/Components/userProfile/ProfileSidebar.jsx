import React from 'react'
import { NavLink } from 'react-router-dom';
import { MdAccountBox } from "react-icons/md";
import { FaUserPlus } from "react-icons/fa";
import { MdAddPhotoAlternate } from "react-icons/md";
import { RiLockPasswordFill } from "react-icons/ri";
import { MdDelete } from "react-icons/md";

const ProfileSidebar = () => {
  return (
    <aside className="basis-[18%] bg-gray-700 h-[calc(100vh-70px)]">
      <nav className="w-full">
        <ul className="w-full p-5 flex flex-col">
            <li>
                <NavLink to="/user/profile"
                className={({ isActive }) => 
                  `flex items-center gap-2 py-2 px-4 rounded-md cursor-pointer mb-4 font-semibold hover:bg-pink-400 ${
                    isActive ? "bg-pink-300 hover:bg-pink-400" : ""
                  }`
                }
                end>
                    <span className="text-2xl"><MdAccountBox/></span>
                    <span>My Account</span>
                </NavLink>
            </li>
            <li>
                <NavLink to="/user/profile/add-profile"
                className={({ isActive }) => 
                  `flex items-center gap-2 py-2 px-4 rounded-md cursor-pointer mb-4 font-semibold hover:bg-pink-400 ${
                    isActive ? "bg-pink-300 hover:bg-pink-400" : ""
                  }`
                }>
                    <span className="text-2xl"><FaUserPlus/></span>
                    <span>Add Profile</span>
                </NavLink>
            </li>
            <li>
                <NavLink to="/user/profile/upload-profile-photo"
                className={({ isActive }) => 
                  `flex items-center gap-2 py-2 px-4 rounded-md cursor-pointer mb-4 font-semibold hover:bg-pink-400 ${
                    isActive ? "bg-pink-300 hover:bg-pink-400" : ""
                  }`
                }>
                    <span className="text-2xl"><MdAddPhotoAlternate/></span>
                    <span>Upload Profile Photo</span>
                </NavLink>
            </li>
            <li>
                <NavLink to="/user/profile/change-password"
                className={({ isActive }) => 
                  `flex items-center gap-2 py-2 px-4 rounded-md cursor-pointer mb-4 font-semibold hover:bg-pink-400 ${
                    isActive ? "bg-pink-300 hover:bg-pink-400" : ""
                  }`
                }>
                    <span className="text-2xl"><RiLockPasswordFill/></span>
                    <span>Change Password</span>
                </NavLink>
            </li>
            <li>
                <NavLink to="/user/profile/delete-account"
                className={({ isActive }) => 
                  `flex items-center gap-2 py-2 px-4 rounded-md cursor-pointer mb-4 font-semibold hover:bg-pink-400 ${
                    isActive ? "bg-pink-300 hover:bg-pink-400" : ""
                  }`
                }>
                    <span className="text-2xl"><MdDelete/></span>
                    <span>Delete Account</span>
                </NavLink>
            </li>
        </ul>
      </nav>
    </aside>
  )
}

export default ProfileSidebar;
