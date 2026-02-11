import React, { useState } from 'react';
import { motion } from 'framer-motion';

const ProductModal = ({ category, isOpen, onClose }) => {
  if (!isOpen) return null;

  // Sample detailed products for each category
  const detailedProducts = {
    "Prescription Medications": [
      { name: "Amoxicillin 500mg", price: "$12.99", description: "Broad-spectrum antibiotic for bacterial infections", rating: 4.5 },
      { name: "Ibuprofen 200mg", price: "$8.49", description: "NSAID for pain relief and inflammation", rating: 4.3 },
      { name: "Lisinopril 10mg", price: "$15.99", description: "ACE inhibitor for high blood pressure", rating: 4.7 },
      { name: "Metformin 500mg", price: "$10.25", description: "Biguanide for type 2 diabetes management", rating: 4.6 },
      { name: "Atorvastatin 20mg", price: "$18.75", description: "Statin for cholesterol management", rating: 4.4 },
      { name: "Levothyroxine 50mcg", price: "$14.50", description: "Synthetic thyroid hormone replacement", rating: 4.8 }
    ],
    "Medical Equipment": [
      { name: "Digital Blood Pressure Monitor", price: "$49.99", description: "Automatic upper arm blood pressure monitor with memory", rating: 4.6 },
      { name: "Infrared Thermometer", price: "$24.95", description: "Non-contact forehead thermometer for quick readings", rating: 4.4 },
      { name: "Nebulizer Machine", price: "$79.99", description: "Compressor nebulizer for respiratory medication delivery", rating: 4.7 },
      { name: "Foldable Wheelchair", price: "$199.99", description: "Lightweight aluminum wheelchair with padded seat", rating: 4.5 },
      { name: "Pulse Oximeter", price: "$29.99", description: "Finger pulse oximeter to measure oxygen saturation", rating: 4.3 },
      { name: "Walking Cane", price: "$34.50", description: "Adjustable aluminum walking cane with ergonomic grip", rating: 4.2 }
    ],
    "Health Supplements": [
      { name: "Daily Multivitamin", price: "$19.99", description: "Complete multivitamin with essential nutrients", rating: 4.5 },
      { name: "Vitamin D3 2000 IU", price: "$14.99", description: "High-potency vitamin D supplement", rating: 4.6 },
      { name: "Fish Oil Omega-3", price: "$22.50", description: "Triple strength fish oil with EPA and DHA", rating: 4.7 },
      { name: "Probiotic 50 Billion CFU", price: "$29.99", description: "Multi-strain probiotic for digestive health", rating: 4.4 },
      { name: "Calcium + Magnesium", price: "$16.75", description: "Bone health supplement with optimal calcium-magnesium ratio", rating: 4.3 },
      { name: "Turmeric Curcumin", price: "$18.99", description: "Anti-inflammatory turmeric supplement with black pepper", rating: 4.5 }
    ],
    "Personal Care": [
      { name: "Antibacterial Hand Sanitizer", price: "$5.99", description: "70% alcohol-based sanitizer gel", rating: 4.2 },
      { name: "Surgical Face Masks (50 pack)", price: "$12.99", description: "3-ply disposable surgical face masks", rating: 4.4 },
      { name: "N95 Respirator Mask", price: "$19.99", description: "NIOSH-approved N95 particulate respirator", rating: 4.7 },
      { name: "Sensitive Skin Moisturizer", price: "$14.25", description: "Fragrance-free moisturizer for sensitive skin", rating: 4.3 },
      { name: "Whitening Toothpaste", price: "$7.49", description: "Fluoride toothpaste with whitening formula", rating: 4.1 },
      { name: "Antiplaque Mouthwash", price: "$6.99", description: "Alcohol-free mouthwash for fresh breath", rating: 4.0 }
    ]
  };

  const products = detailedProducts[category.name] || [];

  return (
    <motion.div 
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div 
        className="bg-white rounded-2xl max-w-6xl w-full max-h-[90vh] overflow-y-auto"
        initial={{ scale: 0.8, y: 50 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.8, y: 50 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-6 rounded-t-2xl">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold flex items-center">
              <span className="text-3xl mr-3">{category.icon}</span>
              All {category.name}
            </h2>
            <button 
              className="text-white text-2xl hover:text-gray-200"
              onClick={onClose}
            >
              &times;
            </button>
          </div>
        </div>
        
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product, index) => (
              <motion.div
                key={index}
                className="border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ y: -5 }}
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-lg font-bold text-gray-800">{product.name}</h3>
                  <span className="bg-blue-100 text-blue-800 text-sm font-bold py-1 px-2 rounded-full">
                    {product.price}
                  </span>
                </div>
                
                <div className="flex items-center mb-3">
                  {[...Array(5)].map((_, i) => (
                    <svg 
                      key={i} 
                      className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'}`} 
                      fill="currentColor" 
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                  <span className="text-gray-600 text-sm ml-2">{product.rating}</span>
                </div>
                
                <p className="text-gray-600 text-sm mb-4">{product.description}</p>
                
                <div className="flex justify-between items-center">
                  <button className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium py-2 px-4 rounded-lg transition-colors">
                    Add to Cart
                  </button>
                  <span className="text-green-600 text-sm font-medium">In Stock</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ProductModal;