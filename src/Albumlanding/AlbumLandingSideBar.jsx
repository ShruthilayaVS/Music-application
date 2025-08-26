import React from 'react'
import { GiHamburgerMenu } from 'react-icons/gi'
import { BiSolidAlbum } from "react-icons/bi";
import { NavLink } from 'react-router-dom';

const AlbumLandingSidebar = () => {
  return (
    <aside className='basis-[15%] bg-gray-700 min-h-[calc(100vh-70px)] text-white'>
      <nav className='w-full px-5 py-3'>
        <ul className='w-full flex flex-col'>
          <li className='py-2 px-6 bg-pink-500 rounded flex items-center gap-3 mb-3'>
            <span className='text-xl'><GiHamburgerMenu /></span>
            <span className='text-lg tracking-wider'>Explore</span>
          </li>
          <li>
            <NavLink 
              to="/" 
              end 
              className={({ isActive }) => 
                `py-2 px-6 flex items-center gap-2 rounded cursor-pointer 
                 ${isActive ? "bg-pink-300 hover:bg-pink-400" : "hover:bg-pink-400"}`
              }
            >
              <BiSolidAlbum />
              <span>Popular Albums</span>
            </NavLink>
          </li>
        </ul>
      </nav>
    </aside>
  )
}

export default AlbumLandingSidebar
