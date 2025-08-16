import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Skills: React.FC = () => {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const skillCategories = [
    {
      title: "Technical Skills",
      skills: [
        { name: "Python", level: 90, description: "Data analysis, automation, and machine learning" },
        { name: "R Programming", level: 85, description: "Statistical analysis and data visualization" },
        { name: "Power BI", level: 88, description: "Business intelligence and data visualization" },
        { name: "Statistical Analysis", level: 92, description: "Advanced statistical modeling and hypothesis testing" }
      ]
    },
    {
      title: "Professional Skills",
      skills: [
        { name: "Project Management", level: 85, description: "Agile methodologies and team coordination" },
        { name: "Team Management", level: 80, description: "Leadership and collaboration skills" },
        { name: "Communication", level: 90, description: "Written and verbal communication excellence" },
        { name: "Time Management", level: 88, description: "Efficient task prioritization and execution" }
      ]
    },
    {
      title: "Tools & Software",
      skills: [
        { name: "Microsoft Office", level: 95, description: "Excel, PowerPoint, Word, and Access" },
        { name: "Prompt Engineering", level: 82, description: "AI/ML prompt optimization and design" },
        { name: "Canva", level: 85, description: "Graphic design and visual content creation" },
        { name: "Excel", level: 90, description: "Advanced data analysis and modeling" }
      ]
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

  const categoryVariants = {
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
    <section id="skills" className="section-padding bg-blue-50 dark:bg-dark-800">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Skills & Technologies</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary-600 to-primary-400 mx-auto rounded-full" />
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="grid lg:grid-cols-3 gap-8"
        >
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              variants={categoryVariants}
              className="bg-white dark:bg-dark-700 p-8 rounded-2xl shadow-lg"
            >
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">
                {category.title}
              </h3>

              <div className="space-y-6">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="relative">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium text-gray-900 dark:text-white">
                        {skill.name}
                      </span>
                      <span className="text-sm text-primary-600 dark:text-primary-400 font-semibold">
                        {skill.level}%
                      </span>
                    </div>

                    <div 
                      className="relative h-3 bg-gray-200 dark:bg-dark-600 rounded-full overflow-hidden"
                      onMouseEnter={() => setHoveredSkill(skill.name)}
                      onMouseLeave={() => setHoveredSkill(null)}
                    >
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: skillIndex * 0.1 }}
                        className="h-full bg-gradient-to-r from-primary-500 to-primary-600 rounded-full"
                      />
                    </div>

                    {/* Tooltip */}
                    {hoveredSkill === skill.name && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="absolute z-10 px-3 py-2 bg-gray-900 dark:bg-dark-900 text-white text-sm rounded-lg shadow-lg -top-12 left-1/2 transform -translate-x-1/2 whitespace-nowrap"
                      >
                        {skill.description}
                        <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900 dark:border-t-dark-900"></div>
                      </motion.div>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
