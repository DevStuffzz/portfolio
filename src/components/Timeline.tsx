import React from 'react';
import { motion } from 'framer-motion';

interface TimelineItem {
  year: string;
  title: string;
  description: string;
}

const timelineData: TimelineItem[] = [
  {
    year: '2023–Present',
    title: 'Web Development',
    description:
      'Focused on building fullstack applications using React, TypeScript, and Node.js. Designing modern, responsive interfaces with refined user experiences.',
  },
  {
    year: '2018–2022',
    title: 'Game Development',
    description:
      'Developed games in Unity and Godot using C#, C++, and OpenGL. Specialized in gameplay mechanics, visual polish, and performance optimization.',
  },
];

const Timeline: React.FC = () => {
  return (
    <div className="relative border-l border-white/10 ml-4">
      {timelineData.map((item, index) => (
        <motion.div
          key={index}
          className="mb-10 ml-6 relative group"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: index * 0.2 }}
        >
          {/* Glowing node */}
          <span className="absolute -left-4 top-1 w-3.5 h-3.5 rounded-full bg-gradient-to-br from-purple-500 to-fuchsia-400 shadow-[0_0_12px_rgba(168,85,247,0.6)] border border-white/20"></span>

          {/* Card Content */}
          <div className="relative bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-5 transition transform hover:-translate-y-1 hover:shadow-[0_0_25px_rgba(168,85,247,0.2)]">
            {/* Accent glow */}
            <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-purple-500/5 to-fuchsia-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

            <p className="text-purple-400 font-semibold mb-1 relative z-10">{item.year}</p>
            <h4 className="text-gray-100 text-xl font-bold relative z-10">{item.title}</h4>
            <p className="text-gray-300 relative z-10">{item.description}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default Timeline;
