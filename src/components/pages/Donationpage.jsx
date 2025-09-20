import { useEffect, useState, useCallback, useMemo, useRef } from 'react';
import { motion, useAnimation, useInView } from 'framer-motion';
import UPIQRCode from '../../assets/ssjupi.jpg';
import Reuseablecta from '../Herosection/Reusablecta.jsx'


// Mock Link component for demonstration
const Link = ({ to, children, className, ...props }) => (
  <a href={to} className={className} {...props}>
    {children}
  </a>
);

// Constants
const THEME_COLORS = {
  saffron: {
    50: '#fef7f0',
    100: '#fdeee0',
    200: '#fbd5b5',
    300: '#f9bc85',
    400: '#f79f4a',
    500: '#f58220',
    600: '#e56b12',
    700: '#c54d0f',
    800: '#9e3c0c',
    900: '#7f2f0a',
  },
  maroon: {
    50: '#fdf2f4',
    100: '#fce7ea',
    200: '#f8d2d8',
    300: '#f2b1bb',
    400: '#ea8592',
    500: '#dd546a',
    600: '#c73650',
    700: '#a62940',
    800: '#8b2635',
    900: '#722530',
  },
  gold: {
    50: '#fefcf0',
    100: '#fef6d3',
    200: '#feeaa7',
    300: '#fdd870',
    400: '#fcc842',
    500: '#f9b826',
    600: '#dd9416',
    700: '#b87014',
    800: '#945817',
    900: '#7a4918',
  },
};

const ANIMATION_VARIANTS = {
  fadeInUp: {
    initial: { opacity: 0, y: 50 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: 'easeOut' }
  },
  fadeInScale: {
    initial: { opacity: 0, scale: 0.8 },
    animate: { opacity: 1, scale: 1 },
    transition: { duration: 0.6, ease: 'easeOut' }
  },
  staggerChildren: {
    animate: {
      transition: {
        staggerChildren: 0.2
      }
    }
  }
};

// Custom hook for intersection observer
const useAnimationOnScroll = () => {
  const controls = useAnimation();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, threshold: 0.1 });

  useEffect(() => {
    if (inView) {
      controls.start('animate');
    }
  }, [controls, inView]);

  return { ref, controls };
};

// Custom hook for cursor effect
const useCursorEffect = () => {
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  const handleMouseMove = useCallback((e) => {
    setCursorPosition({ x: e.clientX, y: e.clientY });
  }, []);

  const handleMouseEnter = useCallback(() => setIsHovering(true), []);
  const handleMouseLeave = useCallback(() => setIsHovering(false), []);

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [handleMouseMove]);

  return { cursorPosition, isHovering, handleMouseEnter, handleMouseLeave };
};

// Reusable Section Component
const Section = ({ id, className, children, ...props }) => (
  <section
    id={id}
    className={`py-20 px-4 ${className}`}
    role="region"
    {...props}
  >
    <div className="container mx-auto max-w-6xl">
      {children}
    </div>
  </section>
);

// Reusable Card Component
const Card = ({ children, className = '', hover = true, ...props }) => (
  <motion.div
    className={`bg-white dark:bg-red-900 rounded-xl shadow-lg p-6 ${className}`}
    whileHover={hover ? { scale: 1.05, boxShadow: '0 20px 40px rgba(0,0,0,0.15)' } : {}}
    transition={{ duration: 0.3, ease: 'easeInOut' }}
    {...props}
  >
    {children}
  </motion.div>
);

// Button Component
const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  onClick,
  ...props 
}) => {
  const baseClasses = 'inline-flex items-center justify-center font-semibold rounded-full transition-all duration-300 transform hover:scale-105';
  
  const variants = {
    primary: 'bg-yellow-500 text-red-900 hover:bg-yellow-600',
    secondary: 'bg-transparent border-2 border-yellow-500 text-yellow-500 hover:bg-yellow-500 hover:text-red-900',
    accent: 'bg-red-900 text-yellow-500 hover:bg-red-800'
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-8 py-3 text-base',
    lg: 'px-10 py-4 text-lg'
  };

  return (
    <motion.button
      className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      {...props}
    >
      {children}
    </motion.button>
  );
};

