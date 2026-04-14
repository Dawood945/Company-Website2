import React from 'react'
import { FaCamera } from "react-icons/fa6";
import { GoCopy } from "react-icons/go";
import { FaComments } from "react-icons/fa";
import ElonMusk from '../assets/Elon Musk.jpg'
import MD from '../assets/Managing Director.jpg'
import VCEO from '../assets/VCEO.jpg'

const Team = () => {
  return (
    <div className='text-white my-4 bg-gray-900 pt-24 rounded-tr-[4rem] rounded-bl-[4rem] pb-12'>
      <h3 className='text-2xl font-medium text-blue-600 text-center pb-6'>
        OUR TEAM
      </h3>

      {/* Responsive Grid */}
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center px-4 sm:px-8'>
         
        <div className='text-center w-56'>
          <img src={ElonMusk} alt="Elon Musk" className='rounded-full object-cover w-32 h-32 border-4 border-double mx-auto mb-2'/>
          <h5 className='text-xl font-bold'>ELON MUSK</h5>
          <h6 className='text-blue-500 text-lg font-medium'>CEO & Founder</h6>  
          <p className='text-orange-300 font-medium'>Web Developer & Programmer</p> 
          <div className='flex justify-center gap-x-4 pt-2'>
              <FaCamera />
              <GoCopy />
              <FaComments />
          </div>        
        </div>
         
        <div className='text-center w-56'>
          <img src={VCEO} alt="VCEO" className='rounded-full object-cover w-32 h-32 border-4 border-double mx-auto mb-2'/>
          <h5 className='text-xl font-bold'>RAMZAY ALYA</h5>
          <h6 className='text-blue-500 text-lg font-medium'>VCEO & Planner</h6>  
          <p className='text-orange-300 font-medium'>IT Expert</p>     
          <div className='flex justify-center gap-x-4 pt-2'>
              <FaCamera />
              <GoCopy />
              <FaComments />
          </div>                
        </div>
         
        <div className='text-center w-56'>
          <img src={MD} alt="Managing Director" className='rounded-full w-32 h-32 border-4 border-double object-cover mx-auto mb-2'/>
          <h5 className='text-xl font-bold'>JENNIFER OKLA</h5>
          <h6 className='text-blue-500 text-lg font-medium'>Managing Director</h6>  
          <p className='text-orange-300 font-medium'>Web Designer</p>     
          <div className='flex justify-center gap-x-4 pt-2'>
              <FaCamera />
              <GoCopy />
              <FaComments />
          </div>                
        </div>

      </div>
    </div>
  )
}

export default Team
