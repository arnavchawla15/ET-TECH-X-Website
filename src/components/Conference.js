import React from 'react';
import { motion } from 'framer-motion';
import { HiOutlineCalendar, HiOutlineLocationMarker, HiOutlineUserGroup } from 'react-icons/hi';

const Conference = () => {
  return (
    <div className="bg-white pt-20">
      {/* Hero Section */}
      <section className="relative py-24">
        <div className="container mx-auto px-6 sm:px-8 lg:px-12">
          <motion.div 
            className="max-w-4xl mx-auto text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold text-black mb-8">
              ET TECH X Conference 2025
            </h1>
            <p className="text-xl text-gray-600 mb-10 leading-relaxed">
              Join industry leaders, educators, and innovators in shaping the future of education
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-8 text-gray-900">
              <div className="flex items-center">
                <HiOutlineCalendar className="h-6 w-6 mr-3" />
                <span className="font-medium">11-13 December 2025</span>
              </div>
              <div className="flex items-center">
                <HiOutlineLocationMarker className="h-6 w-6 mr-3" />
                <span className="font-medium">HITEX Exhibition Centre, Hyderabad</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Conference Overview */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6 sm:px-8 lg:px-12">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-8 text-black">About the Conference</h2>
            <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
              <p>
                The ET TECH X Conference is a premier gathering of education technology leaders, innovators, and practitioners. 
                Through our dynamic workshops, conferences, and seminars, attendees gain invaluable insights into the latest 
                trends and developments, driving the advancement of the industry forward.
              </p>
              <p>
                Our commitment to providing a space for knowledge exchange and networking opportunities has solidified ET TECH X 
                as the go-to destination for businesses, professionals, and industry leaders alike.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Conference Tracks */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 sm:px-8 lg:px-12">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold mb-16 text-center text-black">Conference Tracks</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-white border border-gray-200 rounded-2xl p-8 hover:border-gray-300 transition-all duration-200">
                <div className="w-12 h-12 rounded-xl bg-black flex items-center justify-center mb-6">
                  <HiOutlineUserGroup className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-black">Keynote Sessions</h3>
                <p className="text-gray-600 leading-relaxed">
                  Inspiring talks from renowned education leaders and technology innovators
                </p>
              </div>

              <div className="bg-white border border-gray-200 rounded-2xl p-8 hover:border-gray-300 transition-all duration-200">
                <div className="w-12 h-12 rounded-xl bg-black flex items-center justify-center mb-6">
                  <HiOutlineUserGroup className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-black">Panel Discussions</h3>
                <p className="text-gray-600 leading-relaxed">
                  Interactive discussions on emerging trends in educational technology
                </p>
              </div>

              <div className="bg-white border border-gray-200 rounded-2xl p-8 hover:border-gray-300 transition-all duration-200">
                <div className="w-12 h-12 rounded-xl bg-black flex items-center justify-center mb-6">
                  <HiOutlineUserGroup className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-black">Workshops</h3>
                <p className="text-gray-600 leading-relaxed">
                  Hands-on sessions with practical takeaways for immediate implementation
                </p>
              </div>

              <div className="bg-white border border-gray-200 rounded-2xl p-8 hover:border-gray-300 transition-all duration-200">
                <div className="w-12 h-12 rounded-xl bg-black flex items-center justify-center mb-6">
                  <HiOutlineUserGroup className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-black">Networking Sessions</h3>
                <p className="text-gray-600 leading-relaxed">
                  Connect with peers, partners, and potential collaborators
                </p>
              </div>

              <div className="bg-white border border-gray-200 rounded-2xl p-8 hover:border-gray-300 transition-all duration-200">
                <div className="w-12 h-12 rounded-xl bg-black flex items-center justify-center mb-6">
                  <HiOutlineUserGroup className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-black">Innovation Showcase</h3>
                <p className="text-gray-600 leading-relaxed">
                  See the latest educational technology innovations and solutions
                </p>
              </div>

              <div className="bg-white border border-gray-200 rounded-2xl p-8 hover:border-gray-300 transition-all duration-200">
                <div className="w-12 h-12 rounded-xl bg-black flex items-center justify-center mb-6">
                  <HiOutlineUserGroup className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-black">Awards Ceremony</h3>
                <p className="text-gray-600 leading-relaxed">
                  Recognizing excellence and innovation in education technology
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Who Should Attend */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6 sm:px-8 lg:px-12">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-12 text-center text-black">Who Should Attend?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-start">
                <div className="bg-blue-100 dark:bg-blue-900/30 rounded-full p-2 mr-4 mt-1">
                  <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-1">School Leaders & Administrators</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">Principals, Directors, and Decision Makers</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-purple-100 dark:bg-purple-900/30 rounded-full p-2 mr-4 mt-1">
                  <svg className="w-5 h-5 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-1">EdTech Companies</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">Product Developers and Solution Providers</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-pink-100 dark:bg-pink-900/30 rounded-full p-2 mr-4 mt-1">
                  <svg className="w-5 h-5 text-pink-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Educators & Teachers</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">Faculty Members and Training Professionals</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-green-100 dark:bg-green-900/30 rounded-full p-2 mr-4 mt-1">
                  <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Investors & VCs</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">Looking for EdTech Investment Opportunities</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-indigo-100 dark:bg-indigo-900/30 rounded-full p-2 mr-4 mt-1">
                  <svg className="w-5 h-5 text-indigo-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Policy Makers</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">Government Officials and Education Regulators</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-amber-100 dark:bg-amber-900/30 rounded-full p-2 mr-4 mt-1">
                  <svg className="w-5 h-5 text-amber-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Startups & Entrepreneurs</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">Building the Future of Education</p>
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
            <h2 className="text-4xl sm:text-5xl font-bold text-black mb-8">Register for the Conference</h2>
            <p className="text-xl text-gray-600 mb-10 leading-relaxed">
              Don't miss this opportunity to be part of India's premier educational technology conference
            </p>
            <button className="px-8 py-4 bg-black text-white font-medium text-base rounded-xl hover:bg-gray-800 transition-all duration-200">
              Register Now
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Conference;

