'use client'
import React from "react";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.05, duration: 0.4 },
  }),
};

const ServicesPage: React.FC = () => {
  const coreServices = [
    "Sponsorship and commercialisation audit",
    "Sponsorship and commercialisation strategy",
    "Sponsor seeking",
    "Sponsorship management",
    "Sponsorship activation",
    "Sponsorship creation",
    "Sponsorship feasibility studies",
    "Sponsorship evaluation",
    "Sponsorship servicing",
    "Competitive analysis",
    "Sponsorship evaluation and pricing",
    "Property creation",
    "Strategic development",
    "Sponsorship implementation",
    "Training of personnel",
    "Sponsorship exploitation",
    "Integrated marketing programmes",
    "Devising, managing and maximising sponsorship programmes",
  ];

  const incomeStreams = [
    "Advertising",
    "ATMs",
    "Retail merchandising units",
    "Vending",
    "Enhanced deals from suppliers",
    "Car valet",
    "Casual leasing",
    "Building wraps",
    "Wireless masts",
  ];

  return (
    <div className="bg-white text-gray-800">
      {/* Hero */}
      <motion.section
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-gradient-to-r from-teal-600 to-blue-700 text-white py-20 px-6 md:px-12 lg:px-32 text-center"
      >
        <h1 className="text-4xl font-bold mb-4">Advertising By Association</h1>
        <p className="text-lg max-w-3xl mx-auto">
        At Central Payments Office, we work with both sponsors and sponsor seekers. Our strategic and tailored services help maximize sponsorship value, revenue, and long-term partnerships.
        </p>
      </motion.section>

      {/* Core Services */}
      <section className="py-16 px-6 md:px-12 lg:px-32">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-2xl font-bold mb-8 text-center"
        >
          Our Core Advertising By Association Services
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 text-gray-700 text-[15px]">
          {coreServices.map((item, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={i}
              className="border-l-4 border-teal-500 pl-4"
            >
              {item}
            </motion.div>
          ))}
        </div>
      </section>

      {/* Additional Streams */}
      <section className="bg-gray-50 py-16 px-6 md:px-12 lg:px-32">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-2xl font-bold mb-6 text-center"
        >
          Additional Commercialisation Opportunities
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-center mb-10 text-gray-600 max-w-3xl mx-auto"
        >
          We help clients secure, manage, and maximise income streams beyond sponsorship.
        </motion.p>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 text-gray-700 text-[15px]">
          {incomeStreams.map((item, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={i}
              className="bg-white border shadow-sm p-4 rounded-lg text-center"
            >
              {item}
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;
