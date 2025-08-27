import React from "react";

const successStories = [
  {
    quote: "This college shaped my career, and I cherish the bonds I built.",
    name: "Rahul Sharma, TCS",
  },
  {
    quote: "The best years of my life were spent here, and I am grateful!",
    name: "Pankaj Mehta, DM",
  },
];

const SuccessStories = () => {
  return (
    <section className="bg-[#FFB22C] py-16 px-6">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-black">
          Alumni Success Stories
        </h2>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          {successStories.map((story, index) => (
            <div key={index} className="bg-white shadow-lg p-6 rounded-lg">
              <p className="text-gray-700 italic">"{story.quote}"</p>
              <h3 className="mt-4 font-semibold text-[#854836]">
                - {story.name}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SuccessStories;
