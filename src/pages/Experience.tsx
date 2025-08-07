import { motion } from 'framer-motion';
import { Calendar, MapPin, ChevronRight } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      title: "Software Team Member",
      organization: "Dronaid",
      location: "Manipal, India",
      duration: "August 2024 - Present",
      type: "Professional",
      achievements: [
        "Contributed to the development of a patented system for portable control and management of UAV operations (Indian Patent Application No. 202541052170 A).",
        "Integrated satellite view feature enabling multi-drone tracking with precise geospatial mapping, improving navigation accuracy and reducing response time by 30%.",
        "Developed Ground Control Station (GCS) application for real-time UAV telemetry, control, and mission planning on mobile devices.",
        "Built a real-time video streaming platform with live chat and user authentication, enabling seamless broadcast and interaction between streamers and viewers."
      ]
    },
    {
      title: "Coding And Development Head",
      organization: "TDA Manipal",
      location: "Manipal, India",
      duration: "August 2024 - Present",
      type: "Leadership",
      achievements: [
        "Led a 7-week App Development Bootcamp engaging 380+ participants through hands-on training in Flutter, React Native, and Firebase.",
        "Successfully organized MoralMetrics, a National level Data Hackathon that garnered over 180 registrations.",
        "Conducted DataVista Hackathon on Kaggle with 300+ registrations, enhancing community engagement and innovation.",
        "Promoted from Managing Committee Member to Head position in May 2025."
      ]
    },
  ];

  return (
    <div className="pt-16">
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
              Experience
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              My journey through professional roles and leadership positions.
            </p>
          </motion.div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-200"></div>

            {experiences.map((experience, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative mb-12 last:mb-0"
              >
                {/* Timeline dot */}
                <div className="absolute left-6 w-4 h-4 bg-blue-600 rounded-full border-4 border-white shadow-lg"></div>

                {/* Content */}
                <div className="ml-20">
                  <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow duration-300">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-1">
                          {experience.title}
                        </h3>
                        <p className="text-lg font-semibold text-blue-600 mb-2">
                          {experience.organization}
                        </p>
                      </div>
                      <span className={`inline-block px-3 py-1 text-xs font-medium rounded-full ${
                        experience.type === 'Professional' ? 'bg-green-100 text-green-800' :
                        experience.type === 'Leadership' ? 'bg-purple-100 text-purple-800' :
                        'bg-blue-100 text-blue-800'
                      }`}>
                        {experience.type}
                      </span>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 text-sm text-gray-600 mb-4">
                      <div className="flex items-center">
                        <Calendar size={16} className="mr-2" />
                        {experience.duration}
                      </div>
                      <div className="flex items-center">
                        <MapPin size={16} className="mr-2" />
                        {experience.location}
                      </div>
                    </div>

                    <div className="space-y-3">
                      {experience.achievements.map((achievement, idx) => (
                        <div key={idx} className="flex items-start">
                          <ChevronRight size={16} className="text-blue-600 mt-0.5 mr-2 flex-shrink-0" />
                          <p className="text-gray-700 text-sm leading-relaxed">
                            {achievement}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Experience;