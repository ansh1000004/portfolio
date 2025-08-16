import React from 'react';
import { motion } from 'framer-motion';

const Education: React.FC = () => {
  const education = [
    {
      type: "Degree",
      title: "Integrated MBA",
      institution: "NIIT University",
      period: "2022 - 2026",
      details: "CGPA: 9.29",
      icon: "🎓"
    },
    {
      type: "Certification",
      title: "Google Data Analytics",
      institution: "Google",
      period: "July 2024",
      details: "Professional certification in data analytics",
      icon: "📊"
    },
    {
      type: "Certification",
      title: "Analysing & Visualising Data with Microsoft Power BI",
      institution: "Microsoft",
      period: "June 2024",
      details: "Data visualization and analysis certification",
      icon: "📈"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6
      }
    }
  };

  return (
    <section id="education" className="section-padding">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Education & Certifications</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary-600 to-primary-400 mx-auto rounded-full" />
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {education.map((item, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ 
                scale: 1.05,
                transition: { duration: 0.3 }
              }}
              className="bg-white dark:bg-dark-700 p-8 rounded-2xl shadow-lg card-hover"
            >
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full flex items-center justify-center text-2xl text-white mr-4">
                  {item.icon}
                </div>
                <div>
                  <span className="text-sm font-semibold text-primary-600 dark:text-primary-400 uppercase tracking-wide">
                    {item.type}
                  </span>
                </div>
              </div>

              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                {item.title}
              </h3>
              
              <h4 className="text-lg font-semibold text-primary-600 dark:text-primary-400 mb-2">
                {item.institution}
              </h4>
              
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                {item.period}
              </p>
              
              <p className="text-gray-700 dark:text-gray-300">
                {item.details}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
