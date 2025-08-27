import React, { useState, useEffect } from "react";
import GalleryFilters from "../components/GalleryFilters";
import GalleryGrid from "../components/GalleryGrid";
import ImagePopup from "../components/ImagePopup";

// Sample Image Data (Replace with API Data)
const imageData = [
  { id: 1, url: "https://source.unsplash.com/random/400x300", year: 2063, class: "BCA" },
  { id: 2, url: "https://source.unsplash.com/random/401x301", year: 2000, class: "BBA" },
  { id: 3, url: "https://source.unsplash.com/random/402x302", year: 2024, class: "BCA" },
  { id: 4, url: "https://source.unsplash.com/random/403x303", year: 2021, class: "BBA" },
];

const Gallery = () => {
  const [selectedYear, setSelectedYear] = useState("All");
  const [selectedClass, setSelectedClass] = useState("All");
  const [selectedImage, setSelectedImage] = useState(null);
  const [filteredImages, setFilteredImages] = useState([]);

  // Extract unique years and classes dynamically
  const uniqueYears = [...new Set(imageData.map((img) => img.year))].sort((a, b) => b - a);
  const uniqueClasses = [...new Set(imageData.map((img) => img.class))];

  // Filter images based on selected filters
  useEffect(() => {
    let filtered = imageData;

    if (selectedYear !== "All") {
      filtered = filtered.filter((image) => image.year === parseInt(selectedYear));
    }
    if (selectedClass !== "All") {
      filtered = filtered.filter((image) => image.class === selectedClass);
    }

    setFilteredImages(filtered.sort((a, b) => b.year - a.year));
  }, [selectedYear, selectedClass]);

  return (
    <div className="container mx-auto px-4 py-8 min-h-[90vh]">
      <h2 className="text-3xl font-bold text-center text-[#FFB22C] mb-6">Gallery</h2>

      {/* Filters */}
      <GalleryFilters
        selectedYear={selectedYear}
        setSelectedYear={setSelectedYear}
        selectedClass={selectedClass}
        setSelectedClass={setSelectedClass}
        uniqueYears={uniqueYears}
        uniqueClasses={uniqueClasses}
      />

      {/* Image Grid */}
      <GalleryGrid images={filteredImages} setSelectedImage={setSelectedImage} />

      {/* Image Popup */}
      <ImagePopup selectedImage={selectedImage} setSelectedImage={setSelectedImage} />
    </div>
  );
};

export default Gallery;
