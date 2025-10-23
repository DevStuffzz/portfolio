import React, { useState } from 'react';
import { stackIcons } from '../icons';
import { motion } from 'framer-motion';

const StackSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'frontend' | 'backend' | 'gamedev'>('frontend');

  return (
    <section id="stack">
      <h3 className="text-3xl mt-8 font-semibold text-gray-100 mb-6">Tech Stack</h3>

      {/* Tabs */}
      <div className="flex space-x-4 mb-8">
        {(['frontend', 'backend', 'gamedev'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-5 py-2 rounded-lg font-medium transition-all duration-300 border-b-2 ${
              activeTab === tab
                ? 'border-purple-500/70 text-gray-100'
                : 'border-transparent text-gray-400 hover:border-purple-500/50 hover:text-gray-100'
            }`}
          >
            {tab === 'frontend' ? 'Frontend' : tab === 'backend' ? 'Backend' : 'Game Dev'}
          </button>
        ))}
      </div>

      {/* Tech Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
        {stackIcons[activeTab].map((tech, i) => {
          const Icon = tech.icon;
          return (
            <motion.div
              key={i}
              className="relative group p-5 rounded-xl border border-white/10 bg-white/5 backdrop-blur-md 
                         hover:border-purple-500/50 hover:bg-white/10 hover:shadow-[0_0_30px_rgba(168,85,247,0.25)]
                         transition transform hover:-translate-y-1 flex flex-col items-center justify-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              whileHover={{ scale: 1.05 }}
            >
              {/* Glow overlay */}
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-purple-500/10 to-fuchsia-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              <Icon className="text-4xl text-gray-100 mb-2 relative z-10" />
              <div className="text-gray-200 font-medium relative z-10">{tech.name}</div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default StackSection;
