import React, { useEffect } from 'react';
import { BookOpen, Target, Eye, Heart, Users, Lightbulb } from 'lucide-react';

const OurStoryPage = () => {
  useEffect(() => {
    // Handle hash navigation for dropdown links
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash) {
        const element = document.querySelector(hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    };

    handleHashChange(); // Check on component mount
    window.addEventListener('hashchange', handleHashChange);

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-600/20 to-red-600/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-8">
            <div className="text-6xl mb-4">🕉️</div>
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Our Story  <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-red-600">Journey</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Discover the divine path of Rays Veda, where ancient wisdom meets modern understanding, 
              guiding souls towards spiritual enlightenment and inner peace.
            </p>
          </div>
        </div>
      </section>

      {/* About Rays Veda Section */}
      <section id="heritage" className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="order-2 lg:order-1">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg flex items-center justify-center mr-4">
                  <BookOpen className="h-6 w-6 text-white" />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900">About Rays Veda</h2>
              </div>
              
              <div className="space-y-6 text-gray-600 leading-relaxed">
                <p className="text-lg">
                 RaysVeda is a spiritual organization dedicated to fostering a deep connection to Vedic traditions and practices. It serves as a spiritual center, giving rituals, pujas, and teachings based on timeless Vedic philosophy. We help people find inner peace, meaning, and growth via real practices. Through seva, community events, and mentorship, we create a nurturing space for spiritual growth and living in harmony with dharma.
                </p>
                <div className="grid grid-cols-2 gap-6 mt-8">
                  <div className="text-center p-4 bg-orange-50 rounded-lg">
                    <div className="text-2xl font-bold text-orange-600 mb-2">10+</div>
                    <div className="text-sm text-gray-600">Years of Service</div>
                  </div>
                  <div className="text-center p-4 bg-red-50 rounded-lg">
                    <div className="text-2xl font-bold text-red-600 mb-2">5000+</div>
                    <div className="text-sm text-gray-600">Lives Touched</div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="order-1 lg:order-2">
              <div className="relative">
                <div className="aspect-w-4 aspect-h-3 rounded-2xl overflow-hidden shadow-2xl">
                  <img
                    src="https://raysveda.com/assets/images/aboutus.jpg"
                    alt="Vedic ritual scene"
                    className="w-full h-96 object-cover rounded-2xl"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-yellow-400 rounded-full opacity-20"></div>
                <div className="absolute -top-6 -left-6 w-32 h-32 bg-orange-400 rounded-full opacity-20"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission and Vision Section */}
      <section id="mission" className="py-16 lg:py-24 bg-gradient-to-r from-orange-50 to-red-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Divine <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-red-600">Purpose</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Guided by eternal principles, we strive to illuminate every soul with the light of ancient wisdom
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-4">
            {/* Who We Are ? */}
            <div className="bg-white rounded-2xl shadow-xl p-8 lg:p-10 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="flex items-center mb-6">
                <div className="w-14 h-14 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl flex items-center justify-center mr-4">
                  <Target className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900">Who We Are ?</h3>
              </div>
              
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <img
                  src="https://raysveda.com/assets/images/aboutus.jpg"
                  alt="Spiritual community"
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <p className="text-lg font-medium text-gray-500">
                  RaysVeda is a spiritual organization devoted to reviving and nurturing the essence of Vedic traditions. We serve as a sanctuary for individuals seeking spiritual growth through rituals, ancient teachings, and inner transformation. Our community is rooted in authenticity, compassion, and a shared commitment to living a life aligned with sacred wisdom.
                </p>
              </div>
            </div>
            {/* What We Do ? */}
            <div className="bg-white rounded-2xl shadow-xl p-8 lg:p-10 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="flex items-center mb-6">
                <div className="w-14 h-14 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl flex items-center justify-center mr-4">
                  <Target className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900">What We Do ?</h3>
              </div>
              
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <img
                  src="https://images.unsplash.com/photo-1544027993-37a9bff3a1dc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Vedic puja ceremony"
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <p className="text-lg font-medium text-gray-500">
                  We offer Vedic rituals, personalized pujas, and spiritual teachings that connect individuals to the divine and deepen their inner journey. RaysVeda also organizes community events and service initiatives, encouraging members to practice compassion and give back to society. Through spiritual education and sacred practices, we aim to bring peace, clarity, and purpose to everyday life.
                </p>
              </div>
            </div>

            {/* Why Choose Us */}
            <div id="vision" className="bg-white rounded-2xl shadow-xl p-8 lg:p-10 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="flex items-center mb-6">
                <div className="w-14 h-14 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center mr-4">
                  <Eye className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900">Why Choose Us</h3>
              </div>
              
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <img
                  src="https://images.unsplash.com/photo-1518611012118-6966147a3973?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Spiritual guidance"
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <p className="text-lg font-medium text-gray-500">
                  RaysVeda combines traditional knowledge with heartfelt guidance to support your spiritual path. Our experienced practitioners honor the integrity of Vedic practices while making them accessible to modern seekers. With a strong focus on community, service, and personal growth, we provide a welcoming space for all who seek meaning, connection, and spiritual awakening.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Culture and Values Section */}
      <section id="vision" className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl flex items-center justify-center mr-4">
                <Heart className="h-8 w-8 text-white" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Our Culture & <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-red-600">Values</span>
              </h2>
            </div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The foundation of our spiritual journey rests upon timeless values and a culture of divine consciousness
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Value Cards */}
            {[
              {
                icon: Heart,
                title: "Spiritual Growth",
                description: "I commitment to personal and communal spiritual development through rituals, teachings and practices.",
                gradient: "from-pink-500 to-red-500",
                image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              },
              {
                icon: Users,
                title: "Unity & Diversity",
                description: "Celebrating diverse backgrounds while promoting a shared understanding of spiritual principles that unite members.",
                gradient: "from-green-500 to-teal-500",
                image: "https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              },
              {
                icon: Lightbulb,
                title: "Wisdom and Knowledge",
                description: "Upholding the study and dissemination of ancient Vedic teats and teachings, encouraging lifelong learning.",
                gradient: "from-yellow-500 to-orange-500",
                image: "https://images.unsplash.com/photo-1521737711867-e6b2586a8a70?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              },
              {
                icon: Eye,
                title: "Peace & Harmony",
                description: "Peace and Harmony reflects our commitment to nurturing inner calm and shared well-being. Through inner engineering, we foster mindfulness and balance.",
                gradient: "from-indigo-500 to-purple-500",
                image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              },
              {
                icon: Target,
                title: "Customer-Centric Thinking",
                description: "It involves prioritizing the needs of both internal and external customers. By listening carefully, showing empathy, and delivering thoughtful, personalized solutions, we build trust, inspire loyalty, and drive mutual success.",
                gradient: "from-blue-500 to-indigo-500",
                image: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              },
              {
                icon: BookOpen,
                title: "Integrity",
                description: "Integrity First means being honest, transparent, and ethical in every action. We stay true to our values, even when it’s tough, take ownership of our choices, and build trust through accountability.",
                gradient: "from-purple-500 to-pink-500",
                image: "https://images.unsplash.com/photo-1518611012118-6966147a3973?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              }
            ].map((value, index) => (
              <div key={index} className="bg-gradient-to-br from-gray-50 to-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
                {/* <div className={`w-12 h-12 bg-gradient-to-r ${value.gradient} rounded-xl flex items-center justify-center mb-4`}>
                  <value.icon className="h-6 w-6 text-white" />
                </div> */}
                <img
                  src={value.image}
                  alt={value.title}
                  className="w-full h-40 object-cover rounded-lg mb-4"
                />
                <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>

          {/* Cultural Practices */}
          <div className="mt-16 bg-gradient-to-r from-orange-50 to-red-50 rounded-2xl p-8 lg:p-12">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 text-center mb-8">Our Cultural Practices</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="text-xl font-semibold text-gray-800 mb-4">Daily Spiritual Disciplines</h4>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-orange-500 rounded-full mr-3"></div>
                    Morning prayers and meditation
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-red-500 rounded-full mr-3"></div>
                    Vedic chanting and mantra recitation
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-orange-500 rounded-full mr-3"></div>
                    Sacred fire ceremonies (Havan)
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-red-500 rounded-full mr-3"></div>
                    Evening contemplation and gratitude
                  </li>
                </ul>
              </div>
              
              <div className="space-y-4">
                <h4 className="text-xl font-semibold text-gray-800 mb-4">Community Engagement</h4>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-purple-500 rounded-full mr-3"></div>
                    Weekly spiritual discourses
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-pink-500 rounded-full mr-3"></div>
                    Festival celebrations with devotion
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-purple-500 rounded-full mr-3"></div>
                    Community service initiatives
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-pink-500 rounded-full mr-3"></div>
                    Mentorship and spiritual guidance
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-orange-600 to-red-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Join Our Sacred Journey
          </h2>
          <p className="text-xl text-orange-100 mb-8 max-w-3xl mx-auto">
            Become part of a community dedicated to spiritual growth, ancient wisdom, and divine service.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="inline-flex items-center px-8 py-3 bg-white text-orange-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors duration-200 shadow-lg"
            >
              Connect With Us
            </a>
            <a
              href="/book-pooja"
              className="inline-flex items-center px-8 py-3 bg-transparent border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-orange-600 transition-all duration-200"
            >
              Book a Consultation
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default OurStoryPage;