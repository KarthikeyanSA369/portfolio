/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  User, 
  Code, 
  Briefcase, 
  Mail, 
  Phone, 
  ChevronRight, 
  Github, 
  Linkedin, 
  Cpu,
  Database,
  Layers,
  Terminal,
  BrainCircuit
} from 'lucide-react';

const GlassCard = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className={`bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 shadow-xl ${className}`}
  >
    {children}
  </motion.div>
);

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 className="text-3xl md:text-4xl font-bold mb-8 text-white flex items-center gap-3">
    <span className="w-8 h-1 bg-indigo-500 rounded-full"></span>
    {children}
  </h2>
);

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      const sections = ['home', 'about', 'skills', 'projects', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top >= -100 && rect.top <= 300;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const skills = [
    { name: 'Full Stack Development', icon: <Layers className="w-5 h-5" /> },
    { name: 'Machine Learning', icon: <BrainCircuit className="w-5 h-5" /> },
    { name: 'AI-based Projects', icon: <Cpu className="w-5 h-5" /> },
    { name: 'Data Science', icon: <Database className="w-5 h-5" /> },
    { name: 'Data Analysis', icon: <Terminal className="w-5 h-5" /> },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-slate-200 selection:bg-indigo-500/30">
      {/* Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/10 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-violet-600/10 blur-[120px] rounded-full"></div>
      </div>

      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-black/50 backdrop-blur-lg py-4 border-b border-white/5' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-xl font-bold bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent"
          >
            SAK.
          </motion.div>
          <div className="hidden md:flex items-center gap-8">
            {['home', 'about', 'skills', 'projects', 'contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollTo(item)}
                className={`capitalize text-sm font-medium transition-colors hover:text-indigo-400 ${activeSection === item ? 'text-indigo-400' : 'text-slate-400'}`}
              >
                {item}
              </button>
            ))}
          </div>
          <button 
            onClick={() => scrollTo('contact')}
            className="px-5 py-2 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition-all shadow-lg shadow-indigo-500/20"
          >
            Hire Me
          </button>
        </div>
      </nav>

      <main className="relative z-10">
        {/* Hero Section */}
        <section id="home" className="min-h-screen flex items-center justify-center px-6 pt-20">
          <div className="max-w-4xl text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-block px-4 py-1.5 mb-6 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold tracking-wider uppercase"
            >
              Welcome to my portfolio
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-7xl font-bold mb-6 text-white tracking-tight"
            >
              I'm <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-indigo-400 bg-clip-text text-transparent">S.A. Karthikeyan</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed"
            >
              AI and Data Science student interested in Data Science, Machine Learning, and AI.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-wrap items-center justify-center gap-4"
            >
              <button 
                onClick={() => scrollTo('projects')}
                className="px-8 py-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition-all flex items-center gap-2 group shadow-xl shadow-indigo-500/20"
              >
                View Projects
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button 
                onClick={() => scrollTo('about')}
                className="px-8 py-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold transition-all"
              >
                About Me
              </button>
            </motion.div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-24 px-6 max-w-7xl mx-auto">
          <SectionTitle>About Me</SectionTitle>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <GlassCard className="relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 blur-3xl rounded-full -mr-16 -mt-16"></div>
              <div className="flex items-start gap-4 mb-6">
                <div className="p-3 rounded-xl bg-indigo-500/20 text-indigo-400">
                  <User className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-1">Education</h3>
                  <p className="text-slate-400 text-sm">VSB College of Engineering Technical Campus</p>
                </div>
              </div>
              <p className="text-slate-300 leading-relaxed mb-6">
                I am a student at VSB College of Engineering Technical Campus, Coimbatore, affiliated with Anna University. 
                I am studying Artificial Intelligence and Data Science (Batch 2024–2028).
              </p>
              <p className="text-slate-300 leading-relaxed">
                I am passionate about building AI-based applications, machine learning projects, and data science solutions. 
                My goal is to leverage technology to solve real-world problems.
              </p>
            </GlassCard>
            <div className="space-y-6">
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-indigo-500/30 transition-colors">
                <h4 className="text-white font-bold mb-2 flex items-center gap-2">
                  <Code className="w-5 h-5 text-indigo-400" />
                  Development
                </h4>
                <p className="text-slate-400 text-sm">Focused on creating robust full-stack applications with modern technologies.</p>
              </div>
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-violet-500/30 transition-colors">
                <h4 className="text-white font-bold mb-2 flex items-center gap-2">
                  <BrainCircuit className="w-5 h-5 text-violet-400" />
                  AI & ML
                </h4>
                <p className="text-slate-400 text-sm">Exploring deep learning, neural networks, and predictive modeling.</p>
              </div>
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-blue-500/30 transition-colors">
                <h4 className="text-white font-bold mb-2 flex items-center gap-2">
                  <Database className="w-5 h-5 text-blue-400" />
                  Data Science
                </h4>
                <p className="text-slate-400 text-sm">Analyzing complex datasets to extract meaningful insights and trends.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-24 px-6 bg-white/[0.02]">
          <div className="max-w-7xl mx-auto">
            <SectionTitle>My Skills</SectionTitle>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group p-8 rounded-2xl bg-white/5 border border-white/10 hover:bg-indigo-500/5 hover:border-indigo-500/30 transition-all cursor-default"
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 bg-white/5 group-hover:bg-indigo-500/20 text-slate-300 group-hover:text-indigo-400 transition-colors`}>
                    {skill.icon}
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{skill.name}</h3>
                  <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden mt-4">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: '85%' }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.5 }}
                      className="h-full bg-indigo-500 rounded-full"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-24 px-6 max-w-7xl mx-auto">
          <SectionTitle>Projects</SectionTitle>
          <GlassCard className="text-center py-20 border-dashed border-2 border-white/10">
            <div className="w-20 h-20 bg-indigo-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Briefcase className="w-10 h-10 text-indigo-400" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Coming Soon</h3>
            <p className="text-slate-400 max-w-md mx-auto italic">
              “Projects will be added after completion of my final year project.”
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <div className="w-2 h-2 rounded-full bg-indigo-500 animate-bounce"></div>
              <div className="w-2 h-2 rounded-full bg-indigo-500 animate-bounce delay-100"></div>
              <div className="w-2 h-2 rounded-full bg-indigo-500 animate-bounce delay-200"></div>
            </div>
          </GlassCard>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-24 px-6 max-w-7xl mx-auto">
          <SectionTitle>Get In Touch</SectionTitle>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <p className="text-slate-400 mb-10 leading-relaxed">
                I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
              </p>
              <div className="space-y-6">
                <a href="tel:+919629012605" className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-indigo-500/30 transition-all group">
                  <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white transition-all">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">Phone</p>
                    <p className="text-white font-medium">+91 9629012605</p>
                  </div>
                </a>
                <a href="mailto:karthikeyansa369@gmail.com" className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-violet-500/30 transition-all group">
                  <div className="w-12 h-12 rounded-xl bg-violet-500/10 flex items-center justify-center text-violet-400 group-hover:bg-violet-500 group-hover:text-white transition-all">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">Email</p>
                    <p className="text-white font-medium">karthikeyansa369@gmail.com</p>
                  </div>
                </a>
              </div>
              
              <div className="flex gap-4 mt-10">
                <a href="#" className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-indigo-600 transition-all">
                  <Github className="w-5 h-5" />
                </a>
                <a href="#" className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-indigo-600 transition-all">
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>
            
            <GlassCard>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm text-slate-400 ml-1">Name</label>
                    <input type="text" className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-indigo-500 outline-none transition-all text-white" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm text-slate-400 ml-1">Email</label>
                    <input type="email" className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-indigo-500 outline-none transition-all text-white" placeholder="john@example.com" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-slate-400 ml-1">Subject</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-indigo-500 outline-none transition-all text-white" placeholder="Project Inquiry" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-slate-400 ml-1">Message</label>
                  <textarea rows={4} className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-indigo-500 outline-none transition-all text-white resize-none" placeholder="Your message here..."></textarea>
                </div>
                <button className="w-full py-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold transition-all shadow-lg shadow-indigo-500/20">
                  Send Message
                </button>
              </form>
            </GlassCard>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/5 text-center">
        <p className="text-slate-500 text-sm">
          © {new Date().getFullYear()} S.A. Karthikeyan. Built with React & Tailwind.
        </p>
      </footer>
    </div>
  );
}
