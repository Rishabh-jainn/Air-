import React from "react";

const destinations = [
  {
    image: "/src/assets/gal1.jpg",
    title: "Singapore",
    subTitle: "Singapore, officialy thr Republic of Singapore, is a",
    
  },
  {
    image: "/src/assets/gal2.jpg",
    title: "Thailand",
    subTitle: "Thailand is a Southeast Asia country. It's known for",
   
  },
  {
    image: "/src/assets/gal3.png",
    title: "Paris",
    subTitle: "Paris, France's capital, is a major European city and a",
 
  },
  {
    image: "/src/assets/gal4.jpg",
    title: "New Zealand",
    subTitle: "New Zealand is an island country in the",
    
  },
  {
    image: "/src/assets/gal5.webp",
    title: "Bora Bora",
    subTitle: "Bora Bora is a small South Pacific island northwest of",
   
  },
  {
    image: "/src/assets/gal6.webp",
    title: "London",
    subTitle: "London, the capital of England and the United",
   
  },
    {
    image: "/src/assets/hill town.jpg",
    title: "San Gimignano",
    subTitle: "A small medieval hill town in the Tuscany region of central Italy, in the province of Siena.",
   
  },
    {
    image: "/src/assets/tourism.jpg",
    title: " Amasra",
    subTitle: " A historical fortress built in Roman times and expanded by the Byzantines, Genoese, and Ottomans.",
    
  },

];

const PopularDestination = () => {
  return (
    <div className="py-12 bg-gray-100">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8">Popular Destinations</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {destinations.map((city, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden cursor-pointer"> 
              <img src={city.image} alt="" className="w-full h-48 object-cover transform transition duration-300 hover:scale-110"/>
              <div className="p-4">
                <h4 className="text-xl font-bold mb-2">{city.title}</h4>
                <p className="text-gray-600">{city.subTitle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PopularDestination;
