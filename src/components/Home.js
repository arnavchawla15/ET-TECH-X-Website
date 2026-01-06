import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  HiOutlineLightningBolt,
  HiOutlineAcademicCap,
  HiOutlineUserGroup,
  HiOutlineTrendingUp,
  HiOutlinePresentationChartLine,
  HiOutlineSparkles,
  HiOutlineLocationMarker,
  HiOutlineArrowRight,
  HiOutlinePhone,
  HiOutlineMail
} from 'react-icons/hi';

const Home = () => {
    const [isVisible, setIsVisible] = useState(false);
    
    useEffect(() => {
      setIsVisible(true);
    }, []);
  
    return (
      <div className="bg-white">
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
          {/* Background gradient effects - Enhanced */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <motion.div 
              className="absolute -top-40 -left-40 w-96 h-96 bg-gradient-to-br from-blue-500/25 via-cyan-500/20 to-indigo-500/25 rounded-full mix-blend-multiply filter blur-3xl"
              animate={{
                x: [0, 50, 0],
                y: [0, -30, 0],
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            ></motion.div>
            <motion.div 
              className="absolute top-0 -right-20 w-96 h-96 bg-gradient-to-br from-purple-500/25 via-pink-500/20 to-rose-500/25 rounded-full mix-blend-multiply filter blur-3xl"
              animate={{
                x: [0, -40, 0],
                y: [0, 50, 0],
                scale: [1, 1.15, 1],
              }}
              transition={{
                duration: 18,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 2
              }}
            ></motion.div>
            <motion.div 
              className="absolute -bottom-40 left-20 w-96 h-96 bg-gradient-to-br from-pink-500/25 via-orange-500/20 to-amber-500/25 rounded-full mix-blend-multiply filter blur-3xl"
              animate={{
                x: [0, 30, 0],
                y: [0, -40, 0],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 22,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 4
              }}
            ></motion.div>
            <motion.div 
              className="absolute top-1/2 left-1/2 w-96 h-96 bg-gradient-to-br from-emerald-500/15 via-teal-500/15 to-cyan-500/15 rounded-full mix-blend-multiply filter blur-3xl"
              animate={{
                x: [0, -30, 0],
                y: [0, 30, 0],
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 25,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1
              }}
            ></motion.div>
          </div>
          
          <div className="container mx-auto px-6 sm:px-8 lg:px-12 py-20 relative z-10">
            <motion.div 
              className="max-w-4xl mx-auto text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 20 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div className="mb-8">
                <motion.span 
                  className="inline-block px-6 py-2.5 bg-gradient-to-r from-blue-50 via-purple-50 to-pink-50 text-gray-900 rounded-full text-sm font-semibold mb-8 border border-blue-100/50 shadow-soft"
                  initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  transition={{ 
                    duration: 0.6, 
                    delay: 0.2,
                    type: "spring",
                    stiffness: 200
                  }}
                  whileHover={{ scale: 1.05, rotate: 2 }}
                >
                  🎉 11 - 12 - 13 December 2025
                </motion.span>
                <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight mb-8 leading-tight">
                  <motion.span 
                    className="block text-black mb-2"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                  >
                    Discover India's Leading Summit
                  </motion.span>
                  <motion.span 
                    className="block text-4xl sm:text-5xl md:text-6xl mt-4 bg-gradient-to-r from-blue-600 via-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent font-semibold"
                    initial={{ opacity: 0, y: 30, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ 
                      duration: 0.8, 
                      delay: 0.4,
                      type: "spring",
                      stiffness: 100
                    }}
                  >
                    on Educational Equipment & Solutions
                  </motion.span>
                </h1>
              </div>
              <motion.p 
                className="text-xl sm:text-2xl text-gray-900 font-semibold mb-4 flex items-center justify-center gap-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                <HiOutlineLocationMarker className="h-6 w-6 text-blue-600" />
                HITEX Exhibition Centre, Hyderabad
              </motion.p>
              <motion.p 
                className="text-lg text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                This is where Business meets Innovation - Connecting StartUps, Educational and Technology Leaders, Corporations and Investors
              </motion.p>
              <motion.div 
                className="flex flex-col sm:flex-row justify-center gap-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.7 }}
              >
                <Link 
                  to="/visitor-registration"
                  className="group px-8 py-4 rounded-xl bg-gradient-to-r from-black to-gray-800 text-white font-semibold text-base hover:from-gray-800 hover:to-black transition-all duration-300 shadow-medium hover:shadow-large transform hover:-translate-y-0.5"
                >
                  <span className="flex items-center justify-center gap-2">
                    Visitor Registration
                    <HiOutlineArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
                <Link 
                  to="/book-stall"
                  className="group px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold text-base hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-medium hover:shadow-large transform hover:-translate-y-0.5"
                >
                  <span className="flex items-center justify-center gap-2">
                    Book A Stall
                    <HiOutlineArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
                <Link 
                  to="/school-nomination"
                  className="px-8 py-4 rounded-xl border-2 border-gray-300 text-gray-900 font-semibold text-base hover:border-gray-400 hover:bg-gray-50 transition-all duration-300 shadow-soft hover:shadow-medium transform hover:-translate-y-0.5"
                >
                  School Nomination
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Statistics Section */}
        <section className="bg-gradient-to-b from-gray-50 via-blue-50/30 to-purple-50/30 py-24 relative overflow-hidden">
          {/* Decorative elements - Enhanced */}
          <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
            <motion.div 
              className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-br from-blue-200/40 via-cyan-200/30 to-indigo-200/40 rounded-full mix-blend-multiply filter blur-3xl"
              animate={{
                x: [0, 30, 0],
                y: [0, -20, 0],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 15,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            ></motion.div>
            <motion.div 
              className="absolute bottom-20 right-10 w-72 h-72 bg-gradient-to-br from-purple-200/40 via-pink-200/30 to-rose-200/40 rounded-full mix-blend-multiply filter blur-3xl"
              animate={{
                x: [0, -30, 0],
                y: [0, 20, 0],
                scale: [1, 1.15, 1],
              }}
              transition={{
                duration: 18,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 2
              }}
            ></motion.div>
            <motion.div 
              className="absolute top-1/2 left-1/2 w-64 h-64 bg-gradient-to-br from-emerald-200/30 via-teal-200/25 to-cyan-200/30 rounded-full mix-blend-multiply filter blur-3xl"
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.3, 0.5, 0.3],
              }}
              transition={{
                duration: 12,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            ></motion.div>
          </div>
          
          <div className="container mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
            <motion.div 
              className="max-w-3xl mx-auto text-center mb-20"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl sm:text-5xl font-bold mb-6 gradient-text">Our Statistics</h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                ET TECH X stands as the premier hub for educational innovation, boasting an expansive network of over 8,000 trade professionals.
              </p>
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
              <motion.div 
                className="text-center group"
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ 
                  duration: 0.6, 
                  delay: 0.1,
                  type: "spring",
                  stiffness: 100
                }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <div className="bg-gradient-to-br from-white via-blue-50/50 to-purple-50/50 rounded-2xl p-6 shadow-soft hover:shadow-large transition-all duration-300 border border-blue-100/50 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-600/0 via-purple-600/10 to-pink-600/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative z-10">
                    <motion.div 
                      className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent mb-3"
                      animate={{
                        backgroundPosition: ["0%", "100%", "0%"],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "linear"
                      }}
                      style={{
                        backgroundSize: "200% 200%"
                      }}
                    >25000+</motion.div>
                    <div className="text-xs uppercase tracking-wider text-gray-600 font-semibold">ATTENDEES</div>
                  </div>
                </div>
              </motion.div>
              
              <motion.div 
                className="text-center group"
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ 
                  duration: 0.6, 
                  delay: 0.2,
                  type: "spring",
                  stiffness: 100
                }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <div className="bg-gradient-to-br from-white via-purple-50/50 to-pink-50/50 rounded-2xl p-6 shadow-soft hover:shadow-large transition-all duration-300 border border-purple-100/50 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600/0 via-pink-600/10 to-rose-600/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative z-10">
                    <div className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-rose-600 bg-clip-text text-transparent mb-3">45+</div>
                    <div className="text-xs uppercase tracking-wider text-gray-600 font-semibold">PARTICIPANT CITIES</div>
                  </div>
                </div>
              </motion.div>
              
              <motion.div 
                className="text-center group"
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ 
                  duration: 0.6, 
                  delay: 0.3,
                  type: "spring",
                  stiffness: 100
                }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <div className="bg-gradient-to-br from-white via-pink-50/50 to-orange-50/50 rounded-2xl p-6 shadow-soft hover:shadow-large transition-all duration-300 border border-pink-100/50 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-pink-600/0 via-rose-600/10 to-orange-600/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative z-10">
                    <div className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-pink-600 via-rose-600 to-orange-600 bg-clip-text text-transparent mb-3">3500+</div>
                    <div className="text-xs uppercase tracking-wider text-gray-600 font-semibold">ACADEMICIANS</div>
                  </div>
                </div>
              </motion.div>
              
              <motion.div 
                className="text-center group"
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ 
                  duration: 0.6, 
                  delay: 0.4,
                  type: "spring",
                  stiffness: 100
                }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <div className="bg-gradient-to-br from-white via-emerald-50/50 to-teal-50/50 rounded-2xl p-6 shadow-soft hover:shadow-large transition-all duration-300 border border-emerald-100/50 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-600/0 via-teal-600/10 to-cyan-600/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative z-10">
                    <div className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent mb-3">1000+</div>
                    <div className="text-xs uppercase tracking-wider text-gray-600 font-semibold">EXHIBITORS</div>
                  </div>
                </div>
              </motion.div>
              
              <motion.div 
                className="text-center group"
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ 
                  duration: 0.6, 
                  delay: 0.5,
                  type: "spring",
                  stiffness: 100
                }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <div className="bg-gradient-to-br from-white via-amber-50/50 to-orange-50/50 rounded-2xl p-6 shadow-soft hover:shadow-large transition-all duration-300 border border-amber-100/50 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-amber-600/0 via-orange-600/10 to-yellow-600/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative z-10">
                    <div className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-amber-600 via-orange-600 to-yellow-600 bg-clip-text text-transparent mb-3">1800+</div>
                    <div className="text-xs uppercase tracking-wider text-gray-600 font-semibold">BRANDS</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Event Highlights Section */}
        <section className="bg-white py-24 relative overflow-hidden">
          <div className="container mx-auto px-6 sm:px-8 lg:px-12">
            <motion.div 
              className="max-w-3xl mx-auto text-center mb-20"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl sm:text-5xl font-bold mb-6 gradient-text">Building the Future of Education</h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Join us for an unforgettable experience with cutting-edge innovations, networking opportunities, and business connections.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {/* Feature Card 1 */}
              <motion.div 
                className="group bg-gradient-to-br from-white via-blue-50/30 to-indigo-50/30 border border-blue-200/50 rounded-2xl p-10 hover:border-blue-400 hover:shadow-large transition-all duration-300 relative overflow-hidden"
                initial={{ opacity: 0, y: 30, rotateX: -15 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ 
                  duration: 0.7, 
                  delay: 0.1,
                  type: "spring",
                  stiffness: 80
                }}
                whileHover={{ y: -10, scale: 1.02 }}
              >
                <motion.div 
                  className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-blue-500/20 via-cyan-500/15 to-indigo-500/20 rounded-full -mr-20 -mt-20"
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.3, 0.6, 0.3],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                ></motion.div>
                <div className="relative z-10">
                  <motion.div 
                    className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-600 via-cyan-600 to-indigo-600 flex items-center justify-center mb-6 shadow-medium"
                    whileHover={{ 
                      scale: 1.15, 
                      rotate: [0, -5, 5, 0],
                    }}
                    transition={{
                      scale: { duration: 0.3 },
                      rotate: { duration: 0.5 }
                    }}
                  >
                    <HiOutlineLightningBolt className="h-7 w-7 text-white" />
                  </motion.div>
                  <h3 className="text-xl font-bold mb-4 bg-gradient-to-r from-black via-blue-700 to-indigo-700 bg-clip-text text-transparent group-hover:from-blue-600 group-hover:via-cyan-600 group-hover:to-indigo-600 transition-all duration-300">LEAD THE FUTURE</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Plunge into the latest tech trends, test the newest in AI, cyber security, metaverse and more. Meet the world's leading hardware and software developers.
                  </p>
                </div>
              </motion.div>

              {/* Feature Card 2 */}
              <motion.div 
                className="group bg-gradient-to-br from-white via-purple-50/30 to-pink-50/30 border border-purple-200/50 rounded-2xl p-10 hover:border-purple-400 hover:shadow-large transition-all duration-300 relative overflow-hidden"
                initial={{ opacity: 0, y: 30, rotateX: -15 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ 
                  duration: 0.7, 
                  delay: 0.2,
                  type: "spring",
                  stiffness: 80
                }}
                whileHover={{ y: -10, scale: 1.02 }}
              >
                <motion.div 
                  className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-purple-500/20 via-pink-500/15 to-rose-500/20 rounded-full -mr-20 -mt-20"
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.3, 0.6, 0.3],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.5
                  }}
                ></motion.div>
                <div className="relative z-10">
                  <motion.div 
                    className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-600 via-pink-600 to-rose-600 flex items-center justify-center mb-6 shadow-medium"
                    whileHover={{ 
                      scale: 1.15, 
                      rotate: [0, -5, 5, 0],
                    }}
                    transition={{
                      scale: { duration: 0.3 },
                      rotate: { duration: 0.5 }
                    }}
                  >
                    <HiOutlineSparkles className="h-7 w-7 text-white" />
                  </motion.div>
                  <h3 className="text-xl font-bold mb-4 bg-gradient-to-r from-black via-purple-700 to-pink-700 bg-clip-text text-transparent group-hover:from-purple-600 group-hover:via-pink-600 group-hover:to-rose-600 transition-all duration-300">STARTUP PARADISE</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Meet 50+ startups (from early-stage to unicorns) and 500+ Investors (from VC's, Investment Funds and Angels).
                  </p>
                </div>
              </motion.div>

              {/* Feature Card 3 */}
              <motion.div 
                className="group bg-gradient-to-br from-white via-emerald-50/30 to-teal-50/30 border border-emerald-200/50 rounded-2xl p-10 hover:border-emerald-400 hover:shadow-large transition-all duration-300 relative overflow-hidden"
                initial={{ opacity: 0, y: 30, rotateX: -15 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ 
                  duration: 0.7, 
                  delay: 0.3,
                  type: "spring",
                  stiffness: 80
                }}
                whileHover={{ y: -10, scale: 1.02 }}
              >
                <motion.div 
                  className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-emerald-500/20 via-teal-500/15 to-cyan-500/20 rounded-full -mr-20 -mt-20"
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.3, 0.6, 0.3],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1
                  }}
                ></motion.div>
                <div className="relative z-10">
                  <motion.div 
                    className="w-14 h-14 rounded-xl bg-gradient-to-br from-emerald-600 via-teal-600 to-cyan-600 flex items-center justify-center mb-6 shadow-medium"
                    whileHover={{ 
                      scale: 1.15, 
                      rotate: [0, -5, 5, 0],
                    }}
                    transition={{
                      scale: { duration: 0.3 },
                      rotate: { duration: 0.5 }
                    }}
                  >
                    <HiOutlineTrendingUp className="h-7 w-7 text-white" />
                  </motion.div>
                  <h3 className="text-xl font-bold mb-4 bg-gradient-to-r from-black via-emerald-700 to-teal-700 bg-clip-text text-transparent group-hover:from-emerald-600 group-hover:via-teal-600 group-hover:to-cyan-600 transition-all duration-300">GET BUSINESS DONE</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Network with the trailblazers and game-changers leading the future of technology. Get inspired, share ideas, and meet your next business partner.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Get Involved Section */}
        <section className="py-24 bg-gray-50">
          <div className="container mx-auto px-6 sm:px-8 lg:px-12">
            <div className="max-w-3xl mx-auto text-center mb-20">
              <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-black">Get Involved</h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Multiple ways to participate and showcase your innovations
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              <motion.div 
                className="group bg-gradient-to-br from-white to-blue-50/30 border border-gray-200 rounded-2xl p-10 hover:border-blue-300 hover:shadow-large transition-all duration-300 transform hover:-translate-y-1 relative overflow-hidden"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <div className="absolute top-0 right-0 w-40 h-40 bg-blue-500/5 rounded-full -mr-20 -mt-20 group-hover:scale-150 transition-transform duration-500"></div>
                <div className="relative z-10">
                  <h3 className="text-2xl font-bold mb-4 text-black group-hover:text-blue-600 transition-colors">EXHIBIT AT ET TECH X 2025</h3>
                  <p className="text-gray-600 mb-8 leading-relaxed">
                    Showcase, digitally or in-person, your innovations, solutions and open innovation initiatives. Sponsor and add your brand to an incredible zone. There's many ways to get involved!
                  </p>
                  <Link 
                    to="/why-exhibit"
                    className="group/btn inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-black to-gray-800 text-white font-semibold rounded-xl hover:from-gray-800 hover:to-black transition-all duration-300 shadow-medium hover:shadow-large"
                  >
                    Learn More
                    <HiOutlineArrowRight className="h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>

              <motion.div 
                className="group bg-gradient-to-br from-white to-purple-50/30 border border-gray-200 rounded-2xl p-10 hover:border-purple-300 hover:shadow-large transition-all duration-300 transform hover:-translate-y-1 relative overflow-hidden"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <div className="absolute top-0 right-0 w-40 h-40 bg-purple-500/5 rounded-full -mr-20 -mt-20 group-hover:scale-150 transition-transform duration-500"></div>
                <div className="relative z-10">
                  <h3 className="text-2xl font-bold mb-4 text-black group-hover:text-purple-600 transition-colors">Partner at ET TECH X 2025</h3>
                  <p className="text-gray-600 mb-8 leading-relaxed">
                    Each year 200+ journalists, representing over 15 nationalities, attend ET TECH X Expo to share news of top-level speakers and immersive innovations to the rest of the world.
                  </p>
                  <Link 
                    to="/contact"
                    className="group/btn inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-xl hover:from-purple-700 hover:to-pink-700 transition-all duration-300 shadow-medium hover:shadow-large"
                  >
                    Partner With Us
                    <HiOutlineArrowRight className="h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Event Categories */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-6 sm:px-8 lg:px-12">
            <div className="max-w-3xl mx-auto text-center mb-20">
              <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-black">Event Categories</h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Multiple tracks designed for different stakeholders
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              <Link to="/conference" className="group bg-white border border-gray-200 rounded-2xl p-8 hover:border-blue-300 hover:shadow-medium transition-all duration-300 transform hover:-translate-y-1">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300 shadow-soft">
                    <HiOutlinePresentationChartLine className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-black group-hover:text-blue-600 transition-colors">Conference</h3>
                </div>
                <p className="text-gray-600 leading-relaxed">Join industry leaders in thought-provoking discussions</p>
              </Link>

              <Link to="/workshops" className="group bg-white border border-gray-200 rounded-2xl p-8 hover:border-purple-300 hover:shadow-medium transition-all duration-300 transform hover:-translate-y-1">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300 shadow-soft">
                    <HiOutlineUserGroup className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-black group-hover:text-purple-600 transition-colors">Workshops</h3>
                </div>
                <p className="text-gray-600 leading-relaxed">Hands-on learning experiences with experts</p>
              </Link>

              <Link to="/exhibition" className="group bg-white border border-gray-200 rounded-2xl p-8 hover:border-green-300 hover:shadow-medium transition-all duration-300 transform hover:-translate-y-1">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300 shadow-soft">
                    <HiOutlineAcademicCap className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-black group-hover:text-green-600 transition-colors">Exhibition</h3>
                </div>
                <p className="text-gray-600 leading-relaxed">Explore cutting-edge educational solutions</p>
              </Link>

              <Link to="/awards" className="group bg-white border border-gray-200 rounded-2xl p-8 hover:border-yellow-300 hover:shadow-medium transition-all duration-300 transform hover:-translate-y-1">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-yellow-500 to-orange-600 flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300 shadow-soft">
                    <HiOutlineSparkles className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-black group-hover:text-yellow-600 transition-colors">Awards</h3>
                </div>
                <p className="text-gray-600 leading-relaxed">Recognizing excellence in education technology</p>
              </Link>

              <Link to="/speakers" className="group bg-white border border-gray-200 rounded-2xl p-8 hover:border-indigo-300 hover:shadow-medium transition-all duration-300 transform hover:-translate-y-1">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-blue-600 flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300 shadow-soft">
                    <HiOutlineUserGroup className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-black group-hover:text-indigo-600 transition-colors">Speakers</h3>
                </div>
                <p className="text-gray-600 leading-relaxed">Learn from renowned education leaders</p>
              </Link>

              <Link to="/delegates" className="group bg-white border border-gray-200 rounded-2xl p-8 hover:border-red-300 hover:shadow-medium transition-all duration-300 transform hover:-translate-y-1">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-500 to-pink-600 flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300 shadow-soft">
                    <HiOutlineAcademicCap className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-black group-hover:text-red-600 transition-colors">Visitors/Delegates</h3>
                </div>
                <p className="text-gray-600 leading-relaxed">Register as a visitor or delegate</p>
              </Link>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-gradient-to-br from-gray-50 via-blue-50/40 via-purple-50/40 to-pink-50/40 relative overflow-hidden">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <motion.div 
              className="absolute top-20 right-20 w-72 h-72 bg-gradient-to-br from-blue-500/15 via-cyan-500/10 to-indigo-500/15 rounded-full mix-blend-multiply filter blur-3xl"
              animate={{
                x: [0, 40, 0],
                y: [0, -30, 0],
                scale: [1, 1.3, 1],
              }}
              transition={{
                duration: 16,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            ></motion.div>
            <motion.div 
              className="absolute bottom-20 left-20 w-72 h-72 bg-gradient-to-br from-purple-500/15 via-pink-500/10 to-rose-500/15 rounded-full mix-blend-multiply filter blur-3xl"
              animate={{
                x: [0, -40, 0],
                y: [0, 30, 0],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 18,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 2
              }}
            ></motion.div>
            <motion.div 
              className="absolute top-1/2 left-1/2 w-80 h-80 bg-gradient-to-br from-emerald-500/10 via-teal-500/8 to-cyan-500/10 rounded-full mix-blend-multiply filter blur-3xl"
              animate={{
                scale: [1, 1.4, 1],
                opacity: [0.4, 0.7, 0.4],
              }}
              transition={{
                duration: 14,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            ></motion.div>
          </div>
          
          <div className="container mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
            <motion.div 
              className="max-w-4xl mx-auto text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl sm:text-5xl font-bold gradient-text mb-6">
                Ready to Join ET TECH X 2025?
              </h2>
              <p className="text-xl text-gray-700 mb-10 leading-relaxed font-medium">
                Be part of India's premier educational technology expo. Connect with 25,000+ attendees, 1000+ exhibitors, and industry leaders.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12">
                <Link 
                  to="/visitor-registration"
                  className="group px-8 py-4 rounded-xl bg-gradient-to-r from-black to-gray-800 text-white font-semibold text-base hover:from-gray-800 hover:to-black transition-all duration-300 shadow-medium hover:shadow-large transform hover:-translate-y-0.5"
                >
                  <span className="flex items-center justify-center gap-2">
                    Register as Visitor
                    <HiOutlineArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
                <Link 
                  to="/book-stall"
                  className="px-8 py-4 rounded-xl border-2 border-gray-300 bg-white text-gray-900 font-semibold text-base hover:border-gray-400 hover:bg-gray-50 transition-all duration-300 shadow-soft hover:shadow-medium transform hover:-translate-y-0.5"
                >
                  Book Your Stall
                </Link>
              </div>
              <div className="mt-12 bg-white/60 backdrop-blur-sm rounded-2xl p-8 border border-gray-200/50 shadow-soft">
                <p className="text-base font-semibold mb-3 text-gray-900">For inquiries:</p>
                <p className="text-lg flex flex-wrap items-center justify-center gap-3 text-gray-700">
                  <a href="tel:+919346407359" className="hover:text-blue-600 transition-colors font-medium flex items-center gap-2">
                    <HiOutlinePhone className="h-5 w-5" />
                    +91-9346407359
                  </a>
                  <span className="text-gray-400">|</span>
                  <a href="mailto:ettechx@ettechx.com" className="hover:text-blue-600 transition-colors font-medium flex items-center gap-2">
                    <HiOutlineMail className="h-5 w-5" />
                    ettechx@ettechx.com
                  </a>
                </p>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    );
  };
  
  export default Home;
