import heroImage from "@/assets/hero-beach.jpg";
import SearchBox from "@/pages/home/SearchBox";
import { useState } from "react";

const Hero = () => {
  const [tripType, setTripType] = useState("one-way");

  return (
    <section className="relative min-h-[700px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Beautiful travel destination showcasing tropical paradise"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/60" />
      </div>

      {/* Content */}
      <div className="container relative z-10 py-20">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 drop-shadow-lg">
            Find your next adventure
          </h1>
          <p className="text-xl md:text-2xl text-white/90 drop-shadow-md">
            Book flights, hotels, tours and more...
          </p>
        </div>

        {/* Search Box */}
        <SearchBox />
      </div>
    </section>
  );
};

export default Hero;
