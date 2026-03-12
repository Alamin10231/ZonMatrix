import React from "react";
import Card from "../common/Card";
import amazon from "../../assets/logos/amazon.svg";
import rocket from "../../assets/icons/rocket.png";
import chart from "../../assets/icons/chart.png";
import box from "../../assets/icons/box.png";
import globe from "../../assets/icons/globe.png";
import righticon from "../../assets/icons/Frame.svg";

const Services: React.FC = () => {
  const servicesData = [
    {
      title: "Amazon Growth & Advertising",
      icon: rocket,
      items: [
        <span className="flex items-center gap-2">
          <img src={righticon} alt="" />
          Bid & Budget Optimization – Higher ROI, lower ACOS.
        </span>,
        <span className="flex items-center gap-2">
          <img src={righticon} alt="" />
          Monthly PPC Strategy – Tailored for long-term growth.
        </span>,
      ],
    },
    {
      title: "SEO & Product Ranking",
      icon: <img src={chart} alt="" />,
      items: [
        <span className="flex items-center gap-2">
          <img src={righticon} alt="" />
          Organic & Sponsored Ranking – More visibility, more sales
        </span>,
        <span className="flex items-center gap-2">
          <img src={righticon} alt="" />
          Keyword & Competitor Analysis – Stay ahead of the competition.
        </span>,
      ],
    },
    {
      title: "Inventory & Account Management",
      icon: <img src={box} alt="" />,
      items: [
        <span className="flex items-center gap-2">
          <img src={righticon} alt="" />
          Inventory Forecasting & Restocking – No stockouts, no overstocking.
        </span>,
        <span className="flex items-center gap-2">
          <img src={righticon} alt="" />
          Amazon Account Health & Compliance – Avoid suspensions & violations.
        </span>,
      ],
    },
    {
      title: "Scaling & Expansion",
      icon: <img src={globe} alt="" />,
      items: [
        <span className="flex items-center gap-2">
          <img src={righticon} alt="" />
          Launching New Products – Market research-backed success.
        </span>,
        <span className="flex items-center gap-2">
          <img src={righticon} alt="" />
          International Expansion – Sell beyond borders with ease.
        </span>,
      ],
    },
  ];

  return (
    <section className="py-20 px-6 bg-white" id="services">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="">
              <img src={amazon} alt="" />
            </div>
            <span className="text-amz-orange font-bold text-sm uppercase tracking-widest">
              Our Services
            </span>
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-amz-dark mb-4">
            Scale Smarter, <span className="text-amz-orange">Sell Faster</span>
          </h2>
          <p className="text-gray-500 font-medium italic">
            We handle everything Amazon so you can focus on growing.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {servicesData.map((service, index) => (
            <Card
              key={index}
              title={service.title}
              items={service.items}
              icon={service.icon}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
