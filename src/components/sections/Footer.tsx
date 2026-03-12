import React from "react";
import logo from "../../assets/logos/logo.svg";
import gmail from "../../assets/icons/gmailwhite.png";

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0F1111] text-white pt-16 pb-8 px-6 border-t border-white/5">
      <div className="max-w-8xl px-20 mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div className="space-y-6">
            <div className="w-10 h-10">
              <img
                src={logo}
                alt="Fintrixx Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              FINTRIXX – Your Amazon Growth Partner Since 2016, we boost Amazon
              success with expert SEO, PPC, and growth strategies.
            </p>
          </div>

          <div className="flex flex-col space-y-4">
            <h4 className="text-lg font-bold tracking-wider mb-2">Home</h4>
            <nav className="flex flex-col space-y-2 text-gray-400 text-sm">
              <a
                href="#home"
                className="hover:text-amz-orange transition-colors">
                Home
              </a>
              <a
                href="#about"
                className="hover:text-amz-orange transition-colors">
                About
              </a>
              <a
                href="#services"
                className="hover:text-amz-orange transition-colors">
                Services
              </a>
              <a
                href="#why-choose-us"
                className="hover:text-amz-orange transition-colors">
                Why Choose Us
              </a>
              <a
                href="#contact"
                className="hover:text-amz-orange transition-colors">
                Contact
              </a>
            </nav>
          </div>

          <div className="space-y-4">
            <h4 className="text-lg font-bold tracking-wider mb-2">Contact</h4>
            <div className="flex items-center gap-3 text-gray-400 text-sm group cursor-pointer">
              <span className="text-xl group-hover:scale-110 transition-transform ">
                <img className=" " src={gmail} alt="" />
              </span>
              <span className="hover:text-amz-orange transition-colors">
                leadsbridgesdemo@example.com
              </span>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex  md:row items-center justify-between gap-4 text-md text-gray-50 font-medium">
          <p>© {currentYear} Copyright Amazon</p>

          <div className="flex items-center gap-8">
            <a
              href="/privacy-policy"
              className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a
              href="/terms-conditions"
              className="hover:text-white transition-colors">
              Terms & Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
