import React from "react";
import amazon from "../../assets/logos/amazon.svg";
import reactlogo from "../../assets/logos/reactlogo.svg";
import groupsidebar from "../../assets/logos/Group 2085664388.svg";

const reasons = [
  { id: 1, text: "Proven Expertise" },
  { id: 2, text: "Maximized Visibility" },
  { id: 3, text: "Strategic Growth" },
  { id: 4, text: "Exclusive Partnerships" },
];

const WhyChoose: React.FC = () => {
  return (
    <section className="overflow-hidden bg-[#0F1111] px-4 py-16 text-white sm:px-6 lg:px-8 lg:py-20">
      <div className="mx-auto grid max-w-8xl grid-cols-1 items-center gap-12 md:px-10 lg:grid-cols-2 lg:gap-16 lg:px-20">
        <div className="space-y-6 text-center lg:text-left">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6">
              <img
                src={amazon}
                alt="Amazon Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <span className="text-amz-orange font-bold text-xs tracking-[0.2em] uppercase sm:text-sm">
              <span className="text-white">Why</span> Choose Us
            </span>
          </div>

          <h2 className="text-4xl font-black leading-tight sm:text-5xl md:text-6xl lg:text-5xl xl:text-6xl">
            Why Choose <span className="text-amz-orange">FINTRIXX?</span>
          </h2>

          <p className="max-w-xl text-base leading-relaxed text-gray-400 sm:mx-auto sm:text-lg lg:mx-0">
            Amazon is tough—we make it easy. At FINTRIXX, we help sellers rank
            higher, scale faster, & sell smarter. We analyze trends, optimize
            ads, manage inventory, & protect your account so you can focus on
            your business. 🚀 No more guesswork. No more wasted money. Just real
            results.
          </p>

          <button className="w-full max-w-xs rounded-full border-2 border-white border-l-0 border-t-0 bg-amz-orange px-8 py-3 font-bold text-white shadow-solid transition-all active:shadow-none sm:w-auto">
            Book a Free Consultation
          </button>
        </div>

        <div className="relative flex min-h-105 items-center justify-center sm:min-h-130 lg:min-h-160">
          <div className="relative flex h-64 w-64 items-center justify-center rounded-full shadow-2xl sm:h-72 sm:w-72 lg:h-80 lg:w-80">
            <div className="z-10 h-28 w-28 sm:h-40 sm:w-40 lg:h-96 lg:w-96">
              <img
                src={reactlogo}
                alt="React Logo"
                className="w-full h-full object-contain animate-pulse"
              />
            </div>

            <div className="absolute -right-10 top-1/2 hidden h-120 w-80 -translate-y-1/2 overflow-hidden rounded-full sm:block lg:-right-24 lg:h-180 lg:w-130">
              <img
                src={groupsidebar}
                alt="Side Decoration"
                className="h-full object-contain opacity-50"
              />
            </div>

            <div className="absolute inset-0 bg-amz-orange/5 blur-[100px] rounded-full -z-10"></div>
          </div>

          <div className="absolute bottom-0 left-1/2 z-20 flex w-full max-w-sm -translate-x-1/2 flex-col gap-3 px-2 sm:max-w-md lg:left-auto lg:right-0 lg:top-1/2 lg:w-auto lg:max-w-none lg:-translate-y-1/2 lg:translate-x-0 lg:px-0">
            {reasons.map((reason) => (
              <div
                key={reason.id}
                className={`flex items-center gap-4 rounded-xl border border-white/10 bg-[#1A1C1C]/90 px-4 py-3 shadow-2xl backdrop-blur-sm transition-all group cursor-default hover:border-amz-orange/50 sm:px-6 sm:py-4 ${reason.id === 2 || reason.id === 3 ? "lg:ml-5" : ""}`}>
                <div className="bg-amz-dark p-2 rounded-lg group-hover:bg-amz-orange transition-colors">
                  <span className="text-lg">🚀</span>
                </div>
                <span className="text-sm font-bold sm:text-base">
                  {reason.text}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;
