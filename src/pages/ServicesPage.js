import React, { useState } from 'react';
import { motion } from 'framer-motion';
import ProductModal from '../components/ProductModal';

const ServicesPage = () => {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const categories = [
    {
      name: "Prescription Medications",
      items: [
        { name: "Antibiotics", description: "Broad-spectrum antibiotics for bacterial infections" },
        { name: "Pain Relievers", description: "Effective pain management solutions" },
        { name: "Cardiovascular Medications", description: "Medications for heart and blood pressure conditions" },
        { name: "Diabetes Medications", description: "Insulin and oral diabetes medications" }
      ],
      icon: "💊",
      color: "from-blue-500 to-indigo-500"
    },
    {
      name: "Medical Equipment",
      items: [
        { name: "Blood Pressure Monitors", description: "Digital monitors for home blood pressure measurement" },
        { name: "Thermometers", description: "Digital and infrared thermometers for accurate temperature readings" },
        { name: "Nebulizers", description: "For respiratory therapy and medication delivery" },
        { name: "Wheelchairs", description: "Lightweight and durable wheelchairs for mobility" }
      ],
      icon: "🩺",
      color: "from-cyan-500 to-teal-500"
    },
    {
      name: "Health Supplements",
      items: [
        { name: "Multivitamins", description: "Essential vitamins and minerals for daily health" },
        { name: "Calcium & Vitamin D", description: "For bone health and strength" },
        { name: "Omega-3 Fatty Acids", description: "Heart and brain health supplements" },
        { name: "Probiotics", description: "For digestive health and immune support" }
      ],
      icon: "🍯",
      color: "from-emerald-500 to-green-500"
    },
    {
      name: "Personal Care",
      items: [
        { name: "Sanitizers", description: "Antibacterial hand sanitizers and surface cleaners" },
        { name: "Face Masks", description: "Surgical and N95 masks for protection" },
        { name: "Skincare Products", description: "Moisturizers, cleansers, and treatments" },
        { name: "Oral Care", description: "Toothpaste, mouthwash, and dental floss" }
      ],
      icon: "🧴",
      color: "from-purple-500 to-fuchsia-500"
    }
  ];

  const openModal = (category) => {
    setSelectedCategory(category);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-blue-50 py-12">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-block px-4 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold mb-4">
            OUR PRODUCTS
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Premium Healthcare Solutions</h1>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            We offer a comprehensive range of healthcare products and services to meet all your medical needs.
          </p>
          <div className="w-24 h-1 bg-blue-700 mx-auto mt-4"></div>
        </motion.div>

        <div className="space-y-20">
          {categories.map((category, index) => (
            <motion.section
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="flex flex-col md:flex-row items-center justify-between mb-12">
                <div className="flex items-center mb-6 md:mb-0">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${category.color} flex items-center justify-center text-white text-3xl mr-6`}>
                    {category.icon}
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold text-gray-800">{category.name}</h2>
                    <div className={`w-16 h-1 mt-2 bg-gradient-to-r ${category.color} rounded-full`}></div>
                  </div>
                </div>
                <button
                  className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-3 px-6 rounded-xl shadow-lg transform transition hover:scale-105 duration-300 ease-in-out"
                  onClick={() => openModal(category)}
                >
                  View All Products
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {category.items.map((item, itemIndex) => (
                  <motion.div
                    key={itemIndex}
                    className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 group"
                    whileHover={{ y: -10 }}
                  >
                    <div className={`h-2 bg-gradient-to-r ${category.color}`}></div>
                    <div className="p-6">
                      <div className="w-14 h-14 rounded-full bg-blue-50 flex items-center justify-center text-2xl mb-4 group-hover:bg-blue-100 transition-colors">
                        {category.icon}
                      </div>
                      <h3 className="text-xl font-bold text-gray-800 mb-2">{item.name}</h3>
                      <p className="text-gray-600 mb-4">{item.description}</p>
                      <div className="flex justify-between items-center">
                        <button className="text-blue-600 font-medium flex items-center group-hover:text-blue-800 transition-colors">
                          Learn More
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </button>
                        <span className="text-xs bg-blue-100 text-blue-800 py-1 px-2 rounded-full">In Stock</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.section>
          ))}
        </div>

        <motion.div
          className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-12 text-white mt-24"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <div className="max-w-5xl mx-auto text-center">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="md:text-left text-center mb-6 md:mb-0">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Need Specialized Products?</h2>
                <p className="text-blue-100 max-w-xl mx-auto md:mx-0">
                  If you're looking for specific medical products that aren't listed here, our team can help you source them.
                </p>
              </div>
              <div>
                <button className="bg-white text-blue-600 font-bold py-4 px-8 rounded-xl shadow-lg hover:bg-gray-100 transition-colors transform hover:scale-105 duration-300 ease-in-out">
                  Request Custom Order
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="mt-24 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <h3 className="text-2xl font-bold text-gray-800 mb-8">Why Choose Our Products?</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
              <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 text-2xl mx-auto mb-6">
                ✅
              </div>
              <h4 className="text-xl font-bold text-gray-800 mb-3">Quality Assured</h4>
              <p className="text-gray-600">All our products meet strict quality standards and are sourced from trusted manufacturers.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
              <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center text-green-600 text-2xl mx-auto mb-6">
                🚚
              </div>
              <h4 className="text-xl font-bold text-gray-800 mb-3">Fast Delivery</h4>
              <p className="text-gray-600">Quick and reliable delivery options to get your medical supplies when you need them.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
              <div className="w-16 h-16 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 text-2xl mx-auto mb-6">
                💰
              </div>
              <h4 className="text-xl font-bold text-gray-800 mb-3">Best Prices</h4>
              <p className="text-gray-600">Competitive pricing with regular discounts and loyalty programs for our customers.</p>
            </div>
          </div>
        </motion.div>
      </div>

      {isModalOpen && selectedCategory && (
        <ProductModal
          category={selectedCategory}
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </div>
  );
};

export default ServicesPage;