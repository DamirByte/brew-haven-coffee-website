import React from 'react';
import { MapPin, Phone, Clock } from 'lucide-react';

const Locations = () => {
  const locations = [
    {
      id: 1,
      name: 'Downtown Flagship',
      address: '123 Coffee Street, Downtown District, New York, NY 10001',
      phone: '(555) 123-BREW',
      hours: {
        'Mon-Fri': '6:00 AM - 8:00 PM',
        'Saturday': '7:00 AM - 9:00 PM',
        'Sunday': '8:00 AM - 7:00 PM'
      },
      image: 'https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=600',
      features: ['Drive-thru', 'WiFi', 'Outdoor Seating', 'Meeting Rooms']
    },
    {
      id: 2,
      name: 'University District',
      address: '456 Campus Ave, University District, New York, NY 10002',
      phone: '(555) 456-BREW',
      hours: {
        'Mon-Fri': '6:30 AM - 10:00 PM',
        'Saturday': '7:00 AM - 10:00 PM',
        'Sunday': '8:00 AM - 9:00 PM'
      },
      image: 'https://images.pexels.com/photos/1833306/pexels-photo-1833306.jpeg?auto=compress&cs=tinysrgb&w=600',
      features: ['Study Areas', 'WiFi', 'Group Tables', 'Student Discounts']
    },
    {
      id: 3,
      name: 'Westside Neighborhood',
      address: '789 Oak Street, Westside, New York, NY 10003',
      phone: '(555) 789-BREW',
      hours: {
        'Mon-Fri': '7:00 AM - 7:00 PM',
        'Saturday': '7:00 AM - 8:00 PM',
        'Sunday': '8:00 AM - 6:00 PM'
      },
      image: 'https://images.pexels.com/photos/1307698/pexels-photo-1307698.jpeg?auto=compress&cs=tinysrgb&w=600',
      features: ['Cozy Atmosphere', 'Book Exchange', 'Local Art', 'Pet Friendly']
    }
  ];

  return (
    <div className="pt-32 pb-20 min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our <span className="text-amber-700">Locations</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Visit any of our three carefully designed locations, each offering a unique atmosphere 
            while maintaining our commitment to exceptional coffee.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {locations.map((location) => (
            <div
              key={location.id}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group"
            >
              <div className="relative overflow-hidden">
                <img
                  src={location.image}
                  alt={location.name}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute bottom-4 left-4">
                  <h2 className="text-xl font-bold text-white">{location.name}</h2>
                </div>
              </div>

              <div className="p-6">
                <div className="space-y-4">
                  {/* Address */}
                  <div className="flex items-start space-x-3">
                    <MapPin className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600">{location.address}</span>
                  </div>

                  {/* Phone */}
                  <div className="flex items-center space-x-3">
                    <Phone className="w-5 h-5 text-amber-600 flex-shrink-0" />
                    <span className="text-gray-600">{location.phone}</span>
                  </div>

                  {/* Hours */}
                  <div className="flex items-start space-x-3">
                    <Clock className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
                    <div className="text-gray-600">
                      {Object.entries(location.hours).map(([days, hours]) => (
                        <div key={days} className="flex justify-between">
                          <span className="font-medium">{days}:</span>
                          <span className="ml-2">{hours}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Features */}
                <div className="mt-6">
                  <h3 className="font-semibold text-gray-900 mb-3">Features</h3>
                  <div className="flex flex-wrap gap-2">
                    {location.features.map((feature, index) => (
                      <span
                        key={index}
                        className="bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-sm font-medium"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-6 flex flex-col sm:flex-row gap-3">
                  <button className="flex-1 bg-amber-600 hover:bg-amber-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors">
                    Get Directions
                  </button>
                  <button className="flex-1 border-2 border-amber-600 text-amber-700 hover:bg-amber-600 hover:text-white font-semibold py-2 px-4 rounded-lg transition-all">
                    Call Store
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Coming Soon Section */}
        <div className="mt-16 bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl p-12 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            More Locations <span className="text-amber-700">Coming Soon</span>
          </h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            We're excited to announce that we're expanding! New Brew Haven locations 
            will be opening in Brooklyn and Manhattan in 2024. Stay tuned for updates.
          </p>
          <button className="bg-amber-600 hover:bg-amber-700 text-white font-semibold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105">
            Subscribe for Updates
          </button>
        </div>
      </div>
    </div>
  );
};

export default Locations;