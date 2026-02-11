import React from 'react';
import { motion } from 'framer-motion';

const Services = () => {
  const services = [
    {
      title: "Prescription Medications",
      description: "Wide range of prescription medications available with proper consultation.",
      icon: "💊",
      color: "from-blue-500 to-indigo-500"
    },
    {
      title: "Medical Equipment",
      description: "Quality medical equipment and devices for home care and professional use.",
      icon: "🩺",
      color: "from-cyan-500 to-teal-500"
    },
    {
      title: "Health Supplements",
      description: "Vitamins, minerals, and health supplements from trusted brands.",
      icon: "🍯",
      color: "from-emerald-500 to-green-500"
    },
    {
      title: "Personal Care",
      description: "Hygiene products, skincare, and personal care items.",
      icon: "🧴",
      color: "from-purple-500 to-fuchsia-500"
    }
  ];

  return (
    <section id="services" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-block px-4 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold mb-4">
            OUR SERVICES
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Premium Healthcare Solutions</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We offer a comprehensive range of healthcare products and services to meet all your medical needs.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
            >
              <div className={`h-2 bg-gradient-to-r ${service.color}`}></div>
              <div className="p-6">
                <div className="w-14 h-14 rounded-full bg-blue-50 flex items-center justify-center text-2xl mb-4">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <button className="text-blue-600 font-medium flex items-center group">
                  Learn more
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-20 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-10 text-white text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <h3 className="text-2xl md:text-3xl font-bold mb-4">Need Custom Medical Solutions?</h3>
          <p className="max-w-2xl mx-auto text-blue-100 mb-6">
            Our team of experts is ready to provide tailored healthcare solutions for your specific needs.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="bg-white text-blue-600 font-bold py-3 px-8 rounded-xl shadow-lg hover:bg-gray-100 transition-colors">
              Contact Our Experts
            </button>
            <button className="bg-transparent border-2 border-white text-white font-bold py-3 px-8 rounded-xl hover:bg-white hover:text-blue-600 transition-colors">
              View Catalog
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;