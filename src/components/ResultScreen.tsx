import { useEffect } from 'react';
import { motion } from 'motion/react';
import { UserStats, UserDetails, Question, LeaderboardEntry } from '../types';
import { playSound } from '../lib/utils';
import { Award, RefreshCcw, Download, Trophy, Target, Clock, Zap, Star } from 'lucide-react';
import confetti from 'canvas-confetti';

interface ResultScreenProps {
  stats: UserStats;
  details: UserDetails;
  totalQuestions: number;
  timeSpent: number; // in seconds
  onRestart: () => void;
}

export function ResultScreen({ stats, details, totalQuestions, timeSpent, onRestart }: ResultScreenProps) {
  const percentage = Math.round((stats.correctAnswers / totalQuestions) * 100);
  const accuracy = stats.correctAnswers + stats.wrongAnswers > 0 
    ? Math.round((stats.correctAnswers / (stats.correctAnswers + stats.wrongAnswers)) * 100) 
    : 0;

  useEffect(() => {
    playSound('badge');
    
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);

    // Save to leaderboard
    const entry: LeaderboardEntry = {
      name: details.name,
      rollNumber: details.rollNumber,
      score: stats.xp,
      timeTaken: timeSpent,
      accuracy,
      date: new Date().toISOString()
    };

    const currentLeaderboard = JSON.parse(localStorage.getItem('ai_quiz_leaderboard') || '[]');
    currentLeaderboard.push(entry);
    currentLeaderboard.sort((a: any, b: any) => b.score - a.score || a.timeTaken - b.timeTaken); // highest score, then lowest time
    localStorage.setItem('ai_quiz_leaderboard', JSON.stringify(currentLeaderboard.slice(0, 10))); // keep top 10

    return () => clearInterval(interval);
  }, []);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-[#0A0B1E] flex flex-col items-center p-4 md:p-8 font-sans text-white overflow-y-auto">
      
      {/* Certificate Area (Printable) */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-4xl bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl relative print:bg-white print:text-black print:border-4 print:border-cyan-500 print:shadow-none print:m-0"
        id="certificate"
      >
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden rounded-3xl -z-10 print:hidden">
          <div className="absolute -top-[50%] -left-[10%] w-[80%] h-[80%] bg-cyan-500/20 blur-[100px] rounded-full"></div>
          <div className="absolute top-[50%] -right-[10%] w-[60%] h-[60%] bg-purple-500/20 blur-[100px] rounded-full"></div>
        </div>

        <div className="text-center border-b border-white/10 print:border-gray-300 pb-8 mb-8">
          <div className="inline-block p-4 bg-gradient-to-br from-cyan-400 to-purple-500 rounded-full mb-4 shadow-lg shadow-cyan-500/30 print:hidden">
            <Trophy size={48} className="text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400 mb-2 print:text-black print:bg-none">
            Mission Accomplished!
          </h1>
          <p className="text-xl text-gray-400 print:text-gray-600">Certificate of Completion in AI & Robotics</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-sm uppercase tracking-widest text-cyan-400 mb-1 font-bold print:text-cyan-600">Agent Name</h2>
            <p className="text-3xl font-bold mb-6">{details.name}</p>
            
            <h2 className="text-sm uppercase tracking-widest text-cyan-400 mb-1 font-bold print:text-cyan-600">Sector (School)</h2>
            <p className="text-xl text-gray-300 mb-6 print:text-gray-800">{details.schoolName}</p>

            <div className="flex gap-4">
              <div className="bg-white/5 print:bg-gray-100 p-4 rounded-2xl flex-1 border border-white/10 print:border-gray-200">
                <div className="text-sm text-gray-400 print:text-gray-500 mb-1">Final Score</div>
                <div className="text-3xl font-bold text-cyan-400 print:text-cyan-600">{percentage}%</div>
              </div>
              <div className="bg-white/5 print:bg-gray-100 p-4 rounded-2xl flex-1 border border-white/10 print:border-gray-200">
                <div className="text-sm text-gray-400 print:text-gray-500 mb-1">Total XP</div>
                <div className="text-3xl font-bold text-purple-400 print:text-purple-600">{stats.xp}</div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-bold mb-4 border-b border-white/10 print:border-gray-300 pb-2">Performance Analytics</h3>
            
            <div className="flex justify-between items-center bg-black/20 print:bg-gray-50 p-3 rounded-xl">
              <div className="flex items-center gap-2"><Target className="text-green-400" size={18}/> Correct</div>
              <span className="font-bold font-mono">{stats.correctAnswers}</span>
            </div>
            <div className="flex justify-between items-center bg-black/20 print:bg-gray-50 p-3 rounded-xl">
              <div className="flex items-center gap-2"><Target className="text-red-400" size={18}/> Incorrect</div>
              <span className="font-bold font-mono">{stats.wrongAnswers}</span>
            </div>
            <div className="flex justify-between items-center bg-black/20 print:bg-gray-50 p-3 rounded-xl">
              <div className="flex items-center gap-2"><Target className="text-gray-400" size={18}/> Skipped</div>
              <span className="font-bold font-mono">{stats.skipped}</span>
            </div>
            <div className="flex justify-between items-center bg-black/20 print:bg-gray-50 p-3 rounded-xl">
              <div className="flex items-center gap-2"><Zap className="text-yellow-400" size={18}/> Accuracy</div>
              <span className="font-bold font-mono">{accuracy}%</span>
            </div>
          </div>
        </div>

        {stats.badges.length > 0 && (
          <div className="mt-8 border-t border-white/10 print:border-gray-300 pt-8">
            <h3 className="text-sm uppercase tracking-widest text-yellow-400 mb-4 font-bold text-center print:text-black">Badges Earned</h3>
            <div className="flex flex-wrap justify-center gap-4">
              {stats.badges.map((badge, i) => (
                <div key={i} className="flex flex-col items-center gap-2 bg-gradient-to-b from-yellow-500/20 to-orange-500/20 print:from-yellow-100 print:to-orange-100 border border-yellow-500/30 print:border-yellow-400 px-6 py-3 rounded-2xl shadow-lg shadow-yellow-500/10">
                  <Award className="text-yellow-400 print:text-yellow-600" size={32} />
                  <span className="font-bold text-sm">{badge}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </motion.div>

      {/* Action Buttons (Hidden on print) */}
      <div className="mt-8 flex flex-col md:flex-row gap-4 w-full max-w-4xl print:hidden">
        <button 
          onClick={handlePrint}
          className="flex-1 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-colors"
        >
          <Download size={20} /> Print / Download Certificate
        </button>
        <button 
          onClick={onRestart}
          className="flex-1 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/30 transition-all"
        >
          <RefreshCcw size={20} /> Play Again
        </button>
      </div>

    </div>
  );
}
