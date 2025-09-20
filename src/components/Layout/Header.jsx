// import React, { useState } from 'react';
// import { ChevronDown, Menu, X, Phone } from 'lucide-react';

// const Header = () => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [activeDropdown, setActiveDropdown] = useState(null);

//   const navItems = [
//     { name: 'Home', href: '/', current: true },
//     { name: 'Puja', href: '/puja' },
//     {
//       name: 'Our Story',
//       href: '/our-story',
//       dropdown: [
//         { name: 'About Rays Veda', href: '/our-story#heritage' },
//         { name: 'Mission and Vision', href: '/our-story#mission' },
//         { name: 'Our Culture and Values', href: '/our-story#vision' }
//       ]
//     },
//     {
//       name: 'Services',
//       href: '/services',
//       dropdown: [
//         { name: 'Kundali', href: '/services#kundali' },
//         { name: 'Astrology', href: '/services#astrology' },
//         { name: 'Numerology', href: '/services#numerology' },
//         { name: 'Vastu', href: '/services#vastu' },
//         { name: 'Yoga and Meditation', href: '/services#yoga-meditation' }
//       ]
//     },
//     {
//       name: 'Vidya Zone',
//       href: '/vidya-zone',
//       dropdown: [
//         { name: 'Vedas', href: '/vidya-zone#vedas' },
//         { name: 'Bhagwat Gita', href: '/vidya-zone#bhagwat-gita' }
//       ]
//     },
//     {
//       name: 'Seva Bhav',
//       href: '/seva-bhav',
//       dropdown: [
//         { name: 'Gau Seva', href: '/seva-bhav#gau-seva' },
//         { name: 'Brahman Dakshna', href: '/seva-bhav#brahman-dakshna' },
//         { name: 'Deep Daan', href: '/seva-bhav#deep-daan' },
//         { name: 'Aahar Daan', href: '/seva-bhav#aahar-daan' },
//         { name: 'Aushdhi Daan', href: '/seva-bhav#aushdhi-daan' },
//         { name: 'Prasad Vitram', href: '/seva-bhav#prasad-vitram' }
//       ]
//     },
//     { name: 'Blog', href: '/blog' },
//     { name: 'Contact Us', href: '/contact' }
//   ];

//   const handleDropdownToggle = (index) => {
//     setActiveDropdown(activeDropdown === index ? null : index);
//   };

//   const handleMenuToggle = () => {
//     setIsMenuOpen(!isMenuOpen);
//     setActiveDropdown(null);
//   };

//   return (
//     <header className="sticky top-0 z-50 bg-white shadow-lg border-b border-orange-100">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between items-center h-16 lg:h-20">
//           {/* Logo */}
//           <div className="flex-shrink-0 flex items-center">
//             <div className="h-10 w-10 lg:h-12 lg:w-12 bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center">
//               <span className="text-white font-bold text-lg lg:text-xl">॥</span>
//             </div>
//             <div className="ml-3">
//               <h1 className="text-lg lg:text-xl font-bold text-orange-800">Spiritual Hub</h1>
//               <p className="text-xs text-orange-600 hidden sm:block">Divine Learning & Services</p>
//             </div>
//           </div>

//           {/* Desktop Navigation */}
//           <nav className="hidden lg:flex space-x-1 xl:space-x-2">
//             {navItems.map((item, index) => (
//               <div key={item.name} className="relative group">
//                 <button
//                   className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center space-x-1 ${
//                     item.current
//                       ? 'bg-orange-100 text-orange-800'
//                       : 'text-gray-700 hover:text-orange-600 hover:bg-orange-50'
//                   }`}
//                   onClick={() => item.dropdown && handleDropdownToggle(index)}
//                 >
//                   <span>{item.name}</span>
//                   {item.dropdown && <ChevronDown className="h-4 w-4" />}
//                 </button>

//                 {/* Desktop Dropdown */}
//                 {item.dropdown && activeDropdown === index && (
//                   <div className="absolute top-full left-0 mt-1 w-56 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
//                     {item.dropdown.map((dropItem) => (
//                       <a
//                         key={dropItem.name}
//                         href={dropItem.href}
//                         className="block px-4 py-2 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-600 transition-colors duration-150"
//                         onClick={() => setActiveDropdown(null)}
//                       >
//                         {dropItem.name}
//                       </a>
//                     ))}
//                   </div>
//                 )}
//               </div>
//             ))}
//           </nav>

