import React from "react";
import amazon from "../../assets/logos/amazon.svg";
const statsData = [
  {
    value: "600 million",
    label: "Amazon Offers Over Products",
  },
  {
    value: "$638.0 billion",
    label: "Amazon Global Net Sales Revenue",
  },
  {
    value: "11.95 million",
    label: "Amazon Handles Orders Daily.",
  },
  {
    value: "$1.6 billion",
    label: "Amazon Average Daily Sales Revenue",
  },
];

const Statistics: React.FC = () => {
  return (
    <section className="py-10 px-4 bg-white">
      <div className="max-w-8xl mx-auto md:px-20">
        <div className="text-center mb-10 ">
          <span className="text-amz-black font-bold border-b-2 border-dotted border-blue-400 pb-1 text-lg">
            Amazon Market Statistics Worldwide 2024
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {statsData.map((item, index) => (
            <div
              key={index}
              className="p-8 border border-blue-100 rounded-lg text-center bg-white hover:shadow-md transition-shadow duration-300">
              <h3 className="text-3xl lg:text-4xl font-black text-amz-black mb-2 tracking-tight">
                {item.value}
              </h3>
              <p className="text-gray-500 text-sm font-medium">{item.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 mb-10 text-center max-w-4xl mx-auto">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="">
              <img src={amazon} alt="Amazon Logo" className="w-full h-full" />
            </div>
            <p className="text-amz-orange font-bold text-sm tracking-wide">
              Our Story
            </p>
          </div>

          <h2 className="text-3xl md:text-5xl font-black text-amz-black leading-tight mb-6">
            Struggling With Amazon Sales? Let’s Scale Your <br />
            Business—<span className="text-amz-orange">Faster, Smarter,</span> &
            Stress-Free!
          </h2>

          <p className="text-gray-600 leading-relaxed mb-10 text-lg">
            Amazon is complex, but success doesn’t have to be. At{" "}
            <span className="text-amz-orange font-bold">FINTRIXX</span>, we help
            sellers increase sales, optimize ads, rank higher, and expand into
            new markets — without wasting time or money. 🎯 Let's turn your
            struggles into scalable success!
          </p>

          <button className="btn">Book a Free Strategy Call</button>
        </div>
      </div>
    </section>
  );
};

export default Statistics;
