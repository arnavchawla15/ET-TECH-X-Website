import React from 'react';
import { motion } from 'framer-motion';
import { HiOutlineCalendar, HiOutlineUser } from 'react-icons/hi';

const Blog = () => {
  const blogPosts = [
    {
      id: 1,
      title: "The Future of AI in Education",
      excerpt: "Exploring how artificial intelligence is transforming the educational landscape and creating new opportunities for personalized learning.",
      author: "Dr. Priya Sharma",
      date: "December 1, 2024",
      category: "Technology",
      image: "https://via.placeholder.com/400x250/4F46E5/FFFFFF?text=AI+in+Education"
    },
    {
      id: 2,
      title: "Metaverse and Immersive Learning Experiences",
      excerpt: "How virtual and augmented reality are creating new dimensions in educational content delivery and student engagement.",
      author: "Rajesh Kumar",
      date: "November 28, 2024",
      category: "Innovation",
      image: "https://via.placeholder.com/400x250/7C3AED/FFFFFF?text=Metaverse+Learning"
    },
    {
      id: 3,
      title: "Cybersecurity in Educational Institutions",
      excerpt: "Essential strategies and best practices for protecting student data and institutional information in the digital age.",
      author: "Anita Desai",
      date: "November 25, 2024",
      category: "Security",
      image: "https://via.placeholder.com/400x250/EC4899/FFFFFF?text=Cybersecurity"
    },
    {
      id: 4,
      title: "EdTech Startups: Funding and Growth Strategies",
      excerpt: "Insights from successful EdTech entrepreneurs on securing investment and scaling educational technology solutions.",
      author: "Vikram Malhotra",
      date: "November 20, 2024",
      category: "Business",
      image: "https://via.placeholder.com/400x250/10B981/FFFFFF?text=Startup+Growth"
    },
    {
      id: 5,
      title: "Hybrid Learning Models: Best Practices",
      excerpt: "Effective strategies for implementing hybrid learning environments that combine online and in-person education.",
      author: "Meera Patel",
      date: "November 15, 2024",
      category: "Pedagogy",
      image: "https://via.placeholder.com/400x250/F59E0B/FFFFFF?text=Hybrid+Learning"
    },
    {
      id: 6,
      title: "Assessment Technologies and Learning Analytics",
      excerpt: "How data-driven insights are revolutionizing student assessment and personalized learning pathways.",
      author: "Suresh Reddy",
      date: "November 10, 2024",
      category: "Analytics",
      image: "https://via.placeholder.com/400x250/3B82F6/FFFFFF?text=Learning+Analytics"
    }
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
              ET TECH X Blog
            </motion.h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Insights, trends, and innovations in educational technology
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6 sm:px-8 lg:px-12">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold mb-12 text-black">Featured Article</h2>
            <motion.div 
              className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-xl overflow-hidden shadow-xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
                <div className="h-64 md:h-auto">
                  <img 
                    src="https://via.placeholder.com/600x400/4F46E5/FFFFFF?text=Featured+Post" 
                    alt="Featured" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-8 md:p-12 flex flex-col justify-center">
                  <span className="inline-block px-3 py-1 bg-blue-600 text-white text-sm font-semibold rounded-full mb-4 self-start">
                    Featured
                  </span>
                  <h3 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">
                    ET TECH X 2025: What to Expect
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-6">
                    Get an exclusive preview of the upcoming ET TECH X expo, featuring groundbreaking innovations, 
                    industry-leading speakers, and unprecedented networking opportunities in educational technology.
                  </p>
                  <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-6">
                    <HiOutlineUser className="h-5 w-5 mr-2" />
                    <span className="mr-4">Editorial Team</span>
                    <HiOutlineCalendar className="h-5 w-5 mr-2" />
                    <span>December 5, 2024</span>
                  </div>
                  <button className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg hover:shadow-lg transition-all duration-300 self-start">
                    Read More
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 sm:px-8 lg:px-12">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold mb-16 text-black">Latest Articles</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogPosts.map((post, index) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:border-gray-300 transition-all duration-200"
                >
                  <img 
                    src={post.image} 
                    alt={post.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-8">
                    <span className="inline-block px-3 py-1 bg-gray-100 text-gray-900 text-xs font-medium rounded-full mb-4">
                      {post.category}
                    </span>
                    <h3 className="text-xl font-bold mb-3 text-black">
                      {post.title}
                    </h3>
                    <p className="text-gray-600 mb-6 line-clamp-3 leading-relaxed">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center text-sm text-gray-500 mb-6">
                      <HiOutlineUser className="h-4 w-4 mr-2" />
                      <span className="mr-4">{post.author}</span>
                      <HiOutlineCalendar className="h-4 w-4 mr-2" />
                      <span>{post.date}</span>
                    </div>
                    <button className="text-black font-medium hover:underline">
                      Read More →
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Load More Button */}
            <div className="mt-16 text-center">
              <button className="px-8 py-4 bg-black text-white font-medium rounded-xl hover:bg-gray-800 transition-all duration-200">
                Load More Articles
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Subscription */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-6 sm:px-8 lg:px-12">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6 text-black">
              Subscribe to Our Newsletter
            </h2>
            <p className="text-lg text-gray-600 mb-10 leading-relaxed">
              Get the latest insights, trends, and updates from ET TECH X delivered to your inbox
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-4 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-black focus:border-black"
              />
              <button className="px-8 py-4 bg-black text-white font-medium rounded-xl hover:bg-gray-800 transition-all duration-200">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;