// Loading Spinner Component
const LoadingSpinner = () => (
  <div className="flex items-center justify-center min-h-screen">
    <motion.div
      className="w-16 h-16 border-4 border-yellow-500 border-t-transparent rounded-full"
      animate={{ rotate: 360 }}
      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
    />
  </div>
);

// Error Boundary Component
const ErrorBoundary = ({ children }) => {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const handleError = () => setHasError(true);
    window.addEventListener('error', handleError);
    return () => window.removeEventListener('error', handleError);
  }, []);

  if (hasError) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-orange-50">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-red-900 mb-4">
            Something went wrong
          </h2>
          <Button onClick={() => window.location.reload()}>
            Reload Page
          </Button>
        </div>
      </div>
    );
  }

  return children;
};

const Donations = () => {
  const { cursorPosition, isHovering } = useCursorEffect();
  const [isLoading, setIsLoading] = useState(true);

  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  // Memoized data
  const donationMethods = useMemo(() => [
    {
      id: 1,
      title: 'UPI Payment',
      description: 'Scan the QR code to donate via UPI (Google Pay, PhonePe, Paytm, etc.).',
      image:UPIQRCode, // Replace with actual QR code
      // details: 'UPI ID: shreeshivjyoti@upi'
    },
    {
      id: 2,
      title: 'Bank Transfer',
      description: 'Transfer directly to our bank account for secure donations.',
      details: [
        'Account Name: Shree Shiv Jyoti Sankirtan Mandal',
        'Account Number: 123456789012',
        'IFSC Code: SBIN0001234',
        'Bank: State Bank of India',
        'Branch: Vrindavan'
      ]
    },
  
  ], []);

  const impactStories = useMemo(() => [
    {
      id: 1,
      quote: 'Your donations helped us organize a grand Jagran that uplifted our entire village.',
      author: 'Anita Sharma',
      location: 'Vrindavan',
      rating: 5
    },
    {
      id: 2,
      quote: 'The Dharamshala stay was made possible through your support, creating a serene experience.',
      author: 'Ramesh Patel',
      location: 'Delhi',
      rating: 5
    },
  ], []);

  if (isLoading) {
    return <LoadingSpinner />;
  }

  return (
    <ErrorBoundary>
      <div className="bg-orange-50 dark:bg-red-900 relative overflow-hidden">
        {/* Cursor Effect */}
        <motion.div
          className={`fixed w-8 h-8 rounded-full pointer-events-none z-50 mix-blend-difference ${
            isHovering ? 'bg-yellow-500 scale-150' : 'bg-yellow-500 bg-opacity-50'
          }`}
          animate={{
            x: cursorPosition.x - 16,
            y: cursorPosition.y - 16,
            scale: isHovering ? 1.5 : 1
          }}
          transition={{ type: 'spring', stiffness: 500, damping: 28 }}
        />

        {/* Hero Section */}
        <Section
          className="relative min-h-[60vh] flex items-center justify-center bg-gradient-to-br from-red-900 via-red-800 to-red-700"
          style={{
            backgroundImage: `linear-gradient(rgba(139, 38, 53, 0.8), rgba(139, 38, 53, 0.6)), url('https://images.unsplash.com/photo-1546500832-6b2a6e8f9f7a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundAttachment: 'fixed'
          }}
          aria-label="Donations Hero section"
        >
          <div className="text-center text-white px-4 max-w-6xl mx-auto">
            <motion.div
              variants={ANIMATION_VARIANTS.staggerChildren}
              initial="initial"
              animate="animate"
            >
              <motion.h1
                className="text-5xl md:text-7xl font-bold font-serif text-yellow-500 tracking-wide mb-6"
                variants={ANIMATION_VARIANTS.fadeInUp}
              >
                Support Our Divine Mission
              </motion.h1>
              <motion.p
                className="text-xl md:text-3xl font-light text-orange-100 leading-relaxed"
                variants={ANIMATION_VARIANTS.fadeInUp}
              >
                Your Donations Spread Bhakti and Joy
              </motion.p>
            </motion.div>
          </div>
        </Section>

        {/* Why Donate Section */}
        <Section
          id="why-donate-section"
          className="bg-gradient-to-r from-orange-100 to-orange-50 dark:from-red-800 dark:to-red-900"
          aria-label="Why Donate"
        >
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <motion.div
              className="lg:w-1/2"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-6xl font-bold text-red-900 dark:text-yellow-500 mb-6">
                Why Your Donation Matters
              </h2>
              <p className="text-lg md:text-xl text-gray-700 dark:text-gray-200 leading-relaxed mb-8">
                Your generous contributions fuel our mission to spread divine bhakti through Kirtans, Jagrans, and spiritual services. Donations support:
              </p>
              <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 mb-8">
                <li>Organizing soulful Kirtan and Jagran events across communities.</li>
                <li>Maintaining our serene Dharamshala in Vrindavan for devotees.</li>
                <li>Providing affordable bus seva to sacred temples.</li>
                <li>Creating professional media to share divine moments on YouTube.</li>
              </ul>
              <Link to="/contact">
                <Button>Learn More About Our Work</Button>
              </Link>
            </motion.div>
            <motion.div
              className="lg:w-1/2"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <img
                src="https://images.unsplash.com/photo-1518614363324-945392ed8183?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Devotees at Shree Shiv Jyoti Kirtan event in Vrindavan"
                className="w-full h-96 object-cover rounded-2xl shadow-2xl transform hover:scale-105 transition-transform duration-300"
                loading="lazy"
              />
            </motion.div>
          </div>
        </Section>

        {/* Donation Methods Section */}
        <Section
          id="donation-methods-section"
          className="bg-white dark:bg-red-900"
          aria-label="Donation Methods"
        >
          <motion.h2
            className="text-4xl md:text-6xl font-bold text-center text-red-900 dark:text-yellow-500 mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            How to Donate
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {donationMethods.map((method, index) => (
              <motion.div
                key={method.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="text-center h-full flex flex-col justify-between group">
                  {method.image && (
                    <img
                      src={method.image}
                      alt={`UPI QR Code for Shree Shiv Jyoti Donations`}
                      className="w-77 h-68 mx-auto  object-contain group-hover:scale-110 transition-transform duration-300"
                      loading="lazy"
                    />
                  )}
                  <h3 className="text-xl font-semibold text-red-900 dark:text-yellow-500 mb-3">
                    {method.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-4">
                    {method.description}
                  </p>
                  {method.details && (
                    <div className="text-gray-600 dark:text-gray-300 text-sm">
                      {Array.isArray(method.details) ? (
                        method.details.map((detail, i) => (
                          <p key={i}>{detail}</p>
                        ))
                      ) : (
                        <p>{method.details}</p>
                      )}
                    </div>
                  )}
                  {method.link && (
                    <Link to={method.link}>
                      <Button size="sm" className="w-full mt-4">
                        {method.linkText}
                      </Button>
                    </Link>
                  )}
                </Card>
              </motion.div>
            ))}
          </div>
        </Section>

        {/* Impact Stories Section */}
        <Section
          id="impact-stories-section"
          className="bg-gradient-to-r from-orange-100 to-orange-50 dark:from-red-800 dark:to-red-900"
          aria-label="Impact Stories"
        >
          <motion.h2
            className="text-4xl md:text-6xl font-bold text-center text-red-900 dark:text-yellow-500 mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            Impact of Your Donations
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {impactStories.map((story, index) => (
              <motion.div
                key={story.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <Card className="text-center">
                  <div className="flex justify-center mb-4">
                    {[...Array(story.rating)].map((_, i) => (
                      <span key={i} className="text-yellow-500 text-xl">⭐</span>
                    ))}
                  </div>
                  <p className="text-gray-600 dark:text-gray-300 italic mb-6 text-lg">
                    "{story.quote}"
                  </p>
                  <div className="text-yellow-500 font-semibold">
                    - {story.author}
                  </div>
                  <div className="text-gray-500 text-sm">
                    {story.location}
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </Section>

        {/* Call-to-Action Section */}
        {/* <Section
          id="cta-section"
          className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-red-900"
          aria-label="Call to Action"
        >
          <div className="text-center">
            <motion.h2
              className="text-4xl md:text-6xl font-bold mb-8"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              Be a Part of Our Mission
            </motion.h2>
            <motion.p
              className="text-xl md:text-2xl leading-relaxed mb-12 max-w-4xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              Your support helps us bring divine Kirtans and Jagrans to more communities. Donate today or contact us for more information.
            </motion.p>
            <motion.div
              className="flex flex-col sm:flex-row justify-center gap-6"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <Link to="/donations">
                <Button variant="accent" size="lg" className="shadow-lg">
                  💰 Donate Now
                </Button>
              </Link>
              <Link to="/contact">
                <Button variant="secondary" size="lg" className="shadow-lg">
                  📞 Contact Us
                </Button>
              </Link>
            </motion.div>
          </div>
        </Section> */}
        < Reuseablecta />
      </div>
    </ErrorBoundary>
  );
};

export default Donations;





























// import { useEffect, useState, useCallback, useMemo, useRef } from 'react';
// import { motion, useAnimation, useInView } from 'framer-motion';
// import { Helmet } from 'react-helmet';
// import { Link } from 'react-router-dom';
// import { useLanguage } from '../languagehelper/LanguageContext';

// import KirtanEvent from './assets/kirtan-event.jpg';

// // Constants
// const THEME_COLORS = {
//   saffron: {
//     50: '#fef7f0',
//     100: '#fdeee0',
//     200: '#fbd5b5',
//     300: '#f9bc85',
//     400: '#f79f4a',
//     500: '#f58220',
//     600: '#e56b12',
//     700: '#c54d0f',
//     800: '#9e3c0c',
//     900: '#7f2f0a',
//   },
//   maroon: {
//     50: '#fdf2f4',
//     100: '#fce7ea',
//     200: '#f8d2d8',
//     300: '#f2b1bb',
//     400: '#ea8592',
//     500: '#dd546a',
//     600: '#c73650',
//     700: '#a62940',
//     800: '#8b2635',
//     900: '#722530',
//   },
//   gold: {
//     50: '#fefcf0',
//     100: '#fef6d3',
//     200: '#feeaa7',
//     300: '#fdd870',
//     400: '#fcc842',
//     500: '#f9b826',
//     600: '#dd9416',
//     700: '#b87014',
//     800: '#945817',
//     900: '#7a4918',
//   },
// };

// const ANIMATION_VARIANTS = {
//   fadeInUp: {
//     initial: { opacity: 0, y: 50 },
//     animate: { opacity: 1, y: 0 },
//     transition: { duration: 0.8, ease: 'easeOut' }
//   },
//   fadeInScale: {
//     initial: { opacity: 0, scale: 0.8 },
//     animate: { opacity: 1, scale: 1 },
//     transition: { duration: 0.6, ease: 'easeOut' }
//   },
//   staggerChildren: {
//     animate: {
//       transition: {
//         staggerChildren: 0.2
//       }
//     }
//   }
// };

// // Custom hook for intersection observer
// const useAnimationOnScroll = () => {
//   const controls = useAnimation();
//   const ref = useRef(null);
//   const inView = useInView(ref, { once: true, threshold: 0.1 });

//   useEffect(() => {
//     if (inView) {
//       controls.start('animate');
//     }
//   }, [controls, inView]);

//   return { ref, controls };
// };

// // Custom hook for cursor effect
// const useCursorEffect = (containerRef) => {
//   const [cursorPosition, setCursorPosition] = useState({ x: -100, y: -100 });
//   const [isHovering, setIsHovering] = useState(false);
//   const [isTouchDevice, setIsTouchDevice] = useState(false);

//   // Debounce function to limit mousemove event frequency
//   const debounce = (func, wait) => {
//     let timeout;
//     return (...args) => {
//       clearTimeout(timeout);
//       timeout = setTimeout(() => func(...args), wait);
//     };
//   };

//   const handleMouseMove = useCallback(
//     debounce((e) => {
//       if (containerRef.current) {
//         const rect = containerRef.current.getBoundingClientRect();
//         const isInsideContainer = (
//           e.clientX >= rect.left &&
//           e.clientX <= rect.right &&
//           e.clientY >= rect.top &&
//           e.clientY <= rect.bottom
//         );
//         if (isInsideContainer) {
//           setCursorPosition({ x: e.clientX, y: e.clientY });
//         } else {
//           setCursorPosition({ x: -100, y: -100 }); // Hide cursor when outside container
//         }
//       }
//     }, 10),
//     [containerRef]
//   );

//   const handleMouseEnter = useCallback((e) => {
//     if (e.target.closest('a, button')) {
//       setIsHovering(true);
//     }
//   }, []);

//   const handleMouseLeave = useCallback((e) => {
//     if (e.target.closest('a, button')) {
//       setIsHovering(false);
//     }
//   }, []);

//   // Detect touch devices
//   useEffect(() => {
//     const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
//     setIsTouchDevice(isTouch);
//   }, []);

//   // Add event listeners only for non-touch devices
//   useEffect(() => {
//     if (!isTouchDevice) {
//       const container = containerRef.current;
//       if (container) {
//         container.addEventListener('mousemove', handleMouseMove);
//         container.addEventListener('mouseenter', handleMouseEnter);
//         container.addEventListener('mouseleave', handleMouseLeave);
//       }
//       return () => {
//         if (container) {
//           container.removeEventListener('mousemove', handleMouseMove);
//           container.removeEventListener('mouseenter', handleMouseEnter);
//           container.removeEventListener('mouseleave', handleMouseLeave);
//         }
//       };
//     }
//   }, [handleMouseMove, handleMouseEnter, handleMouseLeave, isTouchDevice, containerRef]);

//   return { cursorPosition, isHovering, isTouchDevice };
// };

// // Reusable Section Component
// const Section = ({ id, className, children, ...props }) => (
//   <section
//     id={id}
//     className={`py-20 px-4 ${className}`}
//     role="region"
//     {...props}
//   >
//     <div className="container mx-auto max-w-6xl">
//       {children}
//     </div>
//   </section>
// );

// // Reusable Card Component
// const Card = ({ children, className = '', hover = true, ...props }) => (
//   <motion.div
//     className={`bg-white dark:bg-red-900 rounded-xl shadow-lg p-6 ${className}`}
//     whileHover={hover ? { scale: 1.05, boxShadow: '0 20px 40px rgba(0,0,0,0.15)' } : {}}
//     transition={{ duration: 0.3, ease: 'easeInOut' }}
//     {...props}
//   >
//     {children}
//   </motion.div>
// );

// // Button Component
// const Button = ({ 
//   children, 
//   variant = 'primary', 
//   size = 'md', 
//   className = '', 
//   onClick,
//   ...props 
// }) => {
//   const baseClasses = 'inline-flex items-center justify-center font-semibold rounded-full transition-all duration-300 transform hover:scale-105';
  
//   const variants = {
//     primary: 'bg-yellow-500 text-red-900 hover:bg-yellow-600',
//     secondary: 'bg-transparent border-2 border-yellow-500 text-yellow-500 hover:bg-yellow-500 hover:text-red-900',
//     accent: 'bg-red-900 text-yellow-500 hover:bg-red-800'
//   };

//   const sizes = {
//     sm: 'px-4 py-2 text-sm',
//     md: 'px-8 py-3 text-base',
//     lg: 'px-10 py-4 text-lg'
//   };

//   return (
//     <motion.button
//       className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`}
//       whileHover={{ scale: 1.05 }}
//       whileTap={{ scale: 0.95 }}
//       onClick={onClick}
//       {...props}
//     >
//       {children}
//     </motion.button>
//   );
// };

// // Loading Spinner Component
// const LoadingSpinner = () => (
//   <div className="flex items-center justify-center min-h-screen">
//     <motion.div
//       className="w-16 h-16 border-4 border-yellow-500 border-t-transparent rounded-full"
//       animate={{ rotate: 360 }}
//       transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
//     />
//   </div>
// );

// // Error Boundary Component
// const ErrorBoundary = ({ children }) => {
//   const [hasError, setHasError] = useState(false);

//   useEffect(() => {
//     const handleError = () => setHasError(true);
//     window.addEventListener('error', handleError);
//     return () => window.removeEventListener('error', handleError);
//   }, []);

//   if (hasError) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-orange-50">
//         <div className="text-center">
//           <h2 className="text-2xl font-bold text-red-900 mb-4">
//             Something went wrong
//           </h2>
//           <Button onClick={() => window.location.reload()}>
//             Reload Page
//           </Button>
//         </div>
//       </div>
//     );
//   }

//   return children;
// };

// const Donations = () => {
//   const containerRef = useRef(null);
//   const { cursorPosition, isHovering, isTouchDevice } = useCursorEffect(containerRef);
//   const [isLoading, setIsLoading] = useState(true);
//   const { translations, language } = useLanguage();

//   // Simulate loading
//   useEffect(() => {
//     const timer = setTimeout(() => setIsLoading(false), 1000);
//     return () => clearTimeout(timer);
//   }, []);

//   // Memoized data
//   const donationMethods = useMemo(() => [
//     {
//       id: 1,
//       title: translations.donations.donation_methods[0].title,
//       description: translations.donations.donation_methods[0].description,
//       image: UPIQRCode,
//       details: translations.donations.donation_methods[0].details
//     },
//     {
//       id: 2,
//       title: translations.donations.donation_methods[1].title,
//       description: translations.donations.donation_methods[1].description,
//       details: translations.donations.donation_methods[1].details
//     },
//     {
//       id: 3,
//       title: translations.donations.donation_methods[2].title,
//       description: translations.donations.donation_methods[2].description,
//       link: '#', // Replace with actual PayPal/Google Pay link
//       linkText: translations.donations.donation_methods[2].link_text
//     },
//   ], [translations]);

//   const impactStories = useMemo(() => [
//     {
//       id: 1,
//       quote: translations.donations.impact_stories[0].quote,
//       author: translations.donations.impact_stories[0].author,
//       location: translations.donations.impact_stories[0].location,
//       rating: 5
//     },
//     {
//       id: 2,
//       quote: translations.donations.impact_stories[1].quote,
//       author: translations.donations.impact_stories[1].author,
//       location: translations.donations.impact_stories[1].location,
//       rating: 5
//     },
//   ], [translations]);

//   if (isLoading) {
//     return <LoadingSpinner />;
//   }

//   return (
//     <ErrorBoundary>
//       <div ref={containerRef} className="bg-orange-50 dark:bg-red-900 relative overflow-hidden">
//         <Helmet>
//           <html lang={language} />
//           <title>{translations.donations.hero_title} | Shree Shiv Jyoti Sankirtan Mandal</title>
//           <meta name="description" content={translations.donations.hero_subtitle} />
//           <meta name="keywords" content="donate Vrindavan, Kirtan donation, spiritual organization, Shree Shiv Jyoti" />
//         </Helmet>

//         {/* Cursor Effect */}
//         {!isTouchDevice && (
//           <motion.div
//             className={`fixed w-8 h-8 rounded-full pointer-events-none z-[1000] mix-blend-difference ${
//               isHovering ? 'bg-yellow-500 scale-150' : 'bg-yellow-500 bg-opacity-50'
//             }`}
//             animate={{
//               x: cursorPosition.x - 16,
//               y: cursorPosition.y - 16,
//               scale: isHovering ? 1.5 : 1,
//               opacity: cursorPosition.x === -100 && cursorPosition.y === -100 ? 0 : 1
//             }}
//             transition={{ type: 'spring', stiffness: 500, damping: 28 }}
//           />
//         )}

//         {/* Hero Section */}
//         <Section
//           className="relative min-h-[60vh] flex items-center justify-center bg-gradient-to-br from-red-900 via-red-800 to-red-700"
//           style={{
//             backgroundImage: `linear-gradient(rgba(139, 38, 53, 0.8), rgba(139, 38, 53, 0.6)), url(${KirtanEvent})`,
//             backgroundSize: 'cover',
//             backgroundPosition: 'center',
//             backgroundAttachment: 'fixed'
//           }}
//           aria-label="Donations Hero section"
//         >
//           <div className="text-center text-white px-4 max-w-6xl mx-auto">
//             <motion.div
//               variants={ANIMATION_VARIANTS.staggerChildren}
//               initial="initial"
//               animate="animate"
//             >
//               <motion.h1
//                 className="text-5xl md:text-7xl font-bold font-serif text-yellow-500 tracking-wide mb-6"
//                 variants={ANIMATION_VARIANTS.fadeInUp}
//               >
//                 {translations.donations.hero_title}
//               </motion.h1>
//               <motion.p
//                 className="text-xl md:text-3xl font-light text-orange-100 leading-relaxed"
//                 variants={ANIMATION_VARIANTS.fadeInUp}
//               >
//                 {translations.donations.hero_subtitle}
//               </motion.p>
//             </motion.div>
//           </div>
//         </Section>

//         {/* Why Donate Section */}
//         <Section
//           id="why-donate-section"
//           className="bg-gradient-to-r from-orange-100 to-orange-50 dark:from-red-800 dark:to-red-900"
//           aria-label="Why Donate"
//         >
//           <div className="flex flex-col lg:flex-row items-center gap-16">
//             <motion.div
//               className="lg:w-1/2"
//               initial={{ opacity: 0, x: -50 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               transition={{ duration: 0.8 }}
//               viewport={{ once: true }}
//             >
//               <h2 className="text-4xl md:text-6xl font-bold text-red-900 dark:text-yellow-500 mb-6">
//                 {translations.donations.why_donate_title}
//               </h2>
//               <p className="text-lg md:text-xl text-gray-700 dark:text-gray-200 leading-relaxed mb-8">
//                 {translations.donations.why_donate_subtitle}
//               </p>
//               <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 mb-8">
//                 {translations.donations.why_donate_list.map((item, index) => (
//                   <li key={index}>{item}</li>
//                 ))}
//               </ul>
//               <Link to="/contact">
//                 <Button>{translations.donations.why_donate_button}</Button>
//               </Link>
//             </motion.div>
//             <motion.div
//               className="lg:w-1/2"
//               initial={{ opacity: 0, scale: 0.8 }}
//               whileInView={{ opacity: 1, scale: 1 }}
//               transition={{ duration: 0.8 }}
//               viewport={{ once: true }}
//             >
//               <img
//                 src={KirtanEvent}
//                 alt="Devotees at Shree Shiv Jyoti Kirtan event in Vrindavan"
//                 className="w-full h-96 object-cover rounded-2xl shadow-2xl transform hover:scale-105 transition-transform duration-300"
//                 loading="lazy"
//               />
//             </motion.div>
//           </div>
//         </Section>

//         {/* Donation Methods Section */}
//         <Section
//           id="donation-methods-section"
//           className="bg-white dark:bg-red-900"
//           aria-label="Donation Methods"
//         >
//           <motion.h2
//             className="text-4xl md:text-6xl font-bold text-center text-red-900 dark:text-yellow-500 mb-16"
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8 }}
//             viewport={{ once: true }}
//           >
//             {translations.donations.how_donate_title}
//           </motion.h2>
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//             {donationMethods.map((method, index) => (
//               <motion.div
//                 key={method.id}
//                 initial={{ opacity: 0, y: 50 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.6, delay: index * 0.1 }}
//                 viewport={{ once: true }}
//               >
//                 <Card className="text-center h-full flex flex-col justify-between group">
//                   {method.image && (
//                     <img
//                       src={method.image}
//                       alt={`UPI QR Code for Shree Shiv Jyoti Donations`}
//                       className="w-32 h-32 mx-auto mb-4 object-contain group-hover:scale-110 transition-transform duration-300"
//                       loading="lazy"
//                     />
//                   )}
//                   <h3 className="text-xl font-semibold text-red-900 dark:text-yellow-500 mb-3">
//                     {method.title}
//                   </h3>
//                   <p className="text-gray-600 dark:text-gray-300 mb-4">
//                     {method.description}
//                   </p>
//                   {method.details && (
//                     <div className="text-gray-600 dark:text-gray-300 text-sm">
//                       {Array.isArray(method.details) ? (
//                         method.details.map((detail, i) => (
//                           <p key={i}>{detail}</p>
//                         ))
//                       ) : (
//                         <p>{method.details}</p>
//                       )}
//                     </div>
//                   )}
//                   {method.link && (
//                     <Link to={method.link}>
//                       <Button size="sm" className="w-full mt-4">
//                         {method.linkText}
//                       </Button>
//                     </Link>
//                   )}
//                 </Card>
//               </motion.div>
//             ))}
//           </div>
//         </Section>

//         {/* Impact Stories Section */}
//         <Section
//           id="impact-stories-section"
//           className="bg-gradient-to-r from-orange-100 to-orange-50 dark:from-red-800 dark:to-red-900"
//           aria-label="Impact Stories"
//         >
//           <motion.h2
//             className="text-4xl md:text-6xl font-bold text-center text-red-900 dark:text-yellow-500 mb-16"
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8 }}
//             viewport={{ once: true }}
//           >
//             {translations.donations.impact_stories_title}
//           </motion.h2>
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//             {impactStories.map((story, index) => (
//               <motion.div
//                 key={story.id}
//                 initial={{ opacity: 0, y: 50 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.6, delay: index * 0.2 }}
//                 viewport={{ once: true }}
//               >
//                 <Card className="text-center">
//                   <div className="flex justify-center mb-4">
//                     {[...Array(story.rating)].map((_, i) => (
//                       <span key={i} className="text-yellow-500 text-xl">⭐</span>
//                     ))}
//                   </div>
//                   <p className="text-gray-600 dark:text-gray-300 italic mb-6 text-lg">
//                     "{story.quote}"
//                   </p>
//                   <div className="text-yellow-500 font-semibold">
//                     - {story.author}
//                   </div>
//                   <div className="text-gray-500 text-sm">
//                     {story.location}
//                   </div>
//                 </Card>
//               </motion.div>
//             ))}
//           </div>
//         </Section>

