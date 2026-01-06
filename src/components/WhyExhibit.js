import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiOutlineUsers, HiOutlineTrendingUp, HiOutlineGlobeAlt, HiOutlinePresentationChartLine } from 'react-icons/hi';

const WhyExhibit = () => {
  return (
    <div className="bg-white pt-20 relative min-h-screen">
      {/* Hero Section */}
      <section className="relative py-24 overflow-hidden">
        {/* Background gradient effects - Enhanced */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div 
            className="absolute -top-40 -left-40 w-96 h-96 bg-gradient-to-br from-blue-500/25 via-indigo-500/20 to-purple-500/25 rounded-full mix-blend-multiply filter blur-3xl"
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
            className="absolute -bottom-40 left-20 w-96 h-96 bg-gradient-to-br from-amber-500/25 via-orange-500/20 to-yellow-500/25 rounded-full mix-blend-multiply filter blur-3xl"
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
        </div>
        <div className="container mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
          <motion.div 
            className="max-w-4xl mx-auto text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <motion.h1 
              className="text-5xl sm:text-6xl md:text-7xl font-bold mb-8 bg-gradient-to-r from-blue-600 via-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Why Exhibit at ET TECH X?
            </motion.h1>
            <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
              <p>
                ET TECH X stands at the forefront of educational innovation, offering a unique opportunity for exhibitors 
                to showcase their cutting-edge solutions and services to a diverse audience passionate about shaping the 
                future of learning. By exhibiting at ET TECH X, you'll join the brightest minds and most innovative 
                companies in the field, gaining visibility and access to key decision-makers, educators, administrators, 
                and technology enthusiasts.
              </p>
              <p className="text-lg leading-relaxed text-black/90">
                Whether you're a product and service provider, director, CEO, HR professional, or educator, our event 
                offers a prime opportunity to stay ahead of the curve in the rapidly evolving education and training 
                technologies sector.
              </p>
              <p className="text-lg leading-relaxed text-black/90">
                With hands-on demonstrations, insightful panel discussions, and networking opportunities with industry 
                leaders, exhibitors can showcase their products and services to a highly engaged audience seeking 
                innovative solutions to enhance learning outcomes. Whether you're looking to launch new products, build 
                brand awareness, or establish strategic partnerships, ET TECH X provides the perfect platform to showcase 
                your offerings and make meaningful connections in the education industry.
              </p>
              <p className="text-lg font-semibold text-black/90">
                Join us on our mission to unlock the full potential of every learner and build a brighter future through 
                education. Exhibit at ET TECH X and be part of shaping the future of learning, one breakthrough at a time. 
                Welcome to ET TECH X, welcome to the future of education.
              </p>
            </div>
            <Link 
              to="/contact"
              className="inline-block px-8 py-4 bg-black text-white font-medium text-base rounded-xl hover:bg-gray-800 transition-all duration-200"
            >
              Book Your Stall
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Key Benefits */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6 sm:px-8 lg:px-12">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl sm:text-5xl font-bold mb-16 text-center text-black">
              Unparalleled Opportunities for Exhibitors
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="bg-white border border-gray-200 rounded-2xl p-10 hover:border-gray-300 transition-all duration-200"
              >
                <div className="w-14 h-14 rounded-xl bg-black flex items-center justify-center mb-6">
                  <HiOutlineUsers className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-black">
                  Massive Audience Reach
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Connect directly with over 25,000 attendees including:
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-blue-600 mr-2 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-600 dark:text-gray-400">3,500+ academicians and educators</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-blue-600 mr-2 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-600 dark:text-gray-400">School administrators and decision-makers</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-blue-600 mr-2 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-600 dark:text-gray-400">EdTech entrepreneurs and innovators</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-blue-600 mr-2 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-600 dark:text-gray-400">Government officials and policy makers</span>
                  </li>
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="bg-white border border-gray-200 rounded-2xl p-10 hover:border-gray-300 transition-all duration-200"
              >
                <div className="w-14 h-14 rounded-xl bg-black flex items-center justify-center mb-6">
                  <HiOutlineTrendingUp className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-black">
                  Brand Visibility & Recognition
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Maximize your brand exposure through:
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-purple-600 mr-2 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-600 dark:text-gray-400">Prime exhibition space at HITEX Centre</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-purple-600 mr-2 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-600 dark:text-gray-400">Listing in official show directory</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-purple-600 mr-2 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-600 dark:text-gray-400">Digital and social media promotion</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-purple-600 mr-2 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-600 dark:text-gray-400">Pre-event and post-event marketing</span>
                  </li>
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="bg-white border border-gray-200 rounded-2xl p-10 hover:border-gray-300 transition-all duration-200"
              >
                <div className="w-14 h-14 rounded-xl bg-black flex items-center justify-center mb-6">
                  <HiOutlineGlobeAlt className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-black">
                  Media & International Exposure
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Gain unprecedented media coverage:
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-green-600 mr-2 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-600 dark:text-gray-400">200+ journalists from 15+ nationalities</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-green-600 mr-2 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-600 dark:text-gray-400">National and international press coverage</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-green-600 mr-2 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-600 dark:text-gray-400">Featured in post-show reports</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-green-600 mr-2 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-600 dark:text-gray-400">Industry publication features</span>
                  </li>
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="bg-white border border-gray-200 rounded-2xl p-10 hover:border-gray-300 transition-all duration-200"
              >
                <div className="w-14 h-14 rounded-xl bg-black flex items-center justify-center mb-6">
                  <HiOutlinePresentationChartLine className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-black">
                  Business Growth & Partnerships
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Generate quality leads and partnerships:
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-amber-600 mr-2 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-600 dark:text-gray-400">Direct access to qualified buyers</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-amber-600 mr-2 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-600 dark:text-gray-400">Networking with 500+ investors and VCs</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-amber-600 mr-2 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-600 dark:text-gray-400">Partnership opportunities with 1,000+ exhibitors</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-amber-600 mr-2 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-600 dark:text-gray-400">Distribution and dealer connections</span>
                  </li>
                </ul>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Exhibitor's Profile */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 sm:px-8 lg:px-12">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-black">
                Exhibitor's Profile
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Diverse range of educational solutions and services
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {[
                { name: "Art & Crafts", icon: "🎨" },
                { name: "Music", icon: "🎵" },
                { name: "Uniforms", icon: "👔" },
                { name: "STEAM", icon: "🔬" },
                { name: "Language Learning", icon: "🗣️" },
                { name: "Design and Stationary", icon: "✏️" },
                { name: "Certification & Licensing", icon: "📜" },
                { name: "Security & Safety Devices", icon: "🔒" },
                { name: "Educational Tour Organizer", icon: "🚌" },
                { name: "Furniture / Design Solutions", icon: "🪑" },
                { name: "Artificial Intelligence & IOT", icon: "🤖" },
                { name: "Sports, Fitness and Wellbeing", icon: "⚽" },
                { name: "Books / Magazines / Publishers / E-Publishers", icon: "📚" },
                { name: "EdTech – Coding, Digital, AR – VR, AI", icon: "💻" },
                { name: "Associations / Government Bodies", icon: "🏛️" },
                { name: "Educational Toys, Games & Playground Equipment", icon: "🎮" },
                { name: "Hardware – 3D Printers, AV, Multimedia Technology", icon: "🖨️" },
                { name: "Educational Lab Equipments", icon: "🧪" },
                { name: "Vocational Equipment & Resources", icon: "🔧" },
                { name: "Interactive Boards / Touch Panels", icon: "📱" },
                { name: "Didactics System & Pneumatics", icon: "⚙️" },
                { name: "Educational Loan & Financial Services", icon: "💰" },
                { name: "Online / e-Learning / Resources", icon: "🌐" },
                { name: "School Management Tools / Training / Finance / Recruitment / Transport", icon: "📊" }
              ].map((category, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: index * 0.02 }}
                  className="bg-white border border-gray-200 rounded-xl p-6 hover:border-gray-300 transition-all duration-200"
                >
                  <div className="flex flex-col items-center text-center">
                    <div className="text-4xl mb-3">
                      {category.icon}
                    </div>
                    <h3 className="text-sm font-semibold text-black leading-tight">
                      {category.name}
                    </h3>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Exhibition Options */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6 sm:px-8 lg:px-12">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-16 text-center text-black">
              Multiple Ways to Exhibit
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white border border-gray-200 rounded-2xl p-10 hover:border-gray-300 transition-all duration-200">
                <h3 className="text-2xl font-bold mb-4 text-black">Physical Exhibition</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Set up your booth at HITEX Exhibition Centre with:
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <span className="text-black mr-3 font-bold">•</span>
                    <span className="text-gray-600">Customizable booth sizes</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-black mr-3 font-bold">•</span>
                    <span className="text-gray-600">Premium and standard locations</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-black mr-3 font-bold">•</span>
                    <span className="text-gray-600">Setup and infrastructure support</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-black mr-3 font-bold">•</span>
                    <span className="text-gray-600">Product demonstration spaces</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white border border-gray-200 rounded-2xl p-10 hover:border-gray-300 transition-all duration-200">
                <h3 className="text-2xl font-bold mb-4 text-black">Digital/Virtual Exhibition</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Showcase your solutions digitally with:
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <span className="text-black mr-3 font-bold">•</span>
                    <span className="text-gray-600">Virtual booth presence</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-black mr-3 font-bold">•</span>
                    <span className="text-gray-600">Online product catalogs</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-black mr-3 font-bold">•</span>
                    <span className="text-gray-600">Video demonstrations</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-black mr-3 font-bold">•</span>
                    <span className="text-gray-600">Live chat with attendees</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white border border-gray-200 rounded-2xl p-10 hover:border-gray-300 transition-all duration-200 md:col-span-2">
                <h3 className="text-2xl font-bold mb-4 text-black">Sponsorship Opportunities</h3>
                <p className="text-gray-600 mb-8 leading-relaxed">
                  Maximize your brand visibility through strategic sponsorships:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="border border-gray-200 rounded-xl p-6 hover:border-gray-300 transition-all duration-200">
                    <h4 className="font-bold text-black mb-2">Gold Partner</h4>
                    <p className="text-sm text-gray-600 leading-relaxed">Premium branding and booth placement</p>
                  </div>
                  <div className="border border-gray-200 rounded-xl p-6 hover:border-gray-300 transition-all duration-200">
                    <h4 className="font-bold text-black mb-2">Silver Partner</h4>
                    <p className="text-sm text-gray-600 leading-relaxed">Enhanced visibility and recognition</p>
                  </div>
                  <div className="border border-gray-200 rounded-xl p-6 hover:border-gray-300 transition-all duration-200">
                    <h4 className="font-bold text-black mb-2">Zone Sponsor</h4>
                    <p className="text-sm text-gray-600 leading-relaxed">Exclusive zone branding rights</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 sm:px-8 lg:px-12">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl sm:text-5xl font-bold text-black mb-8">
              Ready to Showcase Your Solutions?
            </h2>
            <p className="text-xl text-gray-600 mb-10 leading-relaxed">
              Book your stall today and be part of India's premier educational technology expo
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link 
                to="/contact"
                className="px-8 py-4 bg-black text-white font-medium text-base rounded-xl hover:bg-gray-800 transition-all duration-200"
              >
                Book Your Stall
              </Link>
              <a 
                href="tel:+919346407359"
                className="px-8 py-4 bg-transparent border-2 border-black text-black font-medium text-base rounded-xl hover:bg-gray-50 transition-all duration-200"
              >
                Call +91-9346407359
              </a>
            </div>
            <div className="mt-10 text-gray-600">
              <p className="text-base">
                Email: <a href="mailto:sachin@ettechx.com" className="hover:text-black font-medium transition-colors">sachin@ettechx.com</a>
                <span className="mx-2">|</span>
                <a href="mailto:pallav@ettechx.com" className="hover:text-black font-medium transition-colors">pallav@ettechx.com</a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default WhyExhibit;