//           {/* Book Pooja Button & Mobile Menu Button */}
//           <div className="flex items-center space-x-4">
//             <a
//               href="/book-pooja"
//               className="hidden sm:inline-flex items-center px-4 py-2 bg-gradient-to-r from-orange-500 to-red-500 text-white text-sm font-medium rounded-lg hover:from-orange-600 hover:to-red-600 transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
//             >
//               <Phone className="h-4 w-4 mr-2" />
//               Book Pooja
//             </a>
            
//             <button
//               onClick={handleMenuToggle}
//               className="lg:hidden p-2 rounded-lg text-gray-600 hover:text-orange-600 hover:bg-orange-50 transition-colors duration-200"
//             >
//               {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
//             </button>
//           </div>
//         </div>

//         {/* Mobile Navigation */}
//         {isMenuOpen && (
//           <div className="lg:hidden py-4 border-t border-gray-200">
//             <div className="space-y-1">
//               {navItems.map((item, index) => (
//                 <div key={item.name}>
//                   <div className="flex items-center justify-between">
//                     <a
//                       href={item.href}
//                       className={`flex-1 block px-3 py-2 rounded-lg text-base font-medium transition-colors duration-200 ${
//                         item.current
//                           ? 'bg-orange-100 text-orange-800'
//                           : 'text-gray-700 hover:text-orange-600 hover:bg-orange-50'
//                       }`}
//                     >
//                       {item.name}
//                     </a>
//                     {item.dropdown && (
//                       <button
//                         onClick={() => handleDropdownToggle(index)}
//                         className="p-2 text-gray-500 hover:text-orange-600"
//                       >
//                         <ChevronDown
//                           className={`h-5 w-5 transition-transform duration-200 ${
//                             activeDropdown === index ? 'rotate-180' : ''
//                           }`}
//                         />
//                       </button>
//                     )}
//                   </div>

//                   {/* Mobile Dropdown */}
//                   {item.dropdown && activeDropdown === index && (
//                     <div className="mt-2 ml-4 space-y-1 border-l-2 border-orange-200 pl-4">
//                       {item.dropdown.map((dropItem) => (
//                         <a
//                           key={dropItem.name}
//                           href={dropItem.href}
//                           className="block px-3 py-2 text-sm text-gray-600 hover:text-orange-600 hover:bg-orange-50 rounded-lg transition-colors duration-150"
//                           onClick={() => setIsMenuOpen(false)}
//                         >
//                           {dropItem.name}
//                         </a>
//                       ))}
//                     </div>
//                   )}
//                 </div>
//               ))}
              
//               {/* Mobile Book Pooja Button */}
//               <div className="pt-4 mt-4 border-t border-gray-200">
//                 <a
//                   href="/book-pooja"
//                   className="flex items-center justify-center w-full px-4 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white text-sm font-medium rounded-lg hover:from-orange-600 hover:to-red-600 transition-all duration-200 shadow-md"
//                 >
//                   <Phone className="h-4 w-4 mr-2" />
//                   Book Pooja
//                 </a>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     </header>
//   );
// };

// export default Header;






// import React, { useState, useEffect } from 'react';
// import { ChevronDown, Menu, X, Phone } from 'lucide-react';

// const Header = () => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [activeDropdown, setActiveDropdown] = useState(null);
//   const [activeNav, setActiveNav] = useState('Home'); // Default to 'Home'

//   const navItems = [
//     { name: 'Home', href: '/', current: activeNav === 'Home' },
//     { name: 'Puja', href: '/puja', current: activeNav === 'Puja' },
//     {
//       name: 'Our Story',
//       href: '/our-story',
//       current: activeNav === 'Our Story',
//       dropdown: [
//         { name: 'About Rays Veda', href: '/our-story#heritage' },
//         { name: 'Mission and Vision', href: '/our-story#mission' },
//         { name: 'Our Culture and Values', href: '/our-story#vision' }
//       ]
//     },
//     {
//       name: 'Services',
//       href: '/services',
//       current: activeNav === 'Services',
//       dropdown: [
//         { name: 'Kundali', href: '/services#kundali' },
//         { name: 'Astrology', href: '/services#astrology' },
//         { name: 'Numerology', href: '/services#numerology' },
//         { name: 'Vastu', href: '/services#vastu' },
//         { name: 'Yoga and Meditation', href: '/services#yoga-meditation' }
//       ]
//     },
//     {
//       name: 'Vidya Zone',
//       href: '/vidya-zone',
//       current: activeNav === 'Vidya Zone',
//       dropdown: [
//         { name: 'Vedas', href: '/vidya-zone#vedas' },
//         { name: 'Bhagwat Gita', href: '/vidya-zone#bhagwat-gita' }
//       ]
//     },
//     {
//       name: 'Seva Bhav',
//       href: '/seva-bhav',
//       current: activeNav === 'Seva Bhav',
//       dropdown: [
//         { name: 'Gau Seva', href: '/seva-bhav#gau-seva' },
//         { name: 'Brahman Dakshna', href: '/seva-bhav#brahman-dakshna' },
//         { name: 'Deep Daan', href: '/seva-bhav#deep-daan' },
//         { name: 'Aahar Daan', href: '/seva-bhav#aahar-daan' },
//         { name: 'Aushdhi Daan', href: '/seva-bhav#aushdhi-daan' },
//         { name: 'Prasad Vitram', href: '/seva-bhav#prasad-vitram' }
//       ]
//     },
//     { name: 'Blog', href: '/blog', current: activeNav === 'Blog' },
//     { name: 'Contact Us', href: '/contact', current: activeNav === 'Contact Us' }
//   ];

