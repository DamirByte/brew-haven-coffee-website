import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate = useNavigate();

  const handleMenuClick = () => {
    navigate("/menu");
    window.scrollTo(0, 0);
  };

  const handleLocationsClick = () => {
    navigate("/locations");
    window.scrollTo(0, 0);
  };

  return (
    <div className="relative h-[95vh] flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage:
            "url(https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=1920)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-black/40 to-black/60"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"></div>
      </div>

      <div className="relative z-10 text-center max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight">
            <span
              className="block opacity-0 animate-fadeInUp"
              style={{ animationDelay: "0.2s", animationFillMode: "forwards" }}
            >
              Where Every Sip
            </span>
            <span
              className="block text-amber-400 opacity-0 animate-fadeInUp"
              style={{ animationDelay: "0.4s", animationFillMode: "forwards" }}
            >
              Tells a Story
            </span>
          </h1>
        </div>

        <p
          className="text-xl md:text-2xl lg:text-3xl text-gray-100 mb-12 max-w-3xl mx-auto leading-relaxed opacity-0 animate-fadeInUp"
          style={{ animationDelay: "0.6s", animationFillMode: "forwards" }}
        >
          Experience the finest artisanal coffee in our carefully crafted haven.
          <br className="hidden sm:block" />
          <span className="text-amber-200">
            Premium beans, expert brewing, unforgettable moments.
          </span>
        </p>

        <div
          className="flex flex-col sm:flex-row gap-6 justify-center items-center opacity-0 animate-fadeInUp"
          style={{ animationDelay: "0.8s", animationFillMode: "forwards" }}
        >
          <button
            onClick={handleMenuClick}
            className="group bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white font-bold py-5 px-10 rounded-full transition-all duration-300 transform hover:scale-105 hover:shadow-2xl flex items-center space-x-3 text-lg"
          >
            <span>Explore Our Menu</span>
            <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={handleLocationsClick}
            className="group border-2 border-white/80 text-white hover:bg-white hover:text-gray-900 font-bold py-5 px-10 rounded-full transition-all duration-300 transform hover:scale-105 backdrop-blur-sm bg-white/10 hover:bg-white text-lg"
          >
            <span>Find Locations</span>
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-bounce"></div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
