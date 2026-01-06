import React from "react";
import { motion } from "framer-motion";
import { HiOutlineLightningBolt, HiOutlineAcademicCap, HiOutlineTrendingUp, HiOutlineUserGroup } from "react-icons/hi";

export default function About() {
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
            className="absolute -bottom-40 left-20 w-96 h-96 bg-gradient-to-br from-emerald-500/25 via-teal-500/20 to-cyan-500/25 rounded-full mix-blend-multiply filter blur-3xl"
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
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ 
              duration: 0.7,
              type: "spring",
              stiffness: 80
            }}
          >
            <motion.h1 
              className="text-5xl sm:text-6xl md:text-7xl font-bold mb-8 bg-gradient-to-r from-blue-600 via-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              About ET TECH X
            </motion.h1>
            <motion.p 
              className="text-xl text-gray-600 leading-relaxed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              The forefront of educational innovation and the ultimate destination for shaping the future of learning
            </motion.p>
          </motion.div>
        </div>
      </section>
      
      {/* Main Welcome Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6 sm:px-8 lg:px-12">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ 
                duration: 0.7, 
                delay: 0.1,
                type: "spring",
                stiffness: 100
              }}
            >
              <h2 className="text-4xl font-bold mb-10 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                Welcome to ET TECH X
              </h2>
              <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
                <p>
                  Welcome to ET TECH X, the forefront of educational innovation and the ultimate destination for those 
                  passionate about shaping the future of learning. At ET TECH X, we are dedicated to revolutionizing 
                  the way knowledge is acquired, shared, and experienced through a <strong className="text-black">Mega Expo</strong>, 
                  <strong className="text-black"> Stellar Conferences</strong>, <strong className="text-black">Exciting Workshops</strong> and 
                  <strong className="text-black"> Glittering Award ceremonies</strong>.
                </p>
                <p>
                  As pioneers in educational research, training resources, as well as the edtech industry, we are 
                  committed to providing a platform that showcases cutting-edge solutions, fosters collaboration, and 
                  inspires educators and learners alike.
                </p>
                <p>
                  ET TECH X brings together the brightest minds and most innovative companies in the field, offering a 
                  dynamic space where ideas are shared, partnerships are forged, and the possibilities of technology-enhanced 
                  education are explored. This platform is powered by <strong className="text-black">Edu Expo Global Private Limited</strong>, 
                  a company by Brainfeed Magazine and SD Promo Media, ensuring a wealth of expertise and resources 
                  dedicated to advancing education.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 sm:px-8 lg:px-12">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-black">
                Our Mission
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                To unlock the full potential of every learner and build a brighter future through education.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <motion.div
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ 
                  duration: 0.6, 
                  delay: 0.3,
                  type: "spring",
                  stiffness: 100
                }}
                className="bg-gradient-to-br from-white via-blue-50/30 to-indigo-50/30 border border-blue-200/50 rounded-2xl p-10 text-center hover:border-blue-400 transition-all duration-300 relative overflow-hidden group"
                whileHover={{ y: -8, scale: 1.02 }}
              >
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-r from-blue-600/0 via-indigo-600/10 to-purple-600/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                ></motion.div>
                <motion.div 
                  className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center mx-auto mb-6 shadow-medium relative z-10"
                  whileHover={{ scale: 1.15, rotate: [0, -5, 5, 0] }}
                  transition={{ duration: 0.4 }}
                >
                  <HiOutlineAcademicCap className="h-7 w-7 text-white" />
                </motion.div>
                <h3 className="text-xl font-bold mb-4 bg-gradient-to-r from-blue-700 to-indigo-700 bg-clip-text text-transparent relative z-10">For Teachers</h3>
                <p className="text-gray-600 leading-relaxed">
                  Looking to engage your students in new and exciting ways with innovative teaching tools and resources.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ 
                  duration: 0.6, 
                  delay: 0.4,
                  type: "spring",
                  stiffness: 100
                }}
                className="bg-gradient-to-br from-white via-purple-50/30 to-pink-50/30 border border-purple-200/50 rounded-2xl p-10 text-center hover:border-purple-400 transition-all duration-300 relative overflow-hidden group"
                whileHover={{ y: -8, scale: 1.02 }}
              >
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-r from-purple-600/0 via-pink-600/10 to-rose-600/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                ></motion.div>
                <motion.div 
                  className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-600 via-pink-600 to-rose-600 flex items-center justify-center mx-auto mb-6 shadow-medium relative z-10"
                  whileHover={{ scale: 1.15, rotate: [0, -5, 5, 0] }}
                  transition={{ duration: 0.4 }}
                >
                  <HiOutlineTrendingUp className="h-7 w-7 text-white" />
                </motion.div>
                <h3 className="text-xl font-bold mb-4 bg-gradient-to-r from-purple-700 to-pink-700 bg-clip-text text-transparent relative z-10">For Administrators</h3>
                <p className="text-gray-600 leading-relaxed">
                  School administrators seeking to enhance learning outcomes with cutting-edge educational solutions.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ 
                  duration: 0.6, 
                  delay: 0.5,
                  type: "spring",
                  stiffness: 100
                }}
                className="bg-gradient-to-br from-white via-emerald-50/30 to-teal-50/30 border border-emerald-200/50 rounded-2xl p-10 text-center hover:border-emerald-400 transition-all duration-300 relative overflow-hidden group"
                whileHover={{ y: -8, scale: 1.02 }}
              >
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-r from-emerald-600/0 via-teal-600/10 to-cyan-600/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                ></motion.div>
                <motion.div 
                  className="w-14 h-14 rounded-xl bg-gradient-to-br from-emerald-600 via-teal-600 to-cyan-600 flex items-center justify-center mx-auto mb-6 shadow-medium relative z-10"
                  whileHover={{ scale: 1.15, rotate: [0, -5, 5, 0] }}
                  transition={{ duration: 0.4 }}
                >
                  <HiOutlineUserGroup className="h-7 w-7 text-white" />
                </motion.div>
                <h3 className="text-xl font-bold mb-4 bg-gradient-to-r from-emerald-700 to-teal-700 bg-clip-text text-transparent relative z-10">For Learners</h3>
                <p className="text-gray-600 leading-relaxed">
                  Individuals eager to expand their knowledge horizons with tools, resources, and expertise.
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* What We Offer */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold mb-12 text-center text-gray-900 dark:text-white">
              What We Offer
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-xl p-6 text-center"
              >
                <div className="bg-blue-600 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                  <HiOutlineLightningBolt className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">Mega Expo</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  Showcasing 1,000+ exhibitors and 1,800+ brands with cutting-edge educational solutions
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 rounded-xl p-6 text-center"
              >
                <div className="bg-purple-600 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                  <HiOutlineAcademicCap className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">Stellar Conferences</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  Featuring renowned speakers and thought leaders sharing insights on educational innovation
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="bg-gradient-to-br from-pink-50 to-pink-100 dark:from-pink-900/20 dark:to-pink-800/20 rounded-xl p-6 text-center"
              >
                <div className="bg-pink-600 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                  <HiOutlineUserGroup className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">Exciting Workshops</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  Hands-on learning experiences with practical takeaways for immediate implementation
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-xl p-6 text-center"
              >
                <div className="bg-green-600 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                  <HiOutlineLightningBolt className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">Award Ceremonies</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  Recognizing excellence and innovation in educational technology and leadership
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Company Information - Edu Expo Global */}
      <section className="py-16 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-white dark:bg-gray-900 rounded-2xl p-8 md:p-12 shadow-xl mb-12"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
                <div className="md:col-span-1">
                  <div className="bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 rounded-xl p-8 flex items-center justify-center h-48">
                    <div className="text-center">
                      <div className="text-4xl font-bold text-blue-600 mb-2">EDU EXPO</div>
                      <div className="text-2xl font-semibold text-purple-600">GLOBAL</div>
                    </div>
                  </div>
                </div>
                <div className="md:col-span-2">
                  <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">
                    Edu Expo Global Private Limited
                  </h2>
                  <p className="text-lg text-gray-600 dark:text-gray-400 mb-4">
                    Edu Expo Global Private Limited is a pioneering company dedicated to promoting excellence in 
                    education through innovative solutions and platforms. We unite key figures in Education Technology 
                    to create transformative experiences.
                  </p>
                  <p className="text-lg text-gray-600 dark:text-gray-400">
                    Born out of the 5-year long association between <strong className="text-gray-900 dark:text-white">Kakani Edu Media Pvt Ltd 
                    (Brainfeed Magazine)</strong> and <strong className="text-gray-900 dark:text-white">S D Promo Media Private Limited</strong>, 
                    we bring together decades of expertise in educational publishing and expo management.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Partner Companies */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Brainfeed Magazine */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="bg-white dark:bg-gray-900 rounded-xl p-8 shadow-lg"
              >
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-lg p-6 mb-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600 mb-1">BRAINFEED</div>
                    <div className="text-lg font-semibold text-indigo-600">MAGAZINE</div>
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Brainfeed Magazine</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Brainfeed Magazine is a very well respected and well-known name in education institutions across India. 
                  They have been doing Edu-leader conferences and Awards for <strong className="text-gray-900 dark:text-white">11 years</strong> now.
                </p>
                <p className="text-gray-600 dark:text-gray-400">
                  Their monthly magazines in the education domain have a readership of almost{" "}
                  <strong className="text-gray-900 dark:text-white">2,00,000 across the country</strong>, making them a trusted 
                  voice in educational excellence.
                </p>
                <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div>
                      <div className="text-3xl font-bold text-blue-600">11+</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">Years of Experience</div>
                    </div>
                    <div>
                      <div className="text-3xl font-bold text-indigo-600">2L+</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">Readership</div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* SD Promo Media */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="bg-white dark:bg-gray-900 rounded-xl p-8 shadow-lg"
              >
                <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-lg p-6 mb-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600 mb-1">SD PROMO</div>
                    <div className="text-lg font-semibold text-pink-600">MEDIA</div>
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
                  S D Promo Media Private Limited
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  S D Promo Media Pvt Ltd is one of <strong className="text-gray-900 dark:text-white">India's leading Expo 
                  organizing company</strong>. Their expertise in organizing a successful Expo is unparalleled.
                </p>
                <p className="text-gray-600 dark:text-gray-400">
                  With more than <strong className="text-gray-900 dark:text-white">12 Expo brands</strong> under their belt, 
                  SDPM is one of India's leading Expo companies, bringing decades of experience in creating world-class 
                  exhibition experiences.
                </p>
                <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div>
                      <div className="text-3xl font-bold text-purple-600">12+</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">Expo Brands</div>
                    </div>
                    <div>
                      <div className="text-3xl font-bold text-pink-600">#1</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">Expo Organizer</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
        </section>

      {/* Closing Statement */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-6 sm:px-8 lg:px-12">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-4xl sm:text-5xl font-bold text-black mb-8">
                Together, Let's Shape the Future of Education
              </h2>
              <p className="text-xl text-gray-600 mb-10 leading-relaxed">
                One breakthrough at a time. Welcome to ET TECH X. Welcome to the future of learning.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <a
                  href="/contact"
                  className="px-8 py-4 bg-black text-white font-medium text-base rounded-xl hover:bg-gray-800 transition-all duration-200"
                >
                  Get in Touch
                </a>
                <a
                  href="/visitor-registration"
                  className="px-8 py-4 bg-transparent border-2 border-black text-black font-medium text-base rounded-xl hover:bg-gray-50 transition-all duration-200"
                >
                  Register Now
                </a>
              </div>
            </motion.div>
          </div>
      </div>
      </section>
    </div>
  );
}
