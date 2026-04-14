import React from 'react'

const Contact = () => {
  return (
    <div className='text-white bg-gray-800 pt-24 pb-8'>
      <h3 className='text-2xl font-medium text-center pb-4'>CONTACT US</h3>

      {/* Responsive Container */}
      <div className='italic w-[90%] sm:w-[80%] md:w-[70%] lg:w-[60%] xl:w-[50%] mx-auto pt-4'>
        {/* Contact Form */}
        <div className='text-white px-4 sm:px-6 md:px-8 pt-4'>
          
          <h5
            style={{ textShadow: '2px 2px 2px black' }}
            className='tracking-wider font-serif font-medium pb-1'
          >
            User Name:
          </h5>
          <input
            type="text"
            name="name"
            id="name"
            className='border border-black w-full px-2 py-1 rounded-md'
          />

          <h5
            style={{ textShadow: '2px 2px 2px black' }}
            className='tracking-wider font-serif font-medium mt-4 pb-1'
          >
            E-mail:
          </h5>
          <input
            type="email"
            name="email"
            id="email"
            className='border border-black w-full px-2 py-1 rounded-md'
          />

          <h5
            style={{ textShadow: '2px 2px 2px black' }}
            className='tracking-wider font-serif font-medium mt-4 pb-1'
          >
            Message:
          </h5>
          <textarea
            cols="70"
            rows="6"
            className='border border-black rounded-md px-2 py-1 w-full'
            placeholder='Your Message...'
          ></textarea>

          <div className='flex flex-col sm:flex-row gap-2 sm:gap-4 mt-4'>
            <input
              type="reset"
              value="RESET"
              className='bg-blue-500 px-6 py-2 text-white font-serif border-2 border-black italic tracking-widest rounded-md cursor-pointer hover:bg-blue-600 w-full sm:w-auto'
            />
            <input
              type="submit"
              value="SUBMIT"
              className='bg-red-500 px-6 py-2 text-white font-serif border-2 border-black italic tracking-widest rounded-md cursor-pointer hover:bg-red-600 w-full sm:w-auto'
            />
          </div>

        </div>
      </div>
    </div>
  )
}

export default Contact
