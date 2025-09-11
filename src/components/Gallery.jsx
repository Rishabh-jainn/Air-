import React from "react";

import gal1 from "../assets/gal1.jpg";
import gal2 from "../assets/gal2.jpg";
import gal3 from "../assets/gal3.png";
import gal4 from "../assets/gal4.jpg";
import gal5 from "../assets/gal5.webp";
import gal6 from "../assets/gal6.webp";
import hilltown from "../assets/hill town.jpg";
import tourism from "../assets/tourism.jpg";
import hero from "../assets/hero.png";

const images = [gal1, gal2, gal3, gal4, gal5, gal6, hilltown, tourism];

const Gallery = () => {
  return (
    <div>
      <div
        className="relative bg-black bg-cover bg-center h-96"
        style={{ backgroundImage: `url(${hero})` }}
      >
        <div className="absolute inset-0  bg-opacity-50 flex flex-col items-center justify-center">
          <h3 className="text-4xl md:text-6xl font-bold text-white mb-4">
            Gallery View
          </h3>
        </div>
      </div>
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-6 grid-cols-1 md:grid-cols-3 lg:grid-cols-4">
          {images.map((image) => (
            <div className="rounded-lg overflow-hidden shadow-md">
              <img
                src={image}
                alt=""
                className="w-full h-full object-cover  transform transition duration-300 hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Gallery;
