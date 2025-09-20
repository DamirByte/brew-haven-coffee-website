import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState("coffee");

  const navigate = useNavigate();

  const handleMenuClick = () => {
    navigate("/contact");
    window.scrollTo(0, 0);
  };

  const categories = [
    { id: "coffee", name: "Coffee" },
    { id: "espresso", name: "Espresso Drinks" },
    { id: "cold", name: "Cold Beverages" },
    { id: "food", name: "Food" },
  ];

  const menuItems = {
    coffee: [
      {
        name: "House Blend",
        description: "Our signature medium roast blend",
        price: "$3.50",
        popular: true,
      },
      {
        name: "Colombian Single Origin",
        description: "Premium beans from Colombian highlands",
        price: "$4.25",
      },
      {
        name: "Ethiopian Pour Over",
        description: "Floral notes with bright acidity",
        price: "$4.75",
      },
      {
        name: "French Roast",
        description: "Bold and dark with smoky undertones",
        price: "$3.75",
      },
    ],
    espresso: [
      {
        name: "Classic Espresso",
        description: "Double shot of our house blend",
        price: "$2.50",
        popular: true,
      },
      {
        name: "Americano",
        description: "Espresso with hot water",
        price: "$3.25",
      },
      {
        name: "Cappuccino",
        description: "Espresso with steamed milk and foam",
        price: "$4.50",
      },
      {
        name: "Latte",
        description: "Espresso with steamed milk",
        price: "$4.75",
      },
      {
        name: "Macchiato",
        description: "Espresso marked with foamed milk",
        price: "$4.25",
      },
    ],
    cold: [
      {
        name: "Cold Brew",
        description: "Smooth, rich cold-steeped coffee",
        price: "$3.75",
        popular: true,
      },
      {
        name: "Iced Latte",
        description: "Espresso with cold milk over ice",
        price: "$4.50",
      },
      {
        name: "Frappuccino",
        description: "Blended coffee drink with whipped cream",
        price: "$5.25",
      },
      {
        name: "Iced Tea",
        description: "Refreshing selection of premium teas",
        price: "$2.75",
      },
    ],
    food: [
      {
        name: "Croissant",
        description: "Buttery, flaky French pastry",
        price: "$3.25",
        popular: true,
      },
      {
        name: "Avocado Toast",
        description: "Multigrain bread with fresh avocado",
        price: "$8.50",
      },
      {
        name: "Breakfast Sandwich",
        description: "Egg, cheese, and bacon on brioche",
        price: "$7.75",
      },
      {
        name: "Blueberry Muffin",
        description: "Fresh-baked with Maine blueberries",
        price: "$3.75",
      },
    ],
  };

  return (
    <div className="pt-32 pb-20 min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our <span className="text-amber-700">Menu</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover our carefully curated selection of premium coffee,
            artisanal beverages, and fresh food options.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 mx-2 mb-4 rounded-full font-semibold transition-all duration-300 ${
                activeCategory === category.id
                  ? "bg-amber-600 text-white shadow-lg"
                  : "bg-white text-gray-700 hover:bg-amber-50 hover:text-amber-700"
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Menu Items */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {menuItems[activeCategory as keyof typeof menuItems].map(
            (item, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 p-6 group"
              >
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center space-x-3">
                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-amber-700 transition-colors">
                      {item.name}
                    </h3>
                    {item.popular && (
                      <span className="bg-amber-100 text-amber-700 px-2 py-1 rounded-full text-xs font-semibold">
                        Popular
                      </span>
                    )}
                  </div>
                  <span className="text-xl font-bold text-amber-700">
                    {item.price}
                  </span>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            )
          )}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16 bg-white rounded-2xl shadow-lg p-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Can't Find What You're Looking For?
          </h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Our baristas are happy to create custom drinks tailored to your
            preferences. Just ask us about seasonal specials and off-menu
            options!
          </p>
          <button
            onClick={handleMenuClick}
            className="bg-amber-600 hover:bg-amber-700 text-white font-semibold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105"
          >
            Contact Us
          </button>
        </div>
      </div>
    </div>
  );
};

export default Menu;
