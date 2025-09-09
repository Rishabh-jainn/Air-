import React from 'react'
import {FaPlane,FaHotel, FaConciergeBell, FaUmbrellaBeach } from 'react-icons/fa';

const services = [
  {
    icon: <FaPlane className="text-4xl text-blue-500"/> ,
    title: "Flight Booking",
    descripiton: "We provide easy and quick flight booking services to make your tarvels hassle-free.",
  },
  {
    icon:  <FaHotel className="text-4xl text-blue-500"/>,
    title: "Hotel Booking",
    descripiton: "Book hotels at the best price with our exclucive deals and discounts.",
  },
  {
    icon:  <FaUmbrellaBeach className="text-4xl text-blue-500"/>,
    title: "Beach Tours",
   descripiton: "Enjoy relaxing beach with all-inclusive packages and guided tours.",
  },
  {
    icon:  <FaConciergeBell className="text-4xl text-blue-500"/>,
    title: "Conicerge Services",
    descripiton: "Get personailised concierge services for a seamless travels experience.",
  },

];




const Services = () => {
  return (
    <div className="py-12 bg-gray-100">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8">Our Services</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {services.map((services, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md flex flex-col p-8 items-center  transform transition duration-300 hover:scale-110 cursor-pointer"> 
             <div className='mb-4'>{services.icon}</div>
              <div className="p-4 ">
                <h4 className="text-xl font-bold mb-2">{services.title}</h4>
                <p className="text-gray-600">{services.descripiton}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;

