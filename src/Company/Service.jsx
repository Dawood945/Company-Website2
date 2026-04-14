import React from 'react'

const Service = () => {
  return (
    <div className='min-h-screen px-24 bg-gray-900 pt-2  my-4 rounded-tl-[4rem] rounded-br-[4rem]'>
      <h3 className='text-2xl underline-offset-[16px] font-medium text-blue-700 text-center pb-4'>
        BEST SERVICES
      </h3>

      {/* Responsive Grid Layout */}
      <div className='max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 justify-items-center py-6'>
        
        {/* Plan 1 */}
        <div className='text-center bg-slate-50 rounded-md hover:scale-105 transition duration-300 w-full sm:w-80'>
          <h4 className='text-2xl font-semibold font-serif border-b py-6'>BASIC</h4>
          <div className='bg-white py-6 border-b'>
            <ul className='leading-loose tracking-wide'>
              <li>$ <span className='text-3xl'>20</span> / month</li>
              <li className='pt-2'>Responsive website</li>
              <li>Free Name</li>
              <li>Mobile Friendly</li>
              <li>Webmail Free</li>
              <li>Customer Support</li>
            </ul>
          </div>
          <button className='bg-green-500 px-2 py-2 rounded-lg text-white my-6'>Purchase</button>
        </div>

        {/* Plan 2 */}
        <div className='text-center bg-slate-50 rounded-md hover:scale-105 transition duration-300 w-full sm:w-80'>
          <h4 className='text-2xl font-semibold font-serif border-b py-6 text-yellow-300'>STANDARD</h4>
          <div className='bg-white py-6 border-b'>
            <ul className='leading-loose tracking-wide'>
              <li>$ <span className='text-3xl text-yellow-300'>40</span> / month</li>
              <li className='pt-2'>Responsive website</li>
              <li>Free Name</li>
              <li>Mobile Friendly</li>
              <li>Webmail Free</li>
              <li>Customer Support</li>
            </ul>
          </div>
          <button className='bg-green-500 px-2 py-2 rounded-lg text-white my-6'>Purchase</button>
        </div>

        {/* Plan 3 */}
        <div className='text-center bg-slate-50 rounded-md hover:scale-105 transition duration-300 w-full sm:w-80'>
          <h4 className='text-2xl font-semibold font-serif border-b py-6'>UNLIMITED</h4>
          <div className='bg-white py-6 border-b'>
            <ul className='leading-loose tracking-wide'>
              <li>$ <span className='text-3xl'>60</span> / month</li>
              <li className='pt-2'>Responsive website</li>
              <li>Free Name</li>
              <li>Mobile Friendly</li>
              <li>Webmail Free</li>
              <li>Customer Support</li>
            </ul>
          </div>
          <button className='bg-green-500 px-2 py-2 rounded-lg text-white my-6'>Purchase</button>
        </div>

      </div>
    </div>
  )
}

export default Service