//   // Update active navigation based on current URL
//   useEffect(() => {
//     const currentPath = window.location.pathname;
//     const matchingNav = navItems.find(
//       (item) =>
//         item.href === currentPath ||
//         (item.dropdown && item.dropdown.some((dropItem) => dropItem.href === window.location.pathname + window.location.hash))
//     );
//     if (matchingNav) {
//       setActiveNav(matchingNav.name);
//     }
//   }, []);

//   const handleDropdownToggle = (index) => {
//     setActiveDropdown(activeDropdown === index ? null : index);
//   };

//   const handleMenuToggle = () => {
//     setIsMenuOpen(!isMenuOpen);
//     setActiveDropdown(null);
//   };

//   const handleNavClick = (name) => {
//     setActiveNav(name);
//     setIsMenuOpen(false); // Close mobile menu on click
//     setActiveDropdown(null); // Close dropdown on click
//   };

//   return (
//     <header className="sticky top-0 z-50 bg-white shadow-lg border-b border-orange-100">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between items-center h-16 lg:h-20">
//           {/* Logo */}
//              <div className="flex-shrink-0 flex items-center">
//             <div className=" flex items-center justify-center overflow-hidden">
//               <img
//                 src="https://raysveda.com/assets/images/rays_veda_logo.jpg" // <-- Replace with your logo URL
//                 alt="Spiritual Hub Logo"
//                 className="h-20 w-50 lg:h-17  object-contain"
//               />
//             </div>
           
//           </div>

//           {/* Desktop Navigation */}
//           <nav className="hidden lg:flex space-x-1 xl:space-x-2">
//             {navItems.map((item, index) => (
//               <div key={item.name} className="relative group">
//                 <button
//                   className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center space-x-1 ${
//                     item.current
//                       ? 'bg-orange-100 text-orange-800'
//                       : 'text-gray-700 hover:text-orange-600 hover:bg-orange-50'
//                   }`}
//                   onClick={() => {
//                     handleNavClick(item.name);
//                     item.dropdown && handleDropdownToggle(index);
//                   }}
//                 >
//                   <span>{item.name}</span>
//                   {item.dropdown && <ChevronDown className="h-4 w-4" />}
//                 </button>

//                 {/* Desktop Dropdown */}
//                 {item.dropdown && activeDropdown === index && (
//                   <div className="absolute top-full left-0 mt-1 w-56 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
//                     {item.dropdown.map((dropItem) => (
//                       <a
//                         key={dropItem.name}
//                         href={dropItem.href}
//                         className={`block px-4 py-2 text-sm ${
//                           activeNav === item.name && window.location.pathname + window.location.hash === dropItem.href
//                             ? 'bg-orange-100 text-orange-800'
//                             : 'text-gray-700 hover:bg-orange-50 hover:text-orange-600'
//                         } transition-colors duration-150`}
//                         onClick={() => {
//                           handleNavClick(item.name);
//                           setActiveDropdown(null);
//                         }}
//                       >
//                         {dropItem.name}
//                       </a>
//                     ))}
//                   </div>
//                 )}
//               </div>
//             ))}
//           </nav>

//           {/* Book Pooja Button & Mobile Menu Button */}
//           <div className="flex items-center space-x-4">
//             <a
//               href="/book-pooja"
//               className="hidden sm:inline-flex items-center px-4 py-2 bg-gradient-to-r from-orange-500 to-red-500 text-white text-sm font-medium rounded-lg hover:from-orange-600 hover:to-red-600 transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
//               onClick={() => handleNavClick('Book Pooja')}
//             >
//               <Phone className="h-4 w-4 mr-2" />
//               Book Pooja
//             </a>
            
//             <button
//               onClick={handleMenuToggle}
//               className="lg:hidden p-2 rounded-lg text-gray-600 hover:text-orange-600 hover:bg-orange-50 transition-colors duration-200"
//             >
//               {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
//             </button>
//           </div>
//         </div>

