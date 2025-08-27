import React from "react";
import HeroSection from "../components/HeroSection";
import StatsSection from "../components/StatsSection";
import MemoriesImg from "../components/MemoriesImg";
import SuccessStories from "../components/SuccessStories";

const Home = () => {
  return (
    <div className="bg-[#F7F7F7] text-gray-900">
      <HeroSection />
      <StatsSection />
      <MemoriesImg />
      <SuccessStories />
    </div>
  );
};

export default Home;