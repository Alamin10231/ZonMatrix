import React from "react";
import Card from "../common/Card";
import amazon from "../../assets/logos/amazon.svg";
const HowWeHelp: React.FC = () => {
  const helpData = [
    {
      title: "We Make You Stand Out",
      description: "Targeted marketing to reach the right buyers.",
    },
    {
      title: "We Fix Your Rankings",
      description: "SEO, keywords & ads for visibility.",
    },
    {
      title: "We Optimize Your Ads",
      description: "No wasted budget—only high ROI advertising.",
    },
    {
      title: "We Manage Your Inventory",
      description: "So you never run out of stock or overstock.",
    },
    {
      title: "We Keep Your Account Safe",
      description: "Avoid suspensions, policy violations & account risks.",
    },
    {
      title: "We Scale Your Business",
      description: "Expansion, market entry & growth.",
    },
  ];

  return (
    <section className="bg-[#0F1111] py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="">
              <img src={amazon} alt="" />
            </div>
            <span className="text-amz-orange font-bold text-sm tracking-widest uppercase">
              Growth Business
            </span>
          </div>

          <h2 className="text-4xl md:text-6xl font-black text-white mb-6">
            How We Help You <br />
            Win on <span className="text-amz-orange">Amazon</span>
          </h2>

          <p className="text-gray-400 max-w-xl mx-auto text-lg italic">
            At FINTRIXX, we don't guess—we use data-driven strategies to scale
            your business.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {helpData.map((item, index) => (
            <Card
              key={index}
              title={item.title}
              description={item.description}
              isDark={true}
            />
          ))}
        </div>

        <div className="flex justify-center mt-16">
          <button className="btn px-12 py-4 text-lg border-white">
            Talk to an Expert
          </button>
        </div>
      </div>
    </section>
  );
};

export default HowWeHelp;
