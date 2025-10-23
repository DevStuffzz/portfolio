// src/components/Dashboard.tsx
import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import ProjectCard from './ProjectCard';
import StackSection from './StackSection';
import Timeline from './Timeline';
import Masonry from 'react-masonry-css';
import { projects } from '../projects';
import { HiMenu, HiX } from 'react-icons/hi';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

type Section = 'projects' | 'about' | 'stack' | 'contact';

const Dashboard: React.FC = () => {
  const [activeSection, setActiveSection] = useState<Section>('about');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const sidebarItems: { label: string; key: Section }[] = [
    { label: 'About', key: 'about' },
    { label: 'Projects', key: 'projects' },
    { label: 'Stack', key: 'stack' },
    { label: 'Contact', key: 'contact' },
  ];

  // === RANDOMIZED FLOATING BLOBS ===
  const blobs = useMemo(
    () =>
      Array.from({ length: 10 }).map(() => ({
        size: 20 + Math.random() * 30, // rem
        color: [
          'rgba(168,85,247,0.12)', // violet-500
          'rgba(192,132,252,0.1)', // purple-400
          'rgba(233,132,252,0.1)', // fuchsia
          'rgba(147,51,234,0.15)', // deep purple
        ][Math.floor(Math.random() * 4)],
        xStart: Math.random() * 100,
        drift: (Math.random() - 0.5) * 40,
        duration: 20 + Math.random() * 20,
        delay: Math.random() * 10,
      })),
    []
  );

  return (
    <motion.div
      className="relative flex h-screen font-sans bg-gray-950 text-gray-200 overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2, ease: 'easeOut' }}
    >
      {/* === BACKGROUND GRADIENT === */}
      <div className="absolute inset-0 bg-gradient-to-tr from-gray-900 via-purple-900/20 to-gray-950 pointer-events-none" />

      {/* === FLOATING BLOBS === */}
      {blobs.map((b, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full mix-blend-screen blur-3xl"
          style={{
            width: `${b.size}rem`,
            height: `${b.size}rem`,
            backgroundColor: b.color,
            left: `${b.xStart}%`,
            bottom: `-20rem`,
          }}
          animate={{
            y: ['100vh', '-30rem'],
            x: [b.xStart + b.drift, b.xStart - b.drift],
            opacity: [0, 0.5, 0],
          }}
          transition={{
            duration: b.duration,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: b.delay,
          }}
        />
      ))}

      {/* === SIDEBAR === */}
      <div
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-gray-900/90 border-r border-purple-800/50 p-6 flex flex-col justify-between backdrop-blur-md transform transition-transform duration-300
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 md:static md:flex`}
      >
        <div>
          <h2 className="text-2xl font-bold mb-6 text-purple-300 mt-8">Corey Beaver</h2>
          <nav className="flex flex-col space-y-3 relative">
            {sidebarItems.map((item) => (
              <button
                key={item.key}
                onClick={() => {
                  setActiveSection(item.key);
                  setSidebarOpen(false);
                }}
                className={`relative text-left px-2 py-2 border-l-2 transition-all duration-300 font-medium ${
                  activeSection === item.key
                    ? 'border-purple-500/70 text-gray-100'
                    : 'border-transparent text-gray-400 hover:border-purple-400/50 hover:text-gray-100'
                }`}
              >
                <span
                  className={`absolute left-0 top-0 h-full w-1 bg-purple-500 rounded transition-all duration-300
                    ${activeSection === item.key ? 'scale-y-100' : 'scale-y-0'}`}
                  style={{ transformOrigin: 'top' }}
                />
                {item.label}
              </button>
            ))}
          </nav>
        </div>
        <div className="mt-6 text-gray-400 text-sm">
          <p>Game Developer</p>
          <p>Fullstack Developer</p>
        </div>
      </div>

      {/* === HAMBURGER MENU === */}
      <button
        className="absolute top-4 left-4 z-50 md:hidden text-gray-200 hover:text-purple-400 transition"
        onClick={() => setSidebarOpen(!sidebarOpen)}
      >
        {sidebarOpen ? <HiX size={28} /> : <HiMenu size={28} />}
      </button>

      {/* === MAIN CONTENT === */}
      <div className="relative z-10 flex-1 p-4 pr-0 mt-8 overflow-auto space-y-8">
        {activeSection === 'projects' && (
          <section id="projects">
            <h3 className="text-3xl font-semibold text-purple-300 mb-6">Projects</h3>
            <Masonry
              breakpointCols={{ default: 3, 1024: 2, 640: 1 }}
              className="flex w-full gap-x-6"
              columnClassName="flex flex-col gap-6"
            >
              {projects.map((p, i) => (
                <ProjectCard key={i} title={p.title} description={p.description} link={p.link} />
              ))}
            </Masonry>
          </section>
        )}

        {activeSection === 'about' && (
          <motion.section
            id="about"
            className="bg-gray-900/80 p-6 mt-8 rounded-xl border border-purple-800/40 hover:border-purple-500/60 transition backdrop-blur-md"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-3xl font-semibold text-purple-300 mb-4">About Me</h3>
            <p className="text-gray-400">
              Hi, I’m Corey Beaver, a Fullstack Developer specializing in React, TypeScript, and
              building modern, responsive applications. I love creating sleek and minimalistic UI
              designs with subtle interactive touches.
            </p>
            <div className="mt-6">
              <Timeline />
            </div>
          </motion.section>
        )}

        {activeSection === 'stack' && <StackSection />}

        {activeSection === 'contact' && (
          <motion.section
            id="contact"
            className="bg-gray-900/80 p-6 mt-8 rounded-xl border border-purple-800/40 hover:border-purple-500/60 transition w-full md:w-1/2 backdrop-blur-md"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-3xl font-semibold text-purple-300 mb-4">Contact</h3>
            <p className="text-gray-400 mb-4">Feel free to reach out via email or through social links.</p>
            <div className="flex space-x-5 mt-4">
              <a href="mailto:cb050129@gmail.com" className="text-gray-400 hover:text-purple-400 transition">
                <FaEnvelope size={22} /> Email
              </a>
              <a
                href="https://github.com/DevStuffzz"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-purple-400 transition"
              >
                <FaGithub size={22} /> Github
              </a>
              <a
                href="https://www.linkedin.com/in/cbeaver05/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-purple-400 transition"
              >
                <FaLinkedin size={22} /> LinkedIn
              </a>
            </div>
          </motion.section>
        )}
      </div>
    </motion.div>
  );
};

export default Dashboard;
