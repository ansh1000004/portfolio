import React from 'react';
import { motion } from 'framer-motion';

const Experience: React.FC = () => {
  const experiences = [
    {
      title: "Data Analyst Intern",
      company: "Prime Trigen Wealth Ltd.",
      period: "June - July 2025",
      description: [
        "Worked on AI-driven wealth management instruments",
        "Created Excel charts and comparisons for data visualization",
        "Studied various wealth instruments and learned customer advisory skills"
      ]
    },
    {
      title: "Integrated MBA Student",
      company: "NIIT University",
      period: "2022 - 2026",
      description: [
        "Maintaining strong academic record with CGPA 9.29",
        "Specializing in data analytics, machine learning, and business strategy",
        "Actively participating in various management societies and events"
      ]
    },
    {
      title: "Positions of Responsibility",
      company: "Various Organizations",
      period: "2022 - Present",
      description: [
        "Coordinator – Electoral Literacy Club",
        "Volunteer – Agraga Management Society (Convocation, procurement)",
        "Event Curation Volunteer – Sinusoid Fest"
      ]
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6
      }
    }
  };

  return (
    <section id="experience" className="section-padding">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Experience</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary-600 to-primary-400 mx-auto rounded-full" />
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="relative"
        >
          {/* Timeline Line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-600 to-primary-400 hidden lg:block" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="relative lg:grid lg:grid-cols-2 lg:gap-8 items-center"
              >
                {/* Timeline Dot */}
                <div className="absolute left-6 top-6 w-4 h-4 bg-primary-600 rounded-full border-4 border-white dark:border-dark-900 shadow-lg hidden lg:block" />

                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className={`bg-white dark:bg-dark-700 p-8 rounded-2xl shadow-lg card-hover ${
                    index % 2 === 0 ? 'lg:mr-8' : 'lg:ml-8 lg:col-start-2'
                  }`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                        {exp.title}
                      </h3>
                      <h4 className="text-lg font-semibold text-primary-600 dark:text-primary-400 mb-1">
                        {exp.company}
                      </h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {exp.period}
                      </p>
                    </div>
                  </div>
                  
                  <ul className="space-y-2">
                    {exp.description.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-start">
                        <span className="text-primary-600 dark:text-primary-400 mr-3 mt-1">▸</span>
                        <span className="text-gray-700 dark:text-gray-300">{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