//         {/* Mobile Navigation */}
//         {isMenuOpen && (
//           <div className="lg:hidden py-4 border-t border-gray-200">
//             <div className="space-y-1">
//               {navItems.map((item, index) => (
//                 <div key={item.name}>
//                   <div className="flex items-center justify-between">
//                     <a
//                       href={item.href}
//                       className={`flex-1 block px-3 py-2 rounded-lg text-base font-medium transition-colors duration-200 ${
//                         item.current
//                           ? 'bg-orange-100 text-orange-800'
//                           : 'text-gray-700 hover:text-orange-600 hover:bg-orange-50'
//                       }`}
//                       onClick={() => handleNavClick(item.name)}
//                     >
//                       {item.name}
//                     </a>
//                     {item.dropdown && (
//                       <button
//                         onClick={() => handleDropdownToggle(index)}
//                         className="p-2 text-gray-500 hover:text-orange-600"
//                       >
//                         <ChevronDown
//                           className={`h-5 w-5 transition-transform duration-200 ${
//                             activeDropdown === index ? 'rotate-180' : ''
//                           }`}
//                         />
//                       </button>
//                     )}
//                   </div>

//                   {/* Mobile Dropdown */}
//                   {item.dropdown && activeDropdown === index && (
//                     <div className="mt-2 ml-4 space-y-1 border-l-2 border-orange-200 pl-4">
//                       {item.dropdown.map((dropItem) => (
//                         <a
//                           key={dropItem.name}
//                           href={dropItem.href}
//                           className={`block px-3 py-2 text-sm ${
//                             activeNav === item.name && window.location.pathname + window.location.hash === dropItem.href
//                               ? 'bg-orange-100 text-orange-800'
//                               : 'text-gray-600 hover:text-orange-600 hover:bg-orange-50'
//                           } rounded-lg transition-colors duration-150`}
//                           onClick={() => {
//                             handleNavClick(item.name);
//                             setIsMenuOpen(false);
//                           }}
//                         >
//                           {dropItem.name}
//                         </a>
//                       ))}
//                     </div>
//                   )}
//                 </div>
//               ))}
              
//               {/* Mobile Book Pooja Button */}
//               <div className="pt-4 mt-4 border-t border-gray-200">
//                 <a
//                   href="/book-pooja"
//                   className="flex items-center justify-center w-full px-4 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white text-sm font-medium rounded-lg hover:from-orange-600 hover:to-red-600 transition-all duration-200 shadow-md"
//                   onClick={() => {
//                     handleNavClick('Book Pooja');
//                     setIsMenuOpen(false);
//                   }}
//                 >
//                   <Phone className="h-4 w-4 mr-2" />
//                   Book Pooja
//                 </a>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     </header>
//   );
// };

// export default Header;





























