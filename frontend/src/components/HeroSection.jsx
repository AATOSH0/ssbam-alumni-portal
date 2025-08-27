import React from "react";
import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <section className="relative bg-black text-white">
      <div className="absolute inset-0 bg-black opacity-60"></div>
      <img
        src="/college-campus.jpg"
        alt="College Campus"
        className="w-full h-[400px] object-cover"
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
        <h1 className="text-4xl md:text-5xl font-bold text-[#FFB22C]">
          Welcome to Our Alumni Network
        </h1>
        <p className="mt-4 text-lg text-gray-300 max-w-2xl">
          Connect, reminisce, and celebrate the journey of our college alumni.
        </p>
        <Link
          to="/alumni"
          className="mt-6 px-6 py-3 bg-[#FFB22C] text-black font-semibold rounded-lg shadow-md hover:bg-[#854836] transition"
        >
          Explore Alumni
        </Link>
      </div>
    </section>
  );
};

export default HeroSection;
