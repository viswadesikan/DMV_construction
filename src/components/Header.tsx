import { Phone, MapPin } from "lucide-react";
import dmvLogo from "@/assets/dmv-logo-new.jpeg";

const HeroSection = () => {
  return (
    <section
      className="relative overflow-hidden py-20 md:py-28 bg-gradient-to-br from-emerald-50 via-white to-green-100"
    >
      {/* Soft Glow Background Effects */}
      <div className="absolute top-0 left-0 h-72 w-72 rounded-full bg-emerald-300/30 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-green-400/20 blur-3xl" />

      <div className="container relative mx-auto flex flex-col items-center gap-10 px-6 text-center">

        {/* Premium Logo Card */}
        <div className="relative">
          <div className="absolute -inset-6 rounded-3xl bg-emerald-400/20 blur-2xl" />
          <div className="relative rounded-3xl bg-white p-6 shadow-[0_25px_60px_rgba(0,0,0,0.15)]">
            <img
              src={dmvLogo}
              alt="DMV Construction Logo"
              className="h-28 w-auto md:h-36"
            />
          </div>
        </div>

        {/* Company Name */}
        <div>
          <h1 className="text-5xl font-extrabold tracking-wide text-gray-900 md:text-7xl">
            DMV CONSTRUCTION
          </h1>

          <div className="mx-auto mt-5 h-1 w-24 rounded-full bg-gradient-to-r from-emerald-400 to-green-600" />

          <p className="mt-6 max-w-2xl text-lg font-medium text-gray-600 md:text-xl">
            Trusted Real Estate Builders & Construction Company in Dharmapuri
          </p>
        </div>

        {/* Location Badge */}
        <div className="flex items-center gap-3 rounded-full bg-white px-6 py-3 shadow-md border border-emerald-100">
          <MapPin className="h-4 w-4 text-emerald-600" />
          <span className="text-sm font-semibold text-gray-700">
            Dharmapuri, Tamil Nadu
          </span>
        </div>

        {/* Premium CTA Button */}
        <a
          href="tel:+918122101282"
          className="group flex items-center gap-3 rounded-full bg-gradient-to-r from-emerald-500 to-green-600 px-10 py-4 text-lg font-bold text-white shadow-[0_15px_35px_rgba(16,185,129,0.4)] transition-all duration-300 hover:scale-105 hover:shadow-[0_20px_45px_rgba(16,185,129,0.6)]"
        >
          <Phone className="h-5 w-5 transition-transform duration-300 group-hover:rotate-12" />
          Call Now
        </a>
      </div>
    </section>
  );
};

export default HeroSection;
