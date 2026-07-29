import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { UserDetails } from '../types';
import { playSound } from '../lib/utils';
import { Bot, Sparkles, Rocket } from 'lucide-react';

interface WelcomeScreenProps {
  onStart: (details: UserDetails) => void;
}

export function WelcomeScreen({ onStart }: WelcomeScreenProps) {
  const [details, setDetails] = useState<UserDetails>({
    name: '',
    rollNumber: '',
    className: '6',
    schoolName: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    playSound('start');
    onStart(details);
  };

  return (
    <div className="min-h-screen bg-[#0A0B1E] flex flex-col items-center justify-center p-4 relative overflow-hidden font-sans">
      
      {/* Animated Background Elements */}
      <div className="absolute top-10 left-10 w-32 h-32 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-10 right-10 w-48 h-48 bg-cyan-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-500/5 rounded-full blur-3xl"></div>

      {/* Floating Robots/Icons */}
      <motion.div 
        animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }} 
        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
        className="absolute top-20 right-20 text-cyan-400 opacity-50"
      >
        <Bot size={64} />
      </motion.div>
      <motion.div 
        animate={{ y: [0, 20, 0], rotate: [0, -10, 0] }} 
        transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
        className="absolute bottom-32 left-20 text-purple-400 opacity-50"
      >
        <Rocket size={48} />
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 w-full max-w-md"
      >
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-3xl shadow-2xl text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", bounce: 0.5, delay: 0.2 }}
            className="w-20 h-20 bg-gradient-to-br from-cyan-400 to-purple-500 rounded-2xl mx-auto flex items-center justify-center shadow-lg shadow-cyan-500/30 mb-6"
          >
            <Bot size={40} className="text-white" />
          </motion.div>
          
          <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 mb-2">
            AI & Robotics
          </h1>
          <p className="text-gray-300 mb-8 font-medium tracking-wide">Class 6 Learning Mission</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1 text-left">
              <label className="text-sm text-cyan-300 font-semibold uppercase tracking-wider ml-1">Student Name</label>
              <input
                required
                type="text"
                placeholder="Enter your name"
                value={details.name}
                onChange={e => setDetails({...details, name: e.target.value})}
                className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all"
              />
            </div>
            
            <div className="space-y-1 text-left">
              <label className="text-sm text-cyan-300 font-semibold uppercase tracking-wider ml-1">Roll Number</label>
              <input
                required
                type="text"
                placeholder="e.g. 101"
                value={details.rollNumber}
                onChange={e => setDetails({...details, rollNumber: e.target.value})}
                className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all"
              />
            </div>

            <div className="space-y-1 text-left">
              <label className="text-sm text-cyan-300 font-semibold uppercase tracking-wider ml-1">School Name</label>
              <input
                required
                type="text"
                placeholder="Enter school name"
                value={details.schoolName}
                onChange={e => setDetails({...details, schoolName: e.target.value})}
                className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all"
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              className="w-full mt-6 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white font-bold py-4 rounded-xl shadow-lg shadow-cyan-500/30 flex items-center justify-center gap-2 text-lg tracking-wide group"
            >
              Start Mission <Sparkles size={20} className="group-hover:animate-spin" />
            </motion.button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
