import React, { useState, useEffect } from "react";
import { FaTimes } from "react-icons/fa";

// Sample Image Data (Replace with Backend API Data)
const imageData = [
  { id: 3, url: "/gallery-images/img (3).jpg", year: 2021, class: "BCA" },
  { id: 4, url: "/gallery-images/img (4).jpg", year: 2020, class: "BBA" },
  { id: 5, url: "/gallery-images/img (5).jpg", year: 2019, class: "B.Sc." },
  { id: 6, url: "/gallery-images/img (6).jpg", year: 2018, class: "B.Com." },
  { id: 7, url: "/gallery-images/img (7).jpg", year: 2017, class: "DCA" },
  { id: 8, url: "/gallery-images/img (8).jpg", year: 2016, class: "B.Sc. B.Ed." },
  { id: 9, url: "/gallery-images/img (9).jpg", year: 2015, class: "BA" },
  { id: 10, url: "/gallery-images/img (10).jpg", year: 2014, class: "B.A." },
  { id: 11, url: "/gallery-images/img (11).jpg", year: 2013, class: "BBA" },
  { id: 12, url: "/gallery-images/img (12).jpg", year: 2012, class: "BCA" },
  { id: 13, url: "/gallery-images/img (13).jpg", year: 2011, class: "B.Sc." },
  { id: 14, url: "/gallery-images/img (14).jpg", year: 2010, class: "B.Com." },
  { id: 15, url: "/gallery-images/img (15).jpg", year: 2009, class: "B.Sc. B.Ed." },
  { id: 16, url: "/gallery-images/img (16).jpg", year: 2008, class: "DCA" },
  { id: 17, url: "/gallery-images/img (17).jpg", year: 2007, class: "BCA" },
  { id: 18, url: "/gallery-images/img (18).jpg", year: 2006, class: "B.A." },
  { id: 19, url: "/gallery-images/img (19).jpg", year: 2005, class: "BA" },
  { id: 20, url: "/gallery-images/img (20).jpg", year: 2004, class: "BBA" },
  { id: 21, url: "/gallery-images/img (21).jpg", year: 2003, class: "B.Sc. B.Ed." },
  { id: 22, url: "/gallery-images/img (22).jpg", year: 2002, class: "BCA" },
  { id: 23, url: "/gallery-images/img (23).jpg", year: 2001, class: "B.Com." },
  { id: 24, url: "/gallery-images/img (24).jpg", year: 2000, class: "B.Sc." },
  { id: 25, url: "/gallery-images/img (25).jpg", year: 1999, class: "DCA" },
  { id: 26, url: "/gallery-images/img (26).jpg", year: 1998, class: "B.A." },
  { id: 27, url: "/gallery-images/img (27).jpg", year: 1997, class: "B.Sc. B.Ed." },
  { id: 28, url: "/gallery-images/img (28).jpg", year: 1996, class: "BBA" },
  { id: 29, url: "/gallery-images/img (29).jpg", year: 1995, class: "BCA" },
  { id: 30, url: "/gallery-images/img (30).jpg", year: 1994, class: "B.Com." },
  { id: 31, url: "/gallery-images/img (31).jpg", year: 1993, class: "B.Sc." },
  { id: 32, url: "/gallery-images/img (32).jpg", year: 1992, class: "BBA" },
  { id: 33, url: "/gallery-images/img (33).jpg", year: 1991, class: "BA" },
  { id: 34, url: "/gallery-images/img (34).jpg", year: 1990, class: "B.A." },
  { id: 35, url: "/gallery-images/img (35).jpg", year: 1989, class: "BCA" },
  { id: 36, url: "/gallery-images/img (36).jpg", year: 1988, class: "DCA" },
  { id: 37, url: "/gallery-images/img (37).jpg", year: 1988, class: "BBA" },
  { id: 38, url: "/gallery-images/img (38).jpg", year: 1988, class: "B.Com." },
  { id: 39, url: "/gallery-images/img (39).jpg", year: 1988, class: "B.Sc." },
  { id: 40, url: "/gallery-images/img (40).jpg", year: 1988, class: "B.Sc. B.Ed." },
  { id: 41, url: "/gallery-images/img (41).jpg", year: 1988, class: "BA" },
];


const Gallery = () => {
  const [selectedYear, setSelectedYear] = useState("All");
  const [selectedClass, setSelectedClass] = useState("All");
  const [selectedImage, setSelectedImage] = useState(null);
  const [filteredImages, setFilteredImages] = useState([]);

  // Extract unique years and classes dynamically (Sorted)
  const uniqueYears = [...new Set(imageData.map((img) => img.year))].sort(
    (a, b) => b - a
  );
  const uniqueClasses = [...new Set(imageData.map((img) => img.class))];

  // Filter images based on selected filters
  useEffect(() => {
    let filtered = imageData;

    if (selectedYear !== "All") {
      filtered = filtered.filter(
        (image) => image.year === parseInt(selectedYear)
      );
    }
    if (selectedClass !== "All") {
      filtered = filtered.filter((image) => image.class === selectedClass);
    }

    // **Ensure sorted order before setting state**
    setFilteredImages(filtered.sort((a, b) => b.year - a.year));
  }, [selectedYear, selectedClass]);

  return (
    <div className="container mx-auto px-4 py-8 min-h-[90vh]">
      <h2 className="text-3xl font-bold text-center text-[#FFB22C] mb-6">
        Gallery
      </h2>

      {/* Dynamic Filters */}
      <div className="flex flex-wrap justify-center gap-4 mb-6">
        {/* Graduation Year Dropdown */}
        <select
          className="px-4 py-2 border rounded-md bg-[#1f1f1f] text-[#FFB22C]"
          value={selectedYear}
          onChange={(e) => setSelectedYear(e.target.value)}
        >
          <option value="All">All Years</option>
          {uniqueYears.map((year) => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </select>

        {/* Class Dropdown */}
        <select
          className="px-4 py-2 border rounded-md bg-[#1f1f1f] text-[#FFB22C]"
          value={selectedClass}
          onChange={(e) => setSelectedClass(e.target.value)}
        >
          <option value="All">All Classes</option>
          {uniqueClasses.map((cls) => (
            <option key={cls} value={cls}>
              {cls}
            </option>
          ))}
        </select>
      </div>

      {/* Image Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filteredImages.length > 0 ? (
          filteredImages.map((image) => (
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

      {/* Popup for Enlarged Image */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center p-4 z-50"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="relative bg-white p-4 rounded-lg shadow-lg max-w-3xl mx-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              className="absolute top-4 right-4 bg-[#FFB22C] text-white p-2 rounded-full shadow-md hover:bg-red-500 transition"
              onClick={() => setSelectedImage(null)}
            >
              <FaTimes size={20} />
            </button>

            {/* Display Image */}
            <img
              src={selectedImage.url}
              alt="Enlarged"
              className="max-w-full max-h-[80vh] rounded-lg"
            />

            {/* Image Details */}
            <div className="mt-2 text-center text-[#854836] font-semibold">
              Year: {selectedImage.year} | Class: {selectedImage.class}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;
