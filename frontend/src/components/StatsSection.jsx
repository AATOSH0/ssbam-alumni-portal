import React from "react";

const statsData = [
  { title: "Registered Alumni", count: 10000 },
  { title: "Successful Students", count: 100 },
  { title: "Represented State", count: 50 },
];

const StatsSection = () => {
  return (
    <section className="py-16 px-6 text-center">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {statsData.map((stat, index) => (
          <div key={index} className="bg-white shadow-lg p-6 rounded-lg">
            <h2 className="text-3xl font-bold text-[#854836]">
              {stat.count.toLocaleString()}+
            </h2>
            <p className="text-gray-600">{stat.title}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default StatsSection;
