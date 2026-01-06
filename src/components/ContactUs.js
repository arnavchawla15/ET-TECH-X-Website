import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { HiPhone, HiMail, HiLocationMarker, HiArrowRight } from 'react-icons/hi';

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: '',
    designation: '',
    countryCode: '+91',
    mobile: '',
    email: '',
    institution: '',
    city: '',
    message: '',
    captcha: ''
  });

  const [captchaAnswer] = useState(8); // Answer for 1 + 7

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate CAPTCHA
    if (parseInt(formData.captcha) !== captchaAnswer) {
      alert('Incorrect CAPTCHA answer. Please try again.');
      return;
    }

    // Handle form submission
    console.log('Form submitted:', formData);
    alert('Thank you for contacting us! We will get back to you soon.');
    
    // Reset form
    setFormData({
      name: '',
      designation: '',
      countryCode: '+91',
      mobile: '',
      email: '',
      institution: '',
      city: '',
      message: '',
      captcha: ''
    });
  };

  return (
    <div className="pt-20 min-h-screen bg-white relative">
      {/* Hero Section */}
      <section className="relative py-16 overflow-hidden">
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
            className="text-center max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <motion.h1 
              className="text-5xl sm:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Get In Touch
            </motion.h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              We'd love to hear from you. Send us a message and we'll respond as soon as possible.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6 sm:px-8 lg:px-12">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              
              {/* Left Column - Contact Form */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="bg-white border border-gray-200 rounded-2xl p-10">
                  <h2 className="text-3xl font-bold text-black mb-8">
                    Send us a Message
                  </h2>
                  
                  <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Name */}
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-900 mb-2">
                        Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-black focus:border-black transition-all"
                        placeholder="Enter your full name"
                      />
                    </div>

                    {/* Designation */}
                    <div>
                      <label htmlFor="designation" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Designation <span className="text-red-500">*</span>
                      </label>
                      <select
                        id="designation"
                        name="designation"
                        value={formData.designation}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white transition-all"
                      >
                        <option value="">Select your designation</option>
                        <option value="Principal">Principal</option>
                        <option value="Director">Director</option>
                        <option value="Teacher">Teacher</option>
                        <option value="Administrator">Administrator</option>
                        <option value="EdTech Professional">EdTech Professional</option>
                        <option value="Business Owner">Business Owner</option>
                        <option value="Investor">Investor</option>
                        <option value="Student">Student</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    {/* Mobile Number with Country Code */}
                    <div>
                      <label htmlFor="mobile" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Mobile Number <span className="text-red-500">*</span>
                      </label>
                      <div className="flex gap-2">
                        <select
                          name="countryCode"
                          value={formData.countryCode}
                          onChange={handleChange}
                          className="w-24 px-2 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white transition-all"
                        >
                          <option value="+91">+91</option>
                          <option value="+1">+1</option>
                          <option value="+44">+44</option>
                          <option value="+86">+86</option>
                          <option value="+971">+971</option>
                          <option value="+61">+61</option>
                          <option value="+65">+65</option>
                        </select>
                        <input
                          type="tel"
                          id="mobile"
                          name="mobile"
                          value={formData.mobile}
                          onChange={handleChange}
                          required
                          pattern="[0-9]{10}"
                          className="flex-1 px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white transition-all"
                          placeholder="Enter 10-digit mobile number"
                        />
                      </div>
                    </div>

                    {/* Email Address */}
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Email Address <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white transition-all"
                        placeholder="Enter your email address"
                      />
                    </div>

                    {/* Institution / Organization */}
                    <div>
                      <label htmlFor="institution" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Institution / Organization <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="institution"
                        name="institution"
                        value={formData.institution}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white transition-all"
                        placeholder="Enter your institution or organization"
                      />
                    </div>

                    {/* City Name */}
                    <div>
                      <label htmlFor="city" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        City Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="city"
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white transition-all"
                        placeholder="Enter your city"
                      />
                    </div>

                    {/* Message */}
                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Message <span className="text-red-500">*</span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows="4"
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white transition-all resize-none"
                        placeholder="Tell us how we can help you..."
                      />
                    </div>

                    {/* CAPTCHA */}
                    <div>
                      <label htmlFor="captcha" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Security Check: What is 1 + 7? <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="number"
                        id="captcha"
                        name="captcha"
                        value={formData.captcha}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white transition-all"
                        placeholder="Enter the answer"
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      className="w-full bg-black hover:bg-gray-800 text-white font-medium py-4 px-6 rounded-xl transition-all duration-200 flex items-center justify-center gap-2"
                    >
                      Submit Message
                      <HiArrowRight className="h-5 w-5" />
                    </button>
                  </form>
                </div>
              </motion.div>

              {/* Right Column - Office Information Cards */}
              <motion.div
                className="space-y-8"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                {/* Hyderabad Office Card */}
                <div className="bg-white border border-gray-200 rounded-2xl p-10">
                  <div className="flex items-center mb-6">
                    <div className="w-12 h-12 bg-black rounded-xl p-3 flex items-center justify-center mr-4">
                      <HiLocationMarker className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-black">
                      Hyderabad Office
                    </h3>
                  </div>
                  
                  <div className="space-y-6">
                    <div>
                      <p className="font-semibold text-lg text-black mb-2">
                        EDU EXPO GLOBAL PVT LTD
                      </p>
                      <p className="text-gray-600 leading-relaxed">
                        Plot No. 47, PAR Richmond Park,<br/>
                        Kondapur, Hyderabad,<br/>
                        Telangana - 500084, India
                      </p>
                    </div>

                    <div className="flex items-start pt-2">
                      <HiPhone className="h-5 w-5 text-black mr-3 mt-1 flex-shrink-0" />
                      <div>
                        <p className="text-gray-900 font-medium">+91-9346407359</p>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <HiMail className="h-5 w-5 text-black mr-3 mt-1 flex-shrink-0" />
                      <div>
                        <a href="mailto:info@ettechx.com" className="text-gray-900 hover:text-black font-medium">
                          info@ettechx.com
                        </a>
                      </div>
                    </div>

                    <div className="pt-6 border-t border-gray-200">
                      <p className="font-semibold text-black mb-4">
                        Contact Persons:
                      </p>
                      <div className="space-y-3">
                        <div className="bg-gray-50 p-4 rounded-xl">
                          <p className="font-medium text-black">Sachin Gupta</p>
                          <p className="text-sm text-gray-600 mt-1">+91-80088 45432</p>
                          <a href="mailto:sachin@ettechx.com" className="text-sm text-gray-900 hover:text-black">
                            sachin@ettechx.com
                          </a>
                        </div>
                        <div className="bg-gray-50 p-4 rounded-xl">
                          <p className="font-medium text-black">Pallav Singh</p>
                          <p className="text-sm text-gray-600 mt-1">+91-81309 90685</p>
                          <a href="mailto:pallav@ettechx.com" className="text-sm text-gray-900 hover:text-black">
                            pallav@ettechx.com
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Noida Office Card */}
                <div className="bg-white border border-gray-200 rounded-2xl p-10">
                  <div className="flex items-center mb-6">
                    <div className="w-12 h-12 bg-black rounded-xl p-3 flex items-center justify-center mr-4">
                      <HiLocationMarker className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-black">
                      Noida Office
                    </h3>
                  </div>
                  
                  <div className="space-y-6">
                    <div>
                      <p className="font-semibold text-lg text-black mb-2">
                        EDU EXPO GLOBAL PVT LTD
                      </p>
                      <p className="text-gray-600 leading-relaxed">
                        B-820, 8th Floor, Tower-B,<br/>
                        Noida One IT Park, Sector-62,<br/>
                        Noida – 201309, India
                      </p>
                    </div>

                    <div className="flex items-start pt-2">
                      <HiPhone className="h-5 w-5 text-black mr-3 mt-1 flex-shrink-0" />
                      <div>
                        <p className="text-gray-900 font-medium">+91-8130990660</p>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <HiMail className="h-5 w-5 text-black mr-3 mt-1 flex-shrink-0" />
                      <div>
                        <a href="mailto:info@ettechx.com" className="text-gray-900 hover:text-black font-medium">
                          info@ettechx.com
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Event Information Card */}
                <div className="bg-black rounded-2xl p-10 text-white">
                  <h3 className="text-2xl font-bold mb-4">Event Information</h3>
                  <div className="space-y-2">
                    <p className="text-xl font-semibold">11 - 12 - 13 December 2025</p>
                    <p className="text-lg text-gray-300">HITEX Exhibition Centre, Hyderabad</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactUs;

