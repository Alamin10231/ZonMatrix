import React from "react";
import image from "../../assets/images/image.png";
import image1 from "../../assets/images/image (1).png";
import image2 from "../../assets/images/image (2).png";
import amazon from "../../assets/logos/amazon.svg";
const Hero: React.FC = () => {
  return (
    <section className="relative flex min-h-[70vh] w-full flex-col items-center justify-center overflow-hidden bg-linear-to-t from-[#FFA5001A] to-[#FFFFFF] px-4 py-12 sm:px-6 sm:py-16 lg:min-h-[80vh] lg:px-10">
      <div className="absolute left-6 top-1/2 hidden w-52 -translate-y-1/2 -rotate-12 rounded-2xl bg-white p-4 shadow-xl xl:block">
        <p className="text-xs font-bold text-gray-500 mb-4">Total Incomes</p>
        <div className="flex items-end gap-2 h-24">
          <div className="bg-gray-100 w-full h-[70%] rounded-full"></div>
          <div className="bg-gray-100 w-full h-[80%] rounded-full"></div>
          <div className="bg-gray-100 w-full h-[60%] rounded-full"></div>
          <div className="bg-amz-orange w-full h-[90%] rounded-full"></div>
          <div className="bg-gray-100 w-full h-[40%] rounded-full"></div>
          <div className="bg-gray-100 w-full h-[90%] rounded-full"></div>
        </div>
        <div className="flex justify-between mt-2 text-[8px] text-gray-400">
          <span>Jan</span>
          <span>Feb</span>
          <span>Mar</span>
          <span>Apr</span>
          <span>May</span>
          <span>Jun</span>
        </div>
      </div>

      <div className="z-10 mx-auto flex max-w-4xl flex-col items-center text-center">
        <div className="mb-5 flex items-center justify-center gap-2 sm:mb-6">
          <div className="w-6 sm:w-7">
            <img
              src={amazon}
              alt="Amazon Logo"
              className="h-full w-full object-contain"
            />
          </div>
          <p className="text-xs font-semibold text-amz-dark sm:text-sm">
            Your Full-Service{" "}
            <span className="text-amz-orange">Amazon Partner</span>
          </p>
        </div>

        <h1 className="mb-6 max-w-[12ch] text-4xl font-extrabold leading-[1.05] text-[#151515] sm:max-w-none sm:text-5xl md:text-6xl lg:text-7xl">
          Turn Your Amazon Struggles <br />
          into Success—Save Time, <br />
          <span className="text-amz-orange">Maximize Profits!</span>
        </h1>

        <button className="btn w-full max-w-xs text-sm sm:w-auto sm:text-base">
          Book a Free Consultation
        </button>
      </div>

      <div className="absolute right-6 top-1/2 hidden -translate-y-1/2 rotate-6 items-center gap-3 rounded-xl bg-white px-5 py-3 shadow-lg xl:flex">
        <div className="flex -space-x-2">
          <div className="w-8 h-8 rounded-full bg-gray-300 border-2 border-white">
            <img src={image} alt="" />
          </div>
          <div className="w-8 h-8 rounded-full bg-gray-400 border-2 border-white">
            <img src={image1} alt="" />
          </div>
          <div className="w-8 h-8 rounded-full bg-gray-500 border-2 border-white">
            <img src={image2} alt="" />
          </div>
        </div>
        <div>
          <p className="text-sm font-bold text-amz-dark">45k+ Users</p>
          <p className="text-[14px] text-gray-500 font-bold">⭐ 4.7 Rating</p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
