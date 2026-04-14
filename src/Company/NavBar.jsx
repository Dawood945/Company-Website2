import React from 'react'
import { Link } from "react-router-dom";

const NavBar = () => {
  return (
    <div className='flex flex-col sm:flex-row text-white items-center sm:justify-between justify-center px-6 sm:px-8 py-4 bg-gray-700 relative w-full z-50'>
      <h5 className='font-bold font-serif italic text-lg sm:text-xl text-yellow-500 mb-2 sm:mb-0 text-center'>
        DAWOOD MEHMOOD TECHNICAL
      </h5>

      <div className="flex flex-wrap justify-center gap-x-6 sm:gap-x-10 text-sm sm:text-base">
        <Link to={"/"} className='hover:text-yellow-500'>Home</Link>
        <Link to={"/about"} className='hover:text-yellow-500'>About Us</Link>
        <Link to={"/service"} className='hover:text-yellow-500'>Our Services</Link>
        <Link to={"/team"} className='hover:text-yellow-500'>Our Team</Link>
        <Link to={"/contact"} className='hover:text-yellow-500'>Contact Us</Link>
      </div>
    </div>
  )
}

export default NavBar
