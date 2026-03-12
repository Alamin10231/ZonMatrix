import React from "react";
import Card from "../common/Card";
import amazon from "../../assets/logos/amazon.svg";
const HarshReality: React.FC = () => {
  const realityData = [
    {
      title: "Lost in Competition?",
      description: "10M+ sellers & 350M+ product how do you stand out?",
    },
    {
      title: "Burning Cash on Ads?",
      description: "PPC feels like a money pit with no returns.",
    },
    {
      title: "Low Rankings?",
      description: "Amazon's complex algorithms keep changing.",
    },
    {
      title: "Inventory Headaches?",
      description: "Stockouts, overstocking, at the wrong time?",
    },
    {
      title: "Risk of Account Suspension?",
      description: "Amazon's strict policies make selling stressful.",
    },
    {
      title: "Wasting Time & Getting Stuck?",
      description: "Managing it all alone is overwhelming.",
    },
  ];

  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="">
              <img src={amazon} alt="Amazon Logo" className="w-full h-full" />
            </div>
            <span className="text-amz-orange font-bold text-sm tracking-widest uppercase">
              {" "}
              <span className="text-amz-black ">Our</span> Service
            </span>
          </div>

          <h2 className="text-4xl md:text-6xl text-nowrap font-black text-black mb-6">
            The Harsh Reality of <br />
            Selling on <span className="text-amz-orange">Amazon</span>
          </h2>

          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            Selling on Amazon is tough. Do these struggles sound familiar?
            Without the right strategy, you're losing money, time, and
            opportunities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {realityData.map((data, index) => (
            <Card
              key={index}
              title={data.title}
              description={data.description}
            />
          ))}
        </div>

        <div className="flex justify-center mt-12">
          <button className="btn  text-lg">Talk to an Expert</button>
        </div>
      </div>
    </section>
  );
};

export default HarshReality;
