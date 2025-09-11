import React from 'react'
import hero from "../assets/hero.png";

const About = () => {
  return (
    <div className='bg-gray-100'>
          <div
        className="relative bg-black bg-cover bg-center h-96"
          style={{ backgroundImage: `url(${hero})` }}
      >
        <div className="absolute inset-0  bg-opacity-50 flex flex-col items-center justify-center">
          <h3 className="text-4xl md:text-6xl font-bold text-white mb-4">
            About
          </h3>
        </div>
      </div>

       <div className='container mx-auto px-4 py-12'>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
               <div className='flex items-center justify-center'>
                <img src='/src/assets/hero.png' alt="" className='rounded-lg shadow-md w-full h-auto'/>
               </div>
               <div className='flex flex-col justify-center'> 
                <h3 className='text-2xl font-bold mb-4'>Who We Are</h3>
                <p className='text-gray-700 mb-4'>We are a passionate travel agency commited to providing the best travel experience for our clients.
                    Our team of dedicated dprofessionals works tierlessly to ensure your trips are seamless and unforgettable
                </p>

                <h3 className='text-2xl font-bold mb-4'>Our Mission</h3>
                <p className='text-gray-700 mb-4'>Our Mission is to create travel experience that inspire and enrich the lives of our clients.
                  We believe in personalized services, attention to details, and providing exceptional value
                </p>
               </div>
        </div>
       </div>


    </div>
  )
}

export default About
