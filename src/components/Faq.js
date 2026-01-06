import React, { useState } from 'react';
import { HiChevronDown } from 'react-icons/hi';

const Faq = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFaq = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const faqs = [
    {
      question: "How does SalesCue provide real-time insights?",
      answer: "SalesCue uses AI to analyze tone, sentiment, and key conversation markers, offering dynamic prompts as you speak."
    },
    {
      question: "Can I customize the prompts?",
      answer: "Yes! SalesCue adapts based on your uploaded sales collateral, customer testimonials, and key sales strategies."
    },
    {
      question: "Does SalesCue work with all virtual call platforms?",
      answer: "Yes, SalesCue integrates with Zoom, Google Meet, Microsoft Teams, and other major virtual call tools."
    },
    {
      question: "Is my data secure?",
      answer: "Absolutely. SalesCue is fully encrypted and compliant with GDPR and SOC2 security standards."
    }
  ];

  return (
    <div className="bg-white pt-20">
      {/* FAQ Section */}
      <section className="py-24 min-h-screen">
        <div className="container mx-auto px-6 sm:px-8 lg:px-12">
          <div className="max-w-3xl mx-auto text-center mb-20">
            <h2 className="text-5xl font-bold mb-6 text-black">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-600 leading-relaxed">
              Everything you need to know about ET TECH X.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <div 
                key={index} 
                className="border border-gray-200 rounded-2xl overflow-hidden hover:border-gray-300 transition-all duration-200"
              >
                <button
                  className="w-full p-6 text-left flex justify-between items-center focus:outline-none"
                  onClick={() => toggleFaq(index)}
                >
                  <span className="text-lg font-medium text-black pr-8">{faq.question}</span>
                  <span className={`transform transition-transform duration-300 flex-shrink-0 ${activeIndex === index ? 'rotate-180' : ''}`}>
                    <HiChevronDown className="h-6 w-6 text-gray-400" />
                  </span>
                </button>
                
                <div 
                  className={`overflow-hidden transition-all duration-300 ${
                    activeIndex === index ? 'max-h-96 pb-6' : 'max-h-0'
                  }`}
                >
                  <p className="px-6 text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Subscription Section */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-6 sm:px-8 lg:px-12">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6 text-black">Stay Updated with ET TECH X</h2>
            <p className="text-lg text-gray-600 mb-10 leading-relaxed">
              Get the latest updates, insights, and exclusive content delivered to your inbox.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-4 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-black focus:border-black"
                required
              />
              <button
                type="submit"
                className="px-8 py-4 rounded-xl bg-black text-white font-medium hover:bg-gray-800 transition-all duration-200"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Faq;