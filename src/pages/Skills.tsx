import { motion } from 'framer-motion';
import { Code, Database, Smartphone, Globe, Award, Wrench } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      icon: <Code size={24} />,
      skills: ["C++/C", "Java", "Python", "JavaScript", "Dart"]
    },
    {
      title: "App Development",
      icon: <Smartphone size={24} />,
      skills: ["Flutter", "Firebase", "FlutterFlow"]
    },
    {
      title: "Web Development",
      icon: <Globe size={24} />,
      skills: ["HTML", "CSS", "JavaScript", "Node.js", "Express.js", "React.js"]
    },
    {
      title: "Database",
      icon: <Database size={24} />,
      skills: ["MySQL", "SQL Plus", "MongoDB", "Firebase"]
    },
    {
      title: "Developer Tools",
      icon: <Wrench size={24} />,
      skills: ["VS Code", "Git", "GitHub", "Android Studio"]
    },
    {
      title: "Certifications",
      icon: <Award size={24} />,
      skills: [
        "Python for Data Science, AI and Development (IBM)",
        "Linear Algebra for Machine Learning (DeepLearning.AI)",
        "Supervised Machine Learning (Stanford University)",
        "Advanced Learning Algorithms (Stanford University)",
        "Crash Course on Python (Google)"
      ]
    }
  ];

  return (
    <div className="pt-16">
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
              Technical Skills
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              A comprehensive overview of my technical expertise across various domains of software development.
            </p>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {skillCategories.map((category, index) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 mr-4">
                    {category.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900">{category.title}</h3>
                </div>

                <div className="space-y-3">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      whileHover={{ scale: 1.02 }}
                      transition={{ duration: 0.3, delay: skillIndex * 0.05 }}
                      className={`${
                        category.title === 'Certifications' 
                          ? 'p-3 bg-gray-50 rounded-lg text-sm text-gray-700 leading-relaxed'
                          : 'inline-block px-4 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium mr-2 mb-2 hover:bg-blue-100 transition-colors cursor-default'
                      }`}
                    >
                      {skill}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Additional Skills Summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-16 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8 text-center"
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Continuous Learning
            </h3>
            <p className="text-gray-700 max-w-3xl mx-auto leading-relaxed">
              I'm constantly expanding my skill set through hands-on projects, online courses, and 
              staying up-to-date with the latest technologies. My experience ranges from mobile app 
              development to web technologies, with a strong focus on creating innovative solutions 
              for real-world problems.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Skills;