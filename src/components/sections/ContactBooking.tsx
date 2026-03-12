import React from "react";
import amazon from "../../assets/logos/amazon.svg";
import gmail from "../../assets/icons/gmail.svg";
const ContactBooking: React.FC = () => {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-8xl px-20 mx-auto">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="">
              <img src={amazon} alt="" />
            </div>
            <span className="text-amz-orange font-bold text-sm tracking-widest uppercase">
              Contact Us
            </span>
          </div>

          <h2 className="text-4xl md:text-6xl font-black text-amz-black mb-4">
            Let’s Scale Your <span className="text-amz-orange">Business!</span>
          </h2>
          <p className="text-gray-500 font-semibold text-lg">
            FINTRIXX – Your Amazon Growth Partner
          </p>
        </div>

        <div className="max-w-8xl px-20 mx-auto bg-white border border-gray-100 rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row">
          <div className="w-full md:w-2/5 p-10 border-b md:border-b-0 md:border-r border-gray-100">
            <p className="text-gray-400 font-bold mb-2">Naim</p>
            <h3 className="text-2xl md:text-3xl font-black text-amz-dark leading-tight mb-8">
              Book Your Strategy Session: Accelerate Your Growth!
            </h3>

            <div className="space-y-4">
              <div className="flex items-center gap-3 text-gray-600 font-semibold">
                <span className="text-xl">🕒</span>
                <span>30 min</span>
              </div>
              <div className="flex items-start gap-3 text-gray-600 font-semibold">
                <span className="text-xl">📹</span>
                <span>
                  Web conferencing details provided upon confirmation.
                </span>
              </div>
            </div>

            <div className="mt-20">
              <button className="text-blue-500 font-bold hover:underline">
                Cookie settings
              </button>
            </div>
          </div>

          <div className="w-full md:w-3/5 p-10 bg-[#FAFAFA] relative">
            <div className="absolute top-0 right-0 bg-gray-600 text-white text-[10px] px-8 py-1 rotate-45 translate-x-6 translate-y-4 font-bold uppercase tracking-widest">
              Powered by Calendly
            </div>

            <h4 className="text-xl font-bold text-amz-dark mb-8 text-center md:text-left">
              Select a Date & Time
            </h4>

            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <button className="p-2 hover:bg-gray-100 rounded-full">
                  ‹
                </button>
                <span className="font-bold text-gray-700">March 2025</span>
                <button className="p-2 bg-blue-50 text-blue-600 rounded-full hover:bg-blue-100">
                  ›
                </button>
              </div>

              <div className="grid grid-cols-7 gap-2 text-center text-[10px] font-bold text-gray-400 mb-4 uppercase">
                <span>Mon</span>
                <span>Tue</span>
                <span>Wed</span>
                <span>Thu</span>
                <span>Fri</span>
                <span>Sat</span>
                <span>Sun</span>
              </div>

              <div className="grid grid-cols-7 gap-y-4 text-center">
                {[...Array(31)].map((_, i) => {
                  const day = i + 1;
                  const isSelectable = day >= 6 && day <= 31;
                  return (
                    <button
                      key={i}
                      disabled={!isSelectable}
                      className={`py-3 rounded-full font-bold text-sm transition-all ${
                        isSelectable
                          ? "text-blue-600 bg-blue-50 hover:bg-blue-600 hover:text-white"
                          : "text-gray-300 cursor-not-allowed"
                      } ${day === 6 ? "bg-blue-600 text-white" : ""}`}>
                      {day}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-8">
              <p className="text-sm font-bold text-gray-700 flex items-center gap-2">
                🌐 Time zone:{" "}
                <span className="text-blue-600 cursor-pointer">
                  Asia/Dhaka (3:00pm) ▾
                </span>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col md:flex-row items-center justify-center gap-6 text-sm">
          <div className="flex items-center gap-2 text-gray-600 font-bold underline cursor-pointer">
            <span>
              <img src={gmail} alt="" />
            </span>{" "}
            leadsbridgesdemo@example.com
          </div>
          <div className="text-gray-500 font-medium">
            <span className="text-amz-orange font-bold">Note:</span> Have a
            question? Need a strategy? We're here to help.
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactBooking;
