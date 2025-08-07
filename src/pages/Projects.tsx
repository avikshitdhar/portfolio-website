import { motion } from 'framer-motion';
import { Github, ExternalLink, Smartphone, Plane, Users } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: "Ground Control Services Application",
      description: "Cross-platform GCS application using Flutter and Firebase for medical drone logistics, enabling operators to control and monitor multiple drones via portable devices.",
      icon: <Plane size={24} />,
      techStack: ["Flutter", "Firebase", "Dart"],
      github: "https://github.com/Project-Dronaid/GCS-Application/tree/avikshit",
      features: [
        "Real-time telemetry visualization",
        "Live location tracking and altitude monitoring",
        "Mission planning and flight mode switching",
        "Emergency landing protocols"
      ]
    },
    {
      title: "Elderly - App for the Elderly",
      description: "Mobile app tailored for senior citizens with 6 essential features including medical reminders, emergency contacts, bill management, and entertainment.",
      icon: <Smartphone size={24} />,
      techStack: ["FlutterFlow", "Flutter", "Dart"],
      github: "https://github.com/avikshitdhar/elderly_app",
      features: [
        "Medical reminders system",
        "Emergency contacts management",
        "Bill management system",
        "User-friendly design for seniors"
      ]
    },
    {
      title: "Streamer - Live Streaming App",
      description: "Live streaming platform where users can watch, interact with, and broadcast content with real-time chat and screen sharing capabilities.",
      icon: <Users size={24} />,
      techStack: ["Flutter", "Firebase", "Agora"],
      github: "https://github.com/avikshitdhar/streamer-app",
      features: [
        "Live streaming capabilities",
        "Real-time chat system",
        "Screen sharing functionality",
        "Cross-platform compatibility"
      ]
    },    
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
              My Projects
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              A collection of applications I've built using modern technologies, 
              focusing on user experience and innovative solutions.
            </p>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 mr-4">
                    {project.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900">{project.title}</h3>
                </div>
                
                <p className="text-gray-600 mb-4 line-clamp-3">
                  {project.description}
                </p>

                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-gray-900 mb-2">Key Features:</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    {project.features.slice(0, 2).map((feature, idx) => (
                      <li key={idx} className="flex items-center">
                        <div className="w-1 h-1 bg-blue-600 rounded-full mr-2"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mb-6">
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-xs font-medium bg-gray-100 text-gray-700 rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex space-x-3">
                  <a
                    href={project.github}
                    className="flex-1 flex items-center justify-center px-4 py-2 bg-blue-600 text-white border border-gray-300 text-gray-700 rounded-lg hover:border-gray-400 hover:text-gray-900 transition-colors"
                  >
                    <Github size={16} className="mr-2" />
                    Code
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Projects;