import gal1 from "../assets/gal1.jpg";
import gal2 from "../assets/gal2.jpg";
import gal3 from "../assets/gal3.png";
import gal4 from "../assets/gal4.jpg";
import gal5 from "../assets/gal5.webp";
import gal6 from "../assets/gal6.webp";
import hilltown from "../assets/hill town.jpg";
import tourism from "../assets/tourism.jpg";

const destinations = [
  { image: gal1, title: "Singapore", subTitle: "Singapore, officially ..." },
  { image: gal2, title: "Thailand", subTitle: "Thailand is a Southeast..." },
  { image: gal3, title: "Paris", subTitle: "Paris, France's capital..." },
  { image: gal4, title: "New Zealand", subTitle: "New Zealand is an island..." },
  { image: gal5, title: "Bora Bora", subTitle: "Bora Bora is a small island..." },
  { image: gal6, title: "London", subTitle: "London, the capital of England..." },
  { image: hilltown, title: "San Gimignano", subTitle: "A small medieval hill town..." },
  { image: tourism, title: "Amasra", subTitle: "A historical fortress built..." },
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
