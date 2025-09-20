import React from 'react';
import { Award, Heart, Leaf, Users } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: Heart,
      title: 'Passion',
      description: 'Every cup is crafted with love and dedication to the art of coffee making.'
    },
    {
      icon: Leaf,
      title: 'Sustainability',
      description: 'We source ethically and support sustainable farming practices worldwide.'
    },
    {
      icon: Users,
      title: 'Community',
      description: 'Building connections and creating a welcoming space for everyone.'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'Committed to the highest standards in coffee quality and customer service.'
    }
  ];

  return (
    <div className="pt-32 pb-20 min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-amber-50 to-orange-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              About <span className="text-amber-700">Brew Haven</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Founded with a passion for exceptional coffee and community connection, 
              Brew Haven has been serving premium coffee experiences since 2014.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  It all started in a small storefront in downtown, where our founder, Sarah Mitchell, 
                  had a simple vision: to create a space where exceptional coffee meets genuine community.
                </p>
                <p>
                  After traveling the world and learning from master roasters in Ethiopia, Colombia, 
                  and Guatemala, Sarah returned home with a deep appreciation for the craft of coffee 
                  and the stories behind every bean.
                </p>
                <p>
                  Today, Brew Haven has grown into a beloved local institution, but we've never lost 
                  sight of our core mission: serving the finest coffee while fostering meaningful 
                  connections in our community.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/2788792/pexels-photo-2788792.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Coffee roasting"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our <span className="text-amber-700">Values</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              These core principles guide everything we do, from sourcing beans to serving customers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 text-center group"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-100 text-amber-700 rounded-full mb-6 group-hover:scale-110 transition-transform">
                  <value.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Meet Our <span className="text-amber-700">Team</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The passionate people behind every perfect cup of coffee at Brew Haven.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center group">
              <div className="relative mb-6">
                <img
                  src="https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=300"
                  alt="Sarah Mitchell"
                  className="w-48 h-48 rounded-full mx-auto object-cover shadow-lg group-hover:scale-105 transition-transform"
                />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Sarah Mitchell</h3>
              <p className="text-amber-700 font-semibold mb-2">Founder & Head Roaster</p>
              <p className="text-gray-600">
                World-traveled coffee expert with 15+ years of roasting experience.
              </p>
            </div>

            <div className="text-center group">
              <div className="relative mb-6">
                <img
                  src="https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=300"
                  alt="Marcus Rodriguez"
                  className="w-48 h-48 rounded-full mx-auto object-cover shadow-lg group-hover:scale-105 transition-transform"
                />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Marcus Rodriguez</h3>
              <p className="text-amber-700 font-semibold mb-2">Head Barista</p>
              <p className="text-gray-600">
                Award-winning barista and latte art champion with a passion for perfection.
              </p>
            </div>

            <div className="text-center group">
              <div className="relative mb-6">
                <img
                  src="https://images.pexels.com/photos/697509/pexels-photo-697509.jpeg?auto=compress&cs=tinysrgb&w=300"
                  alt="Emma Thompson"
                  className="w-48 h-48 rounded-full mx-auto object-cover shadow-lg group-hover:scale-105 transition-transform"
                />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Emma Thompson</h3>
              <p className="text-amber-700 font-semibold mb-2">Operations Manager</p>
              <p className="text-gray-600">
                Ensuring exceptional customer experiences across all our locations.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;