import { motion } from 'motion/react';
import { UserDetails } from '../types';
import { playSound } from '../lib/utils';
import { Clock, Target, ShieldAlert, Award, Play } from 'lucide-react';

interface InstructionsScreenProps {
  details: UserDetails;
  onProceed: () => void;
}

export function InstructionsScreen({ details, onProceed }: InstructionsScreenProps) {
  const handleProceed = () => {
    playSound('click');
    onProceed();
  };

  const rules = [
    { icon: <Clock className="text-cyan-400" size={24} />, title: "Time Limit", desc: "30 Minutes" },
    { icon: <Target className="text-purple-400" size={24} />, title: "Total Questions", desc: "60 Questions" },
    { icon: <ShieldAlert className="text-green-400" size={24} />, title: "No Negative Marking", desc: "Guess freely!" },
    { icon: <Award className="text-yellow-400" size={24} />, title: "Rewards", desc: "Earn XP, Coins & Badges" },
  ];

  const missions = [
    { title: "Mission 1", name: "📊 Google Sheets Master" },
    { title: "Mission 2", name: "🤖 AI Explorer" },
    { title: "Mission 3", name: "🚀 AI in Real Life" },
  ];

  return (
    <div className="min-h-screen bg-[#0A0B1E] flex flex-col items-center justify-center p-4 relative overflow-hidden font-sans text-white">
      {/* Background */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10"></div>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-2xl bg-white/5 backdrop-blur-lg border border-white/10 p-8 rounded-3xl shadow-2xl"
      >
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-2">Welcome, <span className="text-cyan-400">{details.name}</span>!</h2>
          <p className="text-gray-400">Agent ID: {details.rollNumber} | Sector: {details.schoolName}</p>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-8">
          {rules.map((rule, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-black/30 border border-white/5 p-4 rounded-2xl flex items-center gap-4"
            >
              <div className="p-3 bg-white/5 rounded-xl">{rule.icon}</div>
              <div>
                <div className="text-sm text-gray-400">{rule.title}</div>
                <div className="font-bold">{rule.desc}</div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mb-8">
          <h3 className="text-xl font-bold text-center mb-4 text-purple-400">Your Missions</h3>
          <div className="flex flex-col gap-3">
            {missions.map((mission, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + (i * 0.1) }}
                className="bg-gradient-to-r from-purple-900/40 to-blue-900/40 border border-purple-500/20 p-4 rounded-xl flex items-center justify-between"
              >
                <span className="font-bold text-gray-300">{mission.title}</span>
                <span className="font-bold text-lg">{mission.name}</span>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleProceed}
          className="w-full bg-cyan-500 hover:bg-cyan-400 text-black font-extrabold py-5 rounded-2xl shadow-lg shadow-cyan-500/20 flex items-center justify-center gap-3 text-xl tracking-wider transition-colors"
        >
          <Play fill="currentColor" /> INITIATE LAUNCH SEQUENCE
        </motion.button>
      </motion.div>
    </div>
  );
}
