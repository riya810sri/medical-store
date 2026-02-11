import React from 'react';
import { motion } from 'framer-motion';

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl font-bold text-gray-800 mb-4">About Star Medical Store</h1>
          <div className="w-24 h-1 bg-blue-700 mx-auto"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Story</h2>
            <p className="text-gray-600 mb-4">
              Founded in 2010, Star Medical Store has been serving the community with quality healthcare products and 
              pharmaceuticals for over a decade. Our mission is to provide accessible, affordable, and reliable 
              medical supplies to everyone.
            </p>
            <p className="text-gray-600 mb-4">
              We pride ourselves on maintaining the highest standards of quality and customer service. Our team of 
              experienced professionals is dedicated to ensuring that every customer receives the care and attention 
              they deserve.
            </p>
            <p className="text-gray-600">
              With a commitment to excellence and innovation, we continue to expand our product range and services 
              to meet the evolving needs of our valued customers.
            </p>
          </motion.div>
          <motion.div
            className="bg-white p-8 rounded-xl shadow-lg"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="bg-gray-200 border-2 border-dashed rounded-xl w-full h-64 flex items-center justify-center">
              
                <img src='/apollo.jpg' alt="Apollo Medical Store" className="w-full h-full object-cover rounded-xl" />
            </div>
          </motion.div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 mb-16">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Why Choose Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div 
              className="text-center p-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div className="text-4xl mb-4">⭐</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Quality Assurance</h3>
              <p className="text-gray-600">All our products meet strict quality standards and are sourced from trusted manufacturers.</p>
            </motion.div>
            <motion.div 
              className="text-center p-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="text-4xl mb-4">🚚</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Fast Delivery</h3>
              <p className="text-gray-600">Quick and reliable delivery options to get your medical supplies when you need them.</p>
            </motion.div>
            <motion.div 
              className="text-center p-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <div className="text-4xl mb-4">👨‍⚕️</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Expert Advice</h3>
              <p className="text-gray-600">Professional guidance from our qualified staff to help you make informed decisions.</p>
            </motion.div>
          </div>
        </div>

        <motion.div 
          className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-10 text-white text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <h2 className="text-3xl font-bold mb-4">Our Commitment to Excellence</h2>
          <p className="max-w-3xl mx-auto text-blue-100">
            At Star Medical Store, we are committed to providing exceptional healthcare products and services that 
            improve the lives of our customers. We continuously invest in our team, technology, and facilities to 
            ensure we remain at the forefront of the industry.
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default AboutPage;