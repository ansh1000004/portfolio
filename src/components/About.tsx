import React from 'react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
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
    <section id="about" className="section-padding bg-blue-50 dark:bg-dark-800">
      <div className="container-max">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="text-center mb-16"
        >
          <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-bold mb-4">
            About Me
          </motion.h2>
          <motion.div
            variants={itemVariants}
            className="w-24 h-1 bg-gradient-to-r from-primary-600 to-primary-400 mx-auto rounded-full"
          />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.p variants={itemVariants} className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
              I am Ansh Bansal, an Integrated MBA student (2022–2026) at NIIT University with a strong academic record (CGPA 9.29). 
              Based in Ghaziabad, Uttar Pradesh, India, I am passionate about data analytics, machine learning, project management, and business strategy.
            </motion.p>
            
            <motion.p variants={itemVariants} className="text-lg text-gray-700 dark:text-gray-300 mb-8 leading-relaxed">
              As a detail-oriented, analytical thinker and team player with strong communication skills, I believe in continuous learning 
              and staying updated with the latest industry trends and best practices in data analytics and business intelligence.
            </motion.p>

            {/* Stats */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-3 gap-6"
            >
              <div className="text-center p-6 bg-white dark:bg-dark-700 rounded-xl shadow-lg card-hover">
                <div className="text-3xl font-bold gradient-text mb-2">9.29</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">CGPA</div>
              </div>
              <div className="text-center p-6 bg-white dark:bg-dark-700 rounded-xl shadow-lg card-hover">
                <div className="text-3xl font-bold gradient-text mb-2">3+</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Projects</div>
              </div>
              <div className="text-center p-6 bg-white dark:bg-dark-700 rounded-xl shadow-lg card-hover">
                <div className="text-3xl font-bold gradient-text mb-2">10+</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Skills</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Visual Element */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative w-full h-96 bg-gradient-to-br from-primary-500 to-primary-700 rounded-2xl shadow-2xl overflow-hidden">
              {/* Animated Background */}
              <motion.div
                animate={{
                  rotate: [0, 360],
                }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: "linear"
                }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
              />
              
              {/* Content */}
              <div className="relative z-10 h-full flex items-center justify-center">
                <div className="text-center text-white">
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="text-6xl mb-4"
                  >
                    📊
                  </motion.div>
                  <h3 className="text-2xl font-bold mb-2">Data Analytics</h3>
                  <p className="text-primary-100">Transforming insights into action</p>
                </div>
              </div>

              {/* Floating Elements */}
              <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute top-8 left-8 w-4 h-4 bg-white/30 rounded-full"
              />
              <motion.div
                animate={{ y: [0, 20, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute bottom-8 right-8 w-6 h-6 bg-white/20 rounded-full"
              />
              <motion.div
                animate={{ x: [0, 15, 0] }}
                transition={{ duration: 3.5, repeat: Infinity }}
                className="absolute top-1/2 left-4 w-3 h-3 bg-white/40 rounded-full"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
