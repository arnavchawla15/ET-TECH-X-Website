import React from 'react';
import { motion } from 'framer-motion';
import { HiOutlineLightningBolt, HiOutlineUserGroup, HiOutlineTrendingUp, HiOutlineAcademicCap } from 'react-icons/hi';

const WhyVisit = () => {
  return (
    <div className="bg-white pt-20 relative min-h-screen">
      {/* Hero Section */}
      <section className="relative py-24 overflow-hidden">
        {/* Background gradient effects */}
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
              Why Visit ET TECH X?
            </motion.h1>
            <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
              <p>
                ET TECH X offers a unique opportunity for educators to immerse themselves in the forefront of educational innovation. By attending, educators can stay abreast of the latest technological advancements, consolidate their vendor relationships, and network with industry leaders.
              </p>
              <p>
                Exclusive access ensures a focused environment where educators can explore cutting-edge products first-hand in workshops and gain valuable insights from the conferences, delving into key issues from around the globe. With an atmosphere tailored specifically for educators, ET TECH X is the premier destination for those seeking to elevate their practices and stay ahead in the dynamic landscape of education.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Benefits */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6 sm:px-8 lg:px-12">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="bg-white border border-gray-200 rounded-2xl p-10 hover:border-gray-300 transition-all duration-200"
              >
                <div className="w-14 h-14 rounded-xl bg-black flex items-center justify-center mb-6">
                  <HiOutlineLightningBolt className="h-7 w-7 text-white" />
                </div>
                <h2 className="text-2xl font-bold mb-4 text-black">
                  Explore Latest Innovations
                </h2>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Discover cutting-edge educational equipment, AI-powered learning solutions, metaverse applications, 
                  and the latest in cyber security for educational institutions.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-blue-600 mr-2 mt-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-600 dark:text-gray-400">1800+ leading brands showcasing solutions</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-blue-600 mr-2 mt-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-600 dark:text-gray-400">Hands-on demonstrations and trials</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-blue-600 mr-2 mt-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-600 dark:text-gray-400">Live product demonstrations</span>
                  </li>
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="bg-white border border-gray-200 rounded-2xl p-10 hover:border-gray-300 transition-all duration-200"
              >
                <div className="w-14 h-14 rounded-xl bg-black flex items-center justify-center mb-6">
                  <HiOutlineUserGroup className="h-7 w-7 text-white" />
                </div>
                <h2 className="text-2xl font-bold mb-4 text-black">
                  Network with Industry Leaders
                </h2>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Connect with over 25,000 attendees including educators, administrators, technology providers, 
                  and decision-makers from 45+ cities across India.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-purple-600 mr-2 mt-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-600 dark:text-gray-400">3,500+ academicians and educators</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-purple-600 mr-2 mt-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-600 dark:text-gray-400">1,000+ exhibitors and solution providers</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-purple-600 mr-2 mt-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-600 dark:text-gray-400">Dedicated networking sessions</span>
                  </li>
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="bg-white border border-gray-200 rounded-2xl p-10 hover:border-gray-300 transition-all duration-200"
              >
                <div className="w-14 h-14 rounded-xl bg-black flex items-center justify-center mb-6">
                  <HiOutlineAcademicCap className="h-7 w-7 text-white" />
                </div>
                <h2 className="text-2xl font-bold mb-4 text-black">
                  Learn from Experts
                </h2>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Attend insightful conferences, workshops, and seminars led by renowned speakers and 
                  thought leaders in educational technology.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-pink-600 mr-2 mt-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-600 dark:text-gray-400">Expert keynote sessions</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-pink-600 mr-2 mt-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-600 dark:text-gray-400">Interactive panel discussions</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-pink-600 mr-2 mt-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-600 dark:text-gray-400">Hands-on workshops</span>
                  </li>
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="bg-white border border-gray-200 rounded-2xl p-10 hover:border-gray-300 transition-all duration-200"
              >
                <div className="w-14 h-14 rounded-xl bg-black flex items-center justify-center mb-6">
                  <HiOutlineTrendingUp className="h-7 w-7 text-white" />
                </div>
                <h2 className="text-2xl font-bold mb-4 text-black">
                  Startup & Investment Opportunities
                </h2>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Meet 50+ startups (from early-stage to unicorns) and 500+ Investors including VCs, 
                  Investment Funds, and Angels looking for EdTech opportunities.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-green-600 mr-2 mt-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-600 dark:text-gray-400">Startup showcase zone</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-green-600 mr-2 mt-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-600 dark:text-gray-400">Investor meetups</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-green-600 mr-2 mt-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-600 dark:text-gray-400">Pitch sessions and funding opportunities</span>
                  </li>
                </ul>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Who Should Attend */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 sm:px-8 lg:px-12">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl sm:text-5xl font-bold mb-8 text-black">
                Who Should Attend
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed max-w-4xl mx-auto">
                ET TECH X welcomes a diverse range of professionals passionate about shaping the future of education. 
                This conference provides a unique platform for networking, sharing ideas, and collaborating to enhance 
                the quality of school education. Whether you're leading educational institutions, shaping policies, 
                developing innovative technologies, or contributing to content creation, ET TECH X offers invaluable 
                insights and opportunities to drive positive change in the education sector.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { title: "Chairpersons & CEOs", subtitle: "Group of Schools" },
                { title: "Principals & Vice Principals", subtitle: "K-12 Institutions" },
                { title: "Vice Chancellors", subtitle: "Universities" },
                { title: "Directors", subtitle: "Schools & Colleges" },
                { title: "School Experts", subtitle: "Senior Teachers" },
                { title: "College & University Professors", subtitle: "Higher Education" },
                { title: "Policymakers", subtitle: "Government Bodies" },
                { title: "Key Officials", subtitle: "Central & State Examination Boards" },
                { title: "Ed-Tech Start-ups", subtitle: "Technology Innovators" },
                { title: "Content Creators", subtitle: "Educational Content" },
                { title: "Learning Resource Persons", subtitle: "Training & Development" },
                { title: "Academicians", subtitle: "Research & Academia" },
                { title: "Trade Experts", subtitle: "Industry Specialists" },
                { title: "Consultants", subtitle: "Education Consulting" }
              ].map((attendee, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  className="bg-white dark:bg-gray-900 rounded-lg p-6 shadow-md hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="flex items-start">
                    <div className="bg-gradient-to-br from-purple-500 to-pink-500 w-2 h-full rounded-full mr-4"></div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
                        {attendee.title}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {attendee.subtitle}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Of Attending */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-gray-900 dark:text-white">
                Benefits Of Attending
              </h2>
            </motion.div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-2xl p-8 md:p-12">
              <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                The benefits of attending ET TECH X are manifold, offering participants an unparalleled opportunity to 
                immerse themselves in the forefront of educational innovation. By engaging with leading experts and industry 
                pioneers, attendees can gain valuable insights into the latest policies shaping the educational landscape, 
                from K-12 dynamics to higher education opportunities.
              </p>
              <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                Moreover, the event provides a platform to explore flexible technology solutions, streamline educational 
                planning, and support teachers through professional development initiatives. Through hands-on activities 
                and immersive experiences, attendees can witness first-hand the transformative power of digital transformation 
                in education, enabling them to stay ahead of the curve and drive positive change in their educational institutions.
              </p>
              <div className="mt-8 p-6 bg-white/50 dark:bg-gray-800/50 rounded-xl border-2 border-purple-200 dark:border-purple-800">
                <p className="text-xl font-semibold text-center text-gray-900 dark:text-white">
                  Join us at ET TECH X and unlock the full potential of education for a brighter future.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Benefits */}
      <section className="py-16 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-12 text-center text-gray-900 dark:text-white">More Reasons to Attend</h2>
            <div className="space-y-6">
              <div className="bg-white dark:bg-gray-900 rounded-lg p-6 shadow-md">
                <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">Exclusive Show Directory & Post-Show Report</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Get access to comprehensive directories and reports to stay connected with exhibitors and key insights from the event.
                </p>
              </div>

              <div className="bg-white dark:bg-gray-900 rounded-lg p-6 shadow-md">
                <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">Awards & Recognition</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Witness the recognition of excellence in educational technology through our prestigious awards ceremony.
                </p>
              </div>

              <div className="bg-white dark:bg-gray-900 rounded-lg p-6 shadow-md">
                <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">Media Coverage</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  200+ journalists from 15+ nationalities cover the event, providing global exposure and insights.
                </p>
              </div>

              <div className="bg-white dark:bg-gray-900 rounded-lg p-6 shadow-md">
                <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">Knowledge Partners & Industry Associations</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Connect with leading industry associations, K12 partners, and knowledge partners shaping the future of education.
                </p>
              </div>
            </div>
          </div>
        </div>
        
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-6 sm:px-8 lg:px-12">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl sm:text-5xl font-bold text-black mb-8">Ready to Experience ET TECH X 2025?</h2>
            <p className="text-xl text-gray-600 mb-10 leading-relaxed">
              Register now to secure your spot at India's premier educational technology expo
            </p>
            <button className="px-8 py-4 bg-black text-white font-medium text-base rounded-xl hover:bg-gray-800 transition-all duration-200">
              Register as Visitor
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default WhyVisit;

