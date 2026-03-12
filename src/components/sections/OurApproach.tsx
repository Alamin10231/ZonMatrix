import React from "react";
import growthImg from "../../assets/images/economy.png";
import laptop from "../../assets/images/laptop.png";

const OurApproach: React.FC = () => {
  return (
    <section className="bg-[#0F1111] text-white py-24 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="relative flex gap-4">
          <div className="w-1/2 h-[400px] rounded-2xl overflow-hidden border border-white/10">
            <img
              src={growthImg}
              alt="Growth"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-1/2 h-[400px] mt-12 rounded-2xl overflow-hidden border border-white/10">
            <img
              src={laptop}
              alt="laptop"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="space-y-8">
          <h2 className="text-4xl md:text-6xl font-black">
            Our <span className="text-amz-orange">Approach</span>
          </h2>

          <div className="space-y-6">
            <div className="border-b border-white/10 pb-6">
              <h3 className="flex items-center gap-3 text-xl font-bold mb-2">
                <span className="text-2xl">🎯</span> Mission
              </h3>
            </div>

            <div className="relative pl-6 border-l-2 border-amz-orange">
              <h3 className="flex items-center gap-3 text-xl font-bold mb-4">
                <span className="text-2xl">🌍</span> Vision
              </h3>
              <p className="text-gray-400 leading-relaxed">
                Founded in 1983, SecureWealth was created to address the
                challenges of traditional banking—long queues, complicated
                processes, and limited access. We started with a vision to make
                banking simple, accessible, and convenient for everyone. Today,
                we proudly serve 7+ million users, helping them manage their
                finances with ease.
              </p>
            </div>
          </div>

          <button className="bg-amz-orange text-white px-8 py-3 rounded-full font-bold border-2 border-white shadow-solid border-t-0 border-l-0 active:shadow-none cursor-pointer transition-all">
            Book a Free Strategy Call
          </button>
        </div>
      </div>
    </section>
  );
};

export default OurApproach;
