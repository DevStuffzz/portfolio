import React from 'react';
import { motion } from 'framer-motion';

type ProjectCardProps = {
  title: string;
  description: string;
  link: string;
};

const ProjectCard: React.FC<ProjectCardProps> = ({ title, description, link }) => {
  return (
    <motion.a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="relative block p-6 rounded-xl border border-white/10 bg-white/5 backdrop-blur-md 
                 hover:border-purple-500/50 hover:bg-white/10 hover:shadow-[0_0_30px_rgba(168,85,247,0.25)] 
                 transition transform hover:-translate-y-1 mt-4 mr-2"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.03 }}
      transition={{ duration: 0.3 }}
    >
      {/* Optional glowing accent line */}
      <div className="absolute inset-0 rounded-xl pointer-events-none bg-gradient-to-br from-purple-500/10 to-fuchsia-500/10 opacity-0 hover:opacity-100 transition-opacity duration-500"></div>

      <h4 className="relative text-xl font-semibold text-gray-100 mb-2 hover:text-purple-300 transition">
        {title}
      </h4>
      <p className="relative text-gray-300">{description}</p>
    </motion.a>
  );
};

export default ProjectCard;
