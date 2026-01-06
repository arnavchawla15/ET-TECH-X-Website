import React from 'react';
import { motion } from 'framer-motion';
import { HiOutlinePlay } from 'react-icons/hi';

const Glimpse = () => {
  // Sample data for previous events - replace with actual images
  const eventHighlights = [
    { id: 1, title: "Opening Ceremony 2024", image: "https://via.placeholder.com/400x300/4F46E5/FFFFFF?text=Opening+Ceremony" },
    { id: 2, title: "Exhibition Floor", image: "https://via.placeholder.com/400x300/7C3AED/FFFFFF?text=Exhibition+Floor" },
    { id: 3, title: "Keynote Speakers", image: "https://via.placeholder.com/400x300/EC4899/FFFFFF?text=Keynote+Speakers" },
    { id: 4, title: "Networking Sessions", image: "https://via.placeholder.com/400x300/10B981/FFFFFF?text=Networking" },
    { id: 5, title: "Product Demonstrations", image: "https://via.placeholder.com/400x300/F59E0B/FFFFFF?text=Demonstrations" },
    { id: 6, title: "Awards Ceremony", image: "https://via.placeholder.com/400x300/3B82F6/FFFFFF?text=Awards" },
    { id: 7, title: "Workshop Sessions", image: "https://via.placeholder.com/400x300/8B5CF6/FFFFFF?text=Workshops" },
    { id: 8, title: "Panel Discussions", image: "https://via.placeholder.com/400x300/EF4444/FFFFFF?text=Panel+Discussions" },
    { id: 9, title: "Startup Pitch", image: "https://via.placeholder.com/400x300/14B8A6/FFFFFF?text=Startup+Pitch" },
    { id: 10, title: "Tech Showcase", image: "https://via.placeholder.com/400x300/F97316/FFFFFF?text=Tech+Showcase" },
    { id: 11, title: "Attendee Engagement", image: "https://via.placeholder.com/400x300/06B6D4/FFFFFF?text=Engagement" },
    { id: 12, title: "Closing Note", image: "https://via.placeholder.com/400x300/A855F7/FFFFFF?text=Closing+Note" },
  ];

  const videoHighlights = [
    { id: 1, title: "ET TECH X 2024 Highlights", thumbnail: "https://via.placeholder.com/600x400/4F46E5/FFFFFF?text=2024+Highlights" },
    { id: 2, title: "Testimonials from Exhibitors", thumbnail: "https://via.placeholder.com/600x400/7C3AED/FFFFFF?text=Exhibitor+Testimonials" },
    { id: 3, title: "Attendee Experiences", thumbnail: "https://via.placeholder.com/600x400/EC4899/FFFFFF?text=Attendee+Experiences" },
  ];

  return (
    <div className="bg-white pt-20 relative min-h-screen">
      {/* Hero Section */}
      <section className="relative py-24 overflow-hidden">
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
              Event Glimpses
            </motion.h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Relive the highlights and memorable moments from ET TECH X
            </p>
          </motion.div>
        </div>
      </section>

      {/* Video Highlights */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6 sm:px-8 lg:px-12">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold mb-16 text-center text-black">
              Video Highlights
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {videoHighlights.map((video, index) => (
                <motion.div
                  key={video.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative group cursor-pointer rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
                >
                  <img 
                    src={video.thumbnail} 
                    alt={video.title}
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-60 transition-all duration-300 flex items-center justify-center">
                    <div className="bg-white rounded-full p-4 transform group-hover:scale-110 transition-transform duration-300">
                      <HiOutlinePlay className="h-8 w-8 text-blue-600" />
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-6">
                    <h3 className="text-xl font-bold text-white">{video.title}</h3>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Photo Gallery */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 sm:px-8 lg:px-12">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold mb-16 text-center text-black">
              Photo Gallery
            </h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {eventHighlights.map((photo, index) => (
                <motion.div
                  key={photo.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="relative group cursor-pointer rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
                >
                  <img 
                    src={photo.image} 
                    alt={photo.title}
                    className="w-full h-64 object-cover transform group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                    <div className="p-4 w-full">
                      <h3 className="text-white font-semibold text-sm">{photo.title}</h3>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* View More Button */}
            <div className="mt-16 text-center">
              <button className="px-8 py-4 bg-black text-white font-medium rounded-xl hover:bg-gray-800 transition-all duration-200">
                View Full Gallery
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Event Statistics from Previous Year */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6 sm:px-8 lg:px-12">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold mb-16 text-center text-black">
              ET TECH X 2024 by Numbers
            </h2>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <motion.div 
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <div className="bg-blue-100 dark:bg-blue-900/30 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl font-bold text-blue-600">25K+</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Attendees</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">From across India</p>
              </motion.div>

              <motion.div 
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <div className="bg-purple-100 dark:bg-purple-900/30 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl font-bold text-purple-600">1000+</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Exhibitors</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Leading brands</p>
              </motion.div>

              <motion.div 
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <div className="bg-pink-100 dark:bg-pink-900/30 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl font-bold text-pink-600">45+</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Cities</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Nationwide reach</p>
              </motion.div>

              <motion.div 
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <div className="bg-green-100 dark:bg-green-900/30 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl font-bold text-green-600">200+</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Media</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Global coverage</p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials from Previous Events */}
      <section className="py-16 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold mb-12 text-center text-gray-900 dark:text-white">
              What Attendees Say
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <motion.div 
                className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-lg"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <div className="text-blue-600 text-4xl mb-4">"</div>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  ET TECH X provided an excellent platform for networking and discovering innovative educational solutions. Highly recommended!
                </p>
                <div className="flex items-center">
                  <div className="bg-blue-100 dark:bg-blue-900/30 w-12 h-12 rounded-full flex items-center justify-center mr-3">
                    <span className="text-blue-600 font-bold">SP</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">Suresh Patel</h4>
                    <p className="text-sm text-gray-500 dark:text-gray-400">School Principal</p>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-lg"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <div className="text-purple-600 text-4xl mb-4">"</div>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  The quality of exhibitors and the insights from speakers made this event invaluable for our EdTech business.
                </p>
                <div className="flex items-center">
                  <div className="bg-purple-100 dark:bg-purple-900/30 w-12 h-12 rounded-full flex items-center justify-center mr-3">
                    <span className="text-purple-600 font-bold">PK</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">Priya Krishnan</h4>
                    <p className="text-sm text-gray-500 dark:text-gray-400">EdTech Founder</p>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-lg"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <div className="text-pink-600 text-4xl mb-4">"</div>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  A fantastic opportunity to see the latest innovations in educational technology all under one roof.
                </p>
                <div className="flex items-center">
                  <div className="bg-pink-100 dark:bg-pink-900/30 w-12 h-12 rounded-full flex items-center justify-center mr-3">
                    <span className="text-pink-600 font-bold">RV</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">Rajesh Verma</h4>
                    <p className="text-sm text-gray-500 dark:text-gray-400">University Dean</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA for Next Event */}
      <section className="py-24 bg-black">
        <div className="container mx-auto px-6 sm:px-8 lg:px-12">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-8">
              Be Part of ET TECH X 2025
            </h2>
            <p className="text-xl text-gray-300 mb-10 leading-relaxed">
              Don't miss the next edition. Register now to experience it yourself!
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button className="px-8 py-4 bg-white text-black font-medium text-base rounded-xl hover:bg-gray-100 transition-all duration-200">
                Register Now
              </button>
              <button className="px-8 py-4 bg-transparent border-2 border-white text-white font-medium text-base rounded-xl hover:bg-white hover:text-black transition-all duration-200">
                Download Brochure
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Glimpse;