//         {/* Call-to-Action Section */}
//         <Section
//           id="cta-section"
//           className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-red-900"
//           aria-label="Call to Action"
//         >
//           <div className="text-center">
//             <motion.h2
//               className="text-4xl md:text-6xl font-bold mb-8"
//               initial={{ opacity: 0, y: 30 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.8 }}
//               viewport={{ once: true }}
//             >
//               {translations.donations.cta_title}
//             </motion.h2>
//             <motion.p
//               className="text-xl md:text-2xl leading-relaxed mb-12 max-w-4xl mx-auto"
//               initial={{ opacity: 0, y: 30 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.8, delay: 0.2 }}
//               viewport={{ once: true }}
//             >
//               {translations.donations.cta_subtitle}
//             </motion.p>
//             <motion.div
//               className="flex flex-col sm:flex-row justify-center gap-6"
//               initial={{ opacity: 0, y: 30 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.8, delay: 0.4 }}
//               viewport={{ once: true }}
//             >
//               <Link to="/donations">
//                 <Button variant="accent" size="lg" className="shadow-lg">
//                   💰 {translations.donations.cta_donate_button}
//                 </Button>
//               </Link>
//               <Link to="/contact">
//                 <Button variant="secondary" size="lg" className="shadow-lg">
//                   📞 {translations.donations.cta_contact_button}
//                 </Button>
//               </Link>
//             </motion.div>
//           </div>
//         </Section>
//       </div>
//     </ErrorBoundary>
//   );
// };

// export default Donations;