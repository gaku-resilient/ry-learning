
import React from 'react';
import { NavLink } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

const Footer = () => {
  const navItems = [
    { name: 'Home', href: '/', dropdown: null },
    { name: 'Puja', href: '/puja', dropdown: null },
    {
      name: 'Our Story',
      href: '/our-story',
      dropdown: [
        { name: 'About Rays Veda', href: '/our-story#heritage' },
        { name: 'Mission and Vision', href: '/our-story#mission' },
        { name: 'Our Culture and Values', href: '/our-story#vision' },
      ],
    },
    {
      name: 'Services',
      href: '/services',
      dropdown: [
        { name: 'Kundali', href: '/services#kundali' },
        { name: 'Astrology', href: '/services#astrology' },
        { name: 'Numerology', href: '/services#numerology' },
        { name: 'Vastu', href: '/services#vastu' },
        { name: 'Yoga and Meditation', href: '/services#yoga-meditation' },
      ],
    },
    {
      name: 'Vidya Zone',
      href: '/vidya-zone',
      dropdown: [
        { name: 'Vedas', href: '/vidya-zone#vedas' },
        { name: 'Bhagwat Gita', href: '/vidya-zone#bhagwat-gita' },
      ],
    },
    {
      name: 'Seva Bhav',
      href: '/seva-bhav',
      dropdown: [
        { name: 'Gau Seva', href: '/seva-bhav#gau-seva' },
        { name: 'Brahman Dakshna', href: '/seva-bhav#brahman-dakshna' },
        { name: 'Deep Daan', href: '/seva-bhav#deep-daan' },
        { name: 'Aahar Daan', href: '/seva-bhav#aahar-daan' },
        { name: 'Aushdhi Daan', href: '/seva-bhav#aushdhi-daan' },
        { name: 'Prasad Vitram', href: '/seva-bhav#prasad-vitram' },
      ],
    },
    { name: 'Blog', href: '/blog', dropdown: null },
    { name: 'Contact Us', href: '/contact', dropdown: null },
  ];

  return (
    <footer className="bg-gradient-to-r from-black to-orange-950 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Branding Section */}
          <div className="space-y-4">
            <img
              src="https://raysveda.com/assets/images/rays_veda_logo.jpg"
              alt="Rays Veda Logo"
              className="h-22 w-40 object-contain"
            />
            <p className="text-orange-100 text-sm leading-relaxed">
              Discover your divine path through Vedic sciences and spiritual guidance.
            </p>
            <div className="flex space-x-4">
              {[
                { icon: Facebook, href: '#', label: 'Facebook' },
                { icon: Twitter, href: '#', label: 'Twitter' },
                { icon: Instagram, href: '#', label: 'Instagram' },
                { icon: Youtube, href: '#', label: 'YouTube' },
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="text-orange-100 hover:text-white transition-colors duration-200"
                  aria-label={social.label}
                >
                  <social.icon className="h-6 w-6" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation: Our Story & Services */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Explore</h3>
            <ul className="space-y-2">
              {navItems
                .filter((item) => item.name === 'Our Story' || item.name === 'Services')
                .map((item) => (
                  <li key={item.name}>
                    <NavLink
                      to={item.href}
                      className={({ isActive }) =>
                        `text-sm text-orange-100 hover:text-white transition-colors duration-200 ${
                          isActive ? 'font-semibold' : ''
                        }`
                      }
                    >
                      {item.name}
                    </NavLink>
                    {item.dropdown && (
                      <ul className="ml-4 mt-2 space-y-1">
                        {item.dropdown.map((dropItem) => (
                          <li key={dropItem.name}>
                            <NavLink
                              to={dropItem.href}
                              className={({ isActive }) =>
                                `text-sm text-orange-200 hover:text-white transition-colors duration-200 ${
                                  isActive ? 'font-semibold' : ''
                                }`
                              }
                            >
                              {dropItem.name}
                            </NavLink>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
            </ul>
          </div>

          {/* Navigation: Vidya Zone & Seva Bhav */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Learn & Serve</h3>
            <ul className="space-y-2">
              {navItems
                .filter((item) => item.name === 'Vidya Zone' || item.name === 'Seva Bhav')
                .map((item) => (
                  <li key={item.name}>
                    <NavLink
                      to={item.href}
                      className={({ isActive }) =>
                        `text-sm text-orange-100 hover:text-white transition-colors duration-200 ${
                          isActive ? 'font-semibold' : ''
                        }`
                      }
                    >
                      {item.name}
                    </NavLink>
                    {item.dropdown && (
                      <ul className="ml-4 mt-2 space-y-1">
                        {item.dropdown.map((dropItem) => (
                          <li key={dropItem.name}>
                            <NavLink
                              to={dropItem.href}
                              className={({ isActive }) =>
                                `text-sm text-orange-200 hover:text-white transition-colors duration-200 ${
                                  isActive ? 'font-semibold' : ''
                                }`
                              }
                            >
                              {dropItem.name}
                            </NavLink>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Connect With Us</h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-2">
                <Phone className="h-5 w-5 text-orange-100" />
                <a href="tel:+911234567890" className="text-sm text-orange-100 hover:text-white transition-colors duration-200">
                  +91 12345 67890
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="h-5 w-5 text-orange-100" />
                <a href="mailto:info@raysveda.com" className="text-sm text-orange-100 hover:text-white transition-colors duration-200">
                  info@raysveda.com
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <MapPin className="h-5 w-5 text-orange-100" />
                <NavLink
                  to="/contact"
                  className={({ isActive }) =>
                    `text-sm text-orange-100 hover:text-white transition-colors duration-200 ${
                      isActive ? 'font-semibold' : ''
                    }`
                  }
                >
                  Prayagraj, UP, India
                </NavLink>
              </li>
            </ul>
            <div className="pt-4 ">
              <h4 className="text-sm font-semibold text-orange-100 mb-2">Stay Updated</h4>
              <div className="flex border-white border rounded-lg overflow-hidden">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-2 rounded-l-lg text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-orange-300"
                  aria-label="Email for newsletter"
                />
                <button
                  className="px-4 py-2 bg-amber-800 text-white rounded-r-lg hover:bg-orange-50 transition-all duration-200"
                  aria-label="Subscribe to newsletter"
                >
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-orange-500/30 text-center">
          <p className="text-sm text-orange-100">
            &copy; 2025 Rays Veda. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;