import React from 'react'
import Logo from './Logo'
import Menu from './Menu'

const NavbarContainer = () => {
  return (
    <header className=' bg-gray-700 w-[100vw] h-[70px] text-white flex justify-between items-center'>
        <Logo/>
        <Menu/>
    </header>
  )
}

export default NavbarContainer