import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X, Phone } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const location = useLocation();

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

  // Handle smooth scrolling for hash-based routes
  useEffect(() => {
    if (location.hash) {
      const element = document.querySelector(location.hash);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [location]);

  // Handle click to toggle dropdown (used for mobile)
  const handleDropdownToggle = (index) => {
    setActiveDropdown(activeDropdown === index ? null : index);
  };

  // Handle hover to show dropdown (used for desktop)
  const handleMouseEnter = (index) => {
    setActiveDropdown(index);
  };

  // Handle mouse leave to hide dropdown (used for desktop)
  const handleMouseLeave = () => {
    setActiveDropdown(null);
  };

  // Handle mobile menu toggle
  const handleMenuToggle = () => {
    setIsMenuOpen(!isMenuOpen);
    setActiveDropdown(null);
  };

  // Handle navigation click (closes menu and dropdowns)
  const handleNavClick = () => {
    setIsMenuOpen(false);
    setActiveDropdown(null);
  };


  return (
    <header className="sticky top-0 z-50 bg-white shadow-lg border-b border-orange-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 lg:h-20">
          {/* Logo */}
          <NavLink to="/"  className="flex-shrink-0 flex items-center">
          <div className="flex-shrink-0 flex items-center">
            <img
              src="https://raysveda.com/assets/images/rays_veda_logo.jpg"
              alt="Spiritual Hub Logo"
              className="h-22 w-40 lg:h-22 object-contain"
            />
          </div>
          </NavLink>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex space-x-2">
            {navItems.map((item, index) => (
              <div
                key={item.name}
                className="relative group"
                onMouseEnter={() => item.dropdown && handleMouseEnter(index)}
                onMouseLeave={() => item.dropdown && handleMouseLeave()}
              >
                <NavLink
                  to={item.href}
                  className={({ isActive }) =>
                    `px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center space-x-1 ${
                      isActive || (item.dropdown && item.dropdown.some((dropItem) => dropItem.href === `${location.pathname}${location.hash}`))
                        ? 'bg-orange-100 text-orange-800'
                        : 'text-gray-700 hover:text-orange-600 hover:bg-orange-50'
                    }`
                  }
                  onClick={handleNavClick}
                >
                  <span>{item.name}</span>
                  {item.dropdown && <ChevronDown className="h-4 w-4" />}
                </NavLink>

                {/* Desktop Dropdown */}
                {item.dropdown && activeDropdown === index && (
                  <div className="absolute top-full left-0 w-56 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
                    {item.dropdown.map((dropItem) => (
                      <NavLink
                        key={dropItem.name}
                        to={dropItem.href}
                        className={({ isActive }) =>
                          `block px-4 py-2 text-sm ${
                            isActive || `${location.pathname}${location.hash}` === dropItem.href
                              ? 'bg-orange-100 text-orange-800'
                              : 'text-gray-700 hover:bg-orange-50 hover:text-orange-600'
                          } transition-colors duration-150`
                        }
                        onClick={handleNavClick}
                      >
                        {dropItem.name}
                      </NavLink>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Book Pooja Button & Mobile Menu Button */}
          <div className="flex items-center space-x-4">
            <NavLink
              to="https://raysveda.com/Puja.php"
              className={({ isActive }) =>
                `hidden sm:inline-flex items-center px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 ${
                  isActive
                    ? 'bg-orange-100 text-orange-800'
                    : 'bg-gradient-to-r from-orange-500 to-red-500 text-white hover:from-orange-600 hover:to-red-600'
                }`
              }
              onClick={handleNavClick}
            >
              <Phone className="h-4 w-4 mr-2" />
              Book Pooja
            </NavLink>

            <button
              onClick={handleMenuToggle}
              className="lg:hidden p-2 rounded-lg text-gray-600 hover:text-orange-600 hover:bg-orange-50 transition-all duration-200"
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden py-4 border-t border-gray-200">
            <div className="space-y-1">
              {navItems.map((item, index) => (
                <div key={item.name}>
                  <div className="flex items-center justify-between">
                    <NavLink
                      to={item.href}
                      className={({ isActive }) =>
                        `flex-1 block px-3 py-2 rounded-lg text-base font-medium transition-colors duration-200 ${
                          isActive || (item.dropdown && item.dropdown.some((dropItem) => dropItem.href === `${location.pathname}${location.hash}`))
                            ? 'bg-orange-100 text-orange-800'
                            : 'text-gray-700 hover:text-orange-600 hover:bg-orange-50'
                        }`
                      }
                      onClick={handleNavClick}
                    >
                      {item.name}
                    </NavLink>
                    {item.dropdown && (
                      <button
                        onClick={() => handleDropdownToggle(index)}
                        className="p-2 text-gray-500 hover:text-orange-600"
                        aria-label={`Toggle ${item.name} dropdown`}
                      >
                        <ChevronDown
                          className={`h-5 w-5 transition-transform duration-200 ${activeDropdown === index ? 'rotate-180' : ''}`}
                        />
                      </button>
                    )}
                  </div>

                  {/* Mobile Dropdown */}
                  {item.dropdown && activeDropdown === index && (
                    <div className="mt-2 ml-4 space-y-1 border-l-2 border-orange-200 pl-4">
                      {item.dropdown.map((dropItem) => (
                        <NavLink
                          key={dropItem.name}
                          to={dropItem.href}
                          className={({ isActive }) =>
                            `block px-3 py-2 text-sm ${
                              isActive || `${location.pathname}${location.hash}` === dropItem.href
                                ? 'bg-orange-100 text-orange-800'
                                : 'text-gray-600 hover:text-orange-600 hover:bg-orange-50'
                            } rounded-lg transition-colors duration-150`
                          }
                          onClick={handleNavClick}
                        >
                          {dropItem.name}
                        </NavLink>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="pt-4 mt-4 border-t border-gray-200">
                <NavLink
                  to="/book-pooja"
                  className={({ isActive }) =>
                    `flex items-center justify-center w-full px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200 shadow-md ${
                      isActive
                        ? 'bg-orange-100 text-orange-800'
                        : 'bg-gradient-to-r from-orange-500 to-red-500 text-white hover:from-orange-600 hover:to-red-600'
                    }`
                  }
                  onClick={handleNavClick}
                >
                  <Phone className="h-4 w-4 mr-2" />
                  Book Pooja
                </NavLink>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;