import React from 'react'
import img1 from '../assets/1.jpg'
import img2 from '../assets/2.jpg'
import img3 from '../assets/3.jpg'
import img4 from '../assets/Elon Musk.jpg'
import img5 from '../assets/VCEO.jpg'
import img6 from '../assets/Managing Director.jpg'

const Footer = () => {
  return (
    <div className="bg-black py-8 px-4 sm:px-8 md:px-16 lg:px-24">
      {/* Top Section */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 items-start py-8">

        {/* 1st div */}
        <div className="text-center md:text-left">
          <h3 className="text-blue-500 text-3xl sm:text-4xl font-semibold italic pb-3">
            DAWOOD MEHMOOD CH
          </h3>
          <p className="text-white italic text-sm sm:text-base leading-relaxed">
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Optio, veritatis,
            ducimus vitae officia fugit commodi minus eaque molestiae praesentium perferendis
            dolore? Ut non provident, nesciunt ea nostrum, deleniti repellendus debitis commodi
            voluptatibus fugit vitae consectetur?
          </p>
        </div>

        {/* 2nd div */}
        <div className="text-center">
          <h3 className="text-blue-500 text-3xl sm:text-4xl font-semibold italic pb-3">
            CONTENT
          </h3>
          <ul className="text-white italic pt-4 text-base sm:text-lg space-y-2">
            <li className="hover:text-blue-400 cursor-pointer">Home</li>
            <li className="hover:text-blue-400 cursor-pointer">About Us</li>
            <li className="hover:text-blue-400 cursor-pointer">Services</li>
            <li className="hover:text-blue-400 cursor-pointer">Our Team</li>
            <li className="hover:text-blue-400 cursor-pointer">Contact Us</li>
          </ul>
        </div>

        {/* 3rd div */}
        <div className="flex justify-center">
          <div className="grid grid-cols-3 gap-2 sm:gap-4 pt-6 max-w-xs">
            <img src={img1} alt="No image" className="w-20 h-20 sm:w-24 sm:h-24 border-2 object-cover rounded-md" />
            <img src={img2} alt="No image" className="w-20 h-20 sm:w-24 sm:h-24 border-2 object-cover rounded-md" />
            <img src={img3} alt="No image" className="w-20 h-20 sm:w-24 sm:h-24 border-2 object-cover rounded-md" />
            <img src={img4} alt="No image" className="w-20 h-20 sm:w-24 sm:h-24 border-2 object-cover rounded-md" />
            <img src={img5} alt="No image" className="w-20 h-20 sm:w-24 sm:h-24 border-2 object-cover rounded-md" />
            <img src={img6} alt="No image" className="w-20 h-20 sm:w-24 sm:h-24 border-2 object-cover rounded-md" />
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto text-white text-center border-t border-gray-700 pt-6">
        <p className="text-sm sm:text-base pb-2">
          Copyright © {new Date().getFullYear()} All Rights Reserved.{" "}
          Designed by <span className="text-blue-400 underline">Dawood Mehmood</span>
        </p>
      </div>
    </div>
  )
}

export default Footer
