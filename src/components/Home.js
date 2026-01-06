import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  HiOutlineLightningBolt,
  HiOutlineAcademicCap,
  HiOutlineUserGroup,
  HiOutlineTrendingUp,
  HiOutlinePresentationChartLine,
  HiOutlineSparkles
} from 'react-icons/hi';

const Home = () => {
    const [isVisible, setIsVisible] = useState(false);
    
    useEffect(() => {
      setIsVisible(true);
    }, []);
  
    return (
      <div className="bg-white">
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center pt-20">
          <div className="container mx-auto px-6 sm:px-8 lg:px-12 py-20">
            <motion.div 
              className="max-w-4xl mx-auto text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 20 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div className="mb-8">
                <span className="inline-block px-4 py-2 bg-gray-100 text-gray-900 rounded-full text-sm font-medium mb-8">
                  11 - 12 - 13 December 2025
                </span>
                <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight mb-8 leading-tight">
                  <span className="block text-black">
                    Discover India's Leading Summit
                  </span>
                  <span className="block text-4xl sm:text-5xl md:text-6xl mt-4 text-gray-600 font-normal">
                    on Educational Equipment & Solutions
                  </span>
                </h1>
              </div>
              <p className="text-xl sm:text-2xl text-gray-900 font-medium mb-4">
                HITEX Exhibition Centre, Hyderabad
              </p>
              <p className="text-lg text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
                This is where Business meets Innovation - Connecting StartUps, Educational and Technology Leaders, Corporations and Investors
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Link 
                  to="/visitor-registration"
                  className="px-8 py-4 rounded-xl bg-black text-white font-medium text-base hover:bg-gray-800 transition-all duration-200"
                >
                  Visitor Registration
                </Link>
                <Link 
                  to="/book-stall"
                  className="px-8 py-4 rounded-xl bg-black text-white font-medium text-base hover:bg-gray-800 transition-all duration-200"
                >
                  Book A Stall
                </Link>
                <Link 
                  to="/school-nomination"
                  className="px-8 py-4 rounded-xl border-2 border-black text-black font-medium text-base hover:bg-gray-50 transition-all duration-200"
                >
                  School Nomination
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Statistics Section */}
        <section className="bg-gray-50 py-24">
          <div className="container mx-auto px-6 sm:px-8 lg:px-12">
            <div className="max-w-3xl mx-auto text-center mb-20">
              <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-black">Our Statistics</h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                ET TECH X stands as the premier hub for educational innovation, boasting an expansive network of over 8,000 trade professionals.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-12">
              <motion.div 
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <div className="text-5xl md:text-6xl font-bold text-black mb-3">25000+</div>
                <div className="text-sm uppercase tracking-wider text-gray-500 font-medium">ATTENDEES</div>
              </motion.div>
              
              <motion.div 
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <div className="text-5xl md:text-6xl font-bold text-black mb-3">45+</div>
                <div className="text-sm uppercase tracking-wider text-gray-500 font-medium">PARTICIPANT CITIES</div>
              </motion.div>
              
              <motion.div 
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <div className="text-5xl md:text-6xl font-bold text-black mb-3">3500+</div>
                <div className="text-sm uppercase tracking-wider text-gray-500 font-medium">ACADEMICIANS</div>
              </motion.div>
              
              <motion.div 
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <div className="text-5xl md:text-6xl font-bold text-black mb-3">1000+</div>
                <div className="text-sm uppercase tracking-wider text-gray-500 font-medium">EXHIBITORS</div>
              </motion.div>
              
              <motion.div 
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
              >
                <div className="text-5xl md:text-6xl font-bold text-black mb-3">1800+</div>
                <div className="text-sm uppercase tracking-wider text-gray-500 font-medium">BRANDS</div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Event Highlights Section */}
        <section className="bg-white py-24">
          <div className="container mx-auto px-6 sm:px-8 lg:px-12">
            <div className="max-w-3xl mx-auto text-center mb-20">
              <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-black">Building the Future of Education</h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Join us for an unforgettable experience with cutting-edge innovations, networking opportunities, and business connections.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {/* Feature Card 1 */}
              <motion.div 
                className="bg-white border border-gray-200 rounded-2xl p-10 hover:border-gray-300 transition-all duration-200"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <div className="w-14 h-14 rounded-xl bg-black flex items-center justify-center mb-6">
                  <HiOutlineLightningBolt className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-4 text-black">LEAD THE FUTURE</h3>
                <p className="text-gray-600 leading-relaxed">
                  Plunge into the latest tech trends, test the newest in AI, cyber security, metaverse and more. Meet the world's leading hardware and software developers.
                </p>
              </motion.div>

              {/* Feature Card 2 */}
              <motion.div 
                className="bg-white border border-gray-200 rounded-2xl p-10 hover:border-gray-300 transition-all duration-200"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <div className="w-14 h-14 rounded-xl bg-black flex items-center justify-center mb-6">
                  <HiOutlineSparkles className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-4 text-black">STARTUP PARADISE</h3>
                <p className="text-gray-600 leading-relaxed">
                  Meet 50+ startups (from early-stage to unicorns) and 500+ Investors (from VC's, Investment Funds and Angels).
                </p>
              </motion.div>

              {/* Feature Card 3 */}
              <motion.div 
                className="bg-white border border-gray-200 rounded-2xl p-10 hover:border-gray-300 transition-all duration-200"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <div className="w-14 h-14 rounded-xl bg-black flex items-center justify-center mb-6">
                  <HiOutlineTrendingUp className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-4 text-black">GET BUSINESS DONE</h3>
                <p className="text-gray-600 leading-relaxed">
                  Network with the trailblazers and game-changers leading the future of technology. Get inspired, share ideas, and meet your next business partner.
                </p>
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
                className="bg-white border border-gray-200 rounded-2xl p-10 hover:border-gray-300 transition-all duration-200"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <h3 className="text-2xl font-bold mb-4 text-black">EXHIBIT AT ET TECH X 2025</h3>
                <p className="text-gray-600 mb-8 leading-relaxed">
                  Showcase, digitally or in-person, your innovations, solutions and open innovation initiatives. Sponsor and add your brand to an incredible zone. There's many ways to get involved!
                </p>
                <Link 
                  to="/why-exhibit"
                  className="inline-block px-6 py-3 bg-black text-white font-medium rounded-xl hover:bg-gray-800 transition-all duration-200"
                >
                  Learn More
                </Link>
              </motion.div>

              <motion.div 
                className="bg-white border border-gray-200 rounded-2xl p-10 hover:border-gray-300 transition-all duration-200"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <h3 className="text-2xl font-bold mb-4 text-black">Partner at ET TECH X 2025</h3>
                <p className="text-gray-600 mb-8 leading-relaxed">
                  Each year 200+ journalists, representing over 15 nationalities, attend ET TECH X Expo to share news of top-level speakers and immersive innovations to the rest of the world.
                </p>
                <Link 
                  to="/contact"
                  className="inline-block px-6 py-3 bg-black text-white font-medium rounded-xl hover:bg-gray-800 transition-all duration-200"
                >
                  Partner With Us
                </Link>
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
              <Link to="/conference" className="bg-white border border-gray-200 rounded-2xl p-8 hover:border-gray-300 transition-all duration-200">
                <div className="flex items-center mb-4">
                  <HiOutlinePresentationChartLine className="h-7 w-7 text-black mr-3" />
                  <h3 className="text-xl font-bold text-black">Conference</h3>
                </div>
                <p className="text-gray-600 leading-relaxed">Join industry leaders in thought-provoking discussions</p>
              </Link>

              <Link to="/workshops" className="bg-white border border-gray-200 rounded-2xl p-8 hover:border-gray-300 transition-all duration-200">
                <div className="flex items-center mb-4">
                  <HiOutlineUserGroup className="h-7 w-7 text-black mr-3" />
                  <h3 className="text-xl font-bold text-black">Workshops</h3>
                </div>
                <p className="text-gray-600 leading-relaxed">Hands-on learning experiences with experts</p>
              </Link>

              <Link to="/exhibition" className="bg-white border border-gray-200 rounded-2xl p-8 hover:border-gray-300 transition-all duration-200">
                <div className="flex items-center mb-4">
                  <HiOutlineAcademicCap className="h-7 w-7 text-black mr-3" />
                  <h3 className="text-xl font-bold text-black">Exhibition</h3>
                </div>
                <p className="text-gray-600 leading-relaxed">Explore cutting-edge educational solutions</p>
              </Link>

              <Link to="/awards" className="bg-white border border-gray-200 rounded-2xl p-8 hover:border-gray-300 transition-all duration-200">
                <div className="flex items-center mb-4">
                  <HiOutlineSparkles className="h-7 w-7 text-black mr-3" />
                  <h3 className="text-xl font-bold text-black">Awards</h3>
                </div>
                <p className="text-gray-600 leading-relaxed">Recognizing excellence in education technology</p>
              </Link>

              <Link to="/speakers" className="bg-white border border-gray-200 rounded-2xl p-8 hover:border-gray-300 transition-all duration-200">
                <div className="flex items-center mb-4">
                  <HiOutlineUserGroup className="h-7 w-7 text-black mr-3" />
                  <h3 className="text-xl font-bold text-black">Speakers</h3>
                </div>
                <p className="text-gray-600 leading-relaxed">Learn from renowned education leaders</p>
              </Link>

              <Link to="/delegates" className="bg-white border border-gray-200 rounded-2xl p-8 hover:border-gray-300 transition-all duration-200">
                <div className="flex items-center mb-4">
                  <HiOutlineAcademicCap className="h-7 w-7 text-black mr-3" />
                  <h3 className="text-xl font-bold text-black">Visitors/Delegates</h3>
                </div>
                <p className="text-gray-600 leading-relaxed">Register as a visitor or delegate</p>
              </Link>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-gray-50">
          <div className="container mx-auto px-6 sm:px-8 lg:px-12">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-4xl sm:text-5xl font-bold text-black mb-6">
                Ready to Join ET TECH X 2025?
              </h2>
              <p className="text-xl text-gray-600 mb-10 leading-relaxed">
                Be part of India's premier educational technology expo. Connect with 25,000+ attendees, 1000+ exhibitors, and industry leaders.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Link 
                  to="/visitor-registration"
                  className="px-8 py-4 rounded-xl bg-black text-white font-medium text-base hover:bg-gray-800 transition-all duration-200"
                >
                  Register as Visitor
                </Link>
                <Link 
                  to="/book-stall"
                  className="px-8 py-4 rounded-xl border-2 border-black text-black font-medium text-base hover:bg-gray-50 transition-all duration-200"
                >
                  Book Your Stall
                </Link>
              </div>
              <div className="mt-12 text-gray-600">
                <p className="text-base font-medium mb-2">For inquiries:</p>
                <p className="text-lg">
                  <a href="tel:+919346407359" className="hover:text-black transition-colors">+91-9346407359</a>
                  <span className="mx-2">|</span>
                  <a href="mailto:ettechx@ettechx.com" className="hover:text-black transition-colors">ettechx@ettechx.com</a>
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  };
  
  export default Home;
