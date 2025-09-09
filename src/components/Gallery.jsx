import React from "react";

const images = [
  "/src/assets/gal1.jpg",
  "/src/assets/gal2.jpg",
  "/src/assets/gal3.png",
  "/src/assets/gal4.jpg",
  "/src/assets/gal5.webp",
  "/src/assets/gal6.webp",
  "/src/assets/hill town.jpg",
  "/src/assets/tourism.jpg",
];

const Gallery = () => {
  return (
    <div>
      <div
        className="relative bg-black bg-cover bg-center h-96"
        style={{ backgroundImage: "url('/src/assets/hero.png')" }}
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
