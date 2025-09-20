import Hero from "../components/Hero";
import FeaturedProducts from "../components/FeaturedProducts";
import { Award, Users, Clock, Coffee } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  const handleAboutClick = () => {
    navigate("/about");
    window.scrollTo(0, 0);
  };

  const stats = [
    { icon: Award, value: "15+", label: "Awards Won" },
    { icon: Users, value: "50K+", label: "Happy Customers" },
    { icon: Clock, value: "10+", label: "Years Experience" },
    { icon: Coffee, value: "1M+", label: "Cups Served" },
  ];

  return (
    <div className="pt-16">
      <Hero />

      {/* Stats Section */}
      <section className="py-20 bg-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-600 text-white rounded-full mb-4 group-hover:scale-110 transition-transform">
                  <stat.icon className="w-8 h-8" />
                </div>
                <h3 className="text-3xl font-bold text-gray-900 mb-2">
                  {stat.value}
                </h3>
                <p className="text-gray-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FeaturedProducts />

      {/* About Section */}
      <section className="py-20 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Our Story <span className="text-amber-700">Began</span> with
                Passion
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Founded in 2014, Brew Haven started as a small neighborhood
                coffee shop with a big dream: to create a space where community
                and exceptional coffee intersect. Every bean is carefully
                sourced, every cup expertly crafted.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Today, we're proud to serve premium coffee experiences across
                multiple locations, always staying true to our commitment to
                quality, sustainability, and community.
              </p>
              <button
                onClick={handleAboutClick}
                className="bg-amber-600 hover:bg-amber-700 text-white font-semibold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105"
              >
                Learn More About Us
              </button>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/1833306/pexels-photo-1833306.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Coffee brewing"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg">
                <h4 className="font-bold text-gray-900 mb-1">
                  Premium Quality
                </h4>
                <p className="text-sm text-gray-600">
                  Sourced from the finest farms worldwide
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
