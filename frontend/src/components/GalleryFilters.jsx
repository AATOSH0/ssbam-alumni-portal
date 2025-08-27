import React from "react";

const GalleryFilters = ({
  selectedYear,
  setSelectedYear,
  selectedClass,
  setSelectedClass,
  uniqueYears,
  uniqueClasses,
}) => {
  return (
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
  );
};

export default GalleryFilters;
