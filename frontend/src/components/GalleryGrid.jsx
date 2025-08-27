import React from "react";

const GalleryGrid = ({ images, setSelectedImage }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {images.length > 0 ? (
        images.map((image) => (
          <div key={image.id} className="relative group cursor-pointer">
            <img
              src={image.url}
              alt="Gallery"
              className="w-full h-48 object-cover rounded-lg shadow-lg hover:scale-105 transition"
              onClick={() => setSelectedImage(image)}
            />
          </div>
        ))
      ) : (
        <p className="text-center text-[#FFB22C] mt-6 col-span-full">
          No images found.
        </p>
      )}
    </div>
  );
};

export default GalleryGrid;
