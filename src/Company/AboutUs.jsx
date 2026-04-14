import React from 'react'
import { HiComputerDesktop } from "react-icons/hi2";
import { FaTrophy } from "react-icons/fa6";
import { MdModeEdit } from "react-icons/md";

const AboutUs = () => {
  return (
    <div className='text-white my-10 px-4 sm:px-6 md:px-8 bg-gray-900 pb-10'>
      <h3 className='text-2xl sm:text-3xl font-medium text-blue-600 text-center pb-12'>
        ABOUT US
      </h3>

      {/* Responsive Grid Layout */}
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 items-center justify-center pt-6 sm:pb-6'>
         
        <div className='text-center px-4 sm:px-10 md:px-6 lg:px-4'>
          <HiComputerDesktop className='mx-auto w-10 h-10 hover:animate-bounce'/>
          <h5 className='text-lg sm:text-xl font-bold mt-2'>Easy to Use</h5>
          <p className='mx-4 sm:mx-10 md:mx-6 lg:mx-10 text-sm sm:text-base'>
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. 
            Hic, consequator suscipit libero modi sapiente incidunt.
          </p>           
        </div>
         
        <div className='text-center px-4 sm:px-10 md:px-6 lg:px-4'>
          <FaTrophy className='mx-auto w-10 h-10 hover:animate-pulse'/>
          <h5 className='text-lg sm:text-xl font-bold mt-2'>Awesome Design</h5>
          <p className='mx-4 sm:mx-10 md:mx-6 lg:mx-10 text-sm sm:text-base'>
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. 
            Hic, consequator suscipit libero modi sapiente incidunt.
          </p>           
        </div>
         
        <div className='text-center px-4 sm:px-10 md:px-6 lg:px-4'>
          <MdModeEdit className='mx-auto w-10 h-10 hover:animate-spin'/>
          <h5 className='text-lg sm:text-xl font-bold mt-2'>Easy to Customize</h5>
          <p className='mx-4 sm:mx-10 md:mx-6 lg:mx-10 text-sm sm:text-base'>
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. 
            Hic, consequator suscipit libero modi sapiente incidunt.
          </p>           
        </div>
       
      </div>
    </div>
  )
}

export default AboutUs
