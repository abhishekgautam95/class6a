import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Question, UserStats } from '../types';
import { playSound, formatTime, cn } from '../lib/utils';
import { Timer, Star, Zap, ChevronRight, ChevronLeft, Bookmark } from 'lucide-react';
import confetti from 'canvas-confetti';

interface QuizScreenProps {
  questions: Question[];
  timeLimit: number;
  onComplete: (stats: UserStats, answers: Record<string, string>) => void;
}

export function QuizScreen({ questions, timeLimit, onComplete }: QuizScreenProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(timeLimit);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [bookmarked, setBookmarked] = useState<Set<string>>(new Set());
  
  const [stats, setStats] = useState<UserStats>({
    xp: 0,
    coins: 0,
    correctAnswers: 0,
    wrongAnswers: 0,
    skipped: 0,
    streak: 0,
    badges: []
  });

  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);

  const question = questions[currentIndex];
  const isLastQuestion = currentIndex === questions.length - 1;
  const isTimeCritical = timeLeft < 300; // Last 5 minutes

  // Timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          submitQuiz();
          return 0;
        }
        if (prev === 300) playSound('tick'); // Warning sound
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleOptionSelect = (option: string) => {
    // If already answered, don't allow changing for this gamified version to keep XP strict,
    // OR allow changing but only calculate XP at the end? 
    // Usually in gamified apps like Kahoot, you select and get immediate feedback.
    if (answers[question.id]) return;

    const isCorrect = option === question.correctAnswer;
    
    setAnswers(prev => ({ ...prev, [question.id]: option }));
    
    if (isCorrect) {
      playSound('correct');
      setFeedback('correct');
      setStats(prev => {
        const newStreak = prev.streak + 1;
        let xpGained = 10;
        if (newStreak >= 3) {
          xpGained += 20;
          triggerStreakEffect();
        }
        return {
          ...prev,
          xp: prev.xp + xpGained,
          coins: prev.coins + 5,
          correctAnswers: prev.correctAnswers + 1,
          streak: newStreak
        };
      });
    } else {
      playSound('wrong');
      setFeedback('wrong');
      setStats(prev => ({
        ...prev,
        wrongAnswers: prev.wrongAnswers + 1,
        streak: 0
      }));
    }

    // Auto-advance after 1.5 seconds if it's not the last question
    setTimeout(() => {
      setFeedback(null);
      if (!isLastQuestion) {
        setCurrentIndex(prev => prev + 1);
      }
    }, 1500);
  };

  const triggerStreakEffect = () => {
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#00ffff', '#ff00ff', '#ffff00']
    });
  };

  const toggleBookmark = () => {
    playSound('click');
    setBookmarked(prev => {
      const next = new Set(prev);
      if (next.has(question.id)) next.delete(question.id);
      else next.add(question.id);
      return next;
    });
  };

  const submitQuiz = () => {
    playSound('complete');
    
    // Calculate skipped
    const answeredCount = Object.keys(answers).length;
    const skipped = questions.length - answeredCount;
    
    // Assign badges based on final stats
    const badges: string[] = [];
    if (stats.correctAnswers === questions.length) badges.push('Perfect Score');
    if (stats.streak >= 10) badges.push('Smart Thinker');
    if (timeLeft > 15 * 60) badges.push('Speed Solver'); // Finished in less than 15 mins
    if (stats.correctAnswers >= 30) badges.push('AI Explorer');

    onComplete({ ...stats, skipped, badges }, answers);
  };

  const progressPct = ((currentIndex + 1) / questions.length) * 100;

  return (
    <div className="min-h-screen bg-[#0A0B1E] text-white font-sans flex flex-col h-screen overflow-hidden">
      
      {/* Header Section */}
      <header className="h-20 bg-white/5 backdrop-blur-md border-b border-white/10 flex items-center justify-between px-4 sm:px-8 shrink-0">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-cyan-500/20 shrink-0">
            <span className="text-xl sm:text-2xl">🤖</span>
          </div>
          <div className="hidden sm:block">
            <h1 className="text-lg font-bold leading-none tracking-tight">AI & ROBOTICS</h1>
            <p className="text-xs text-cyan-400 font-medium mt-1 uppercase tracking-widest truncate max-w-[200px]">{question.mission}</p>
          </div>
        </div>

        <div className="flex-1 max-w-md mx-4 sm:mx-12">
          <div className="flex justify-between text-[10px] uppercase font-bold text-slate-400 mb-1">
            <span>Mission Progress</span>
            <span>{Math.round(progressPct)}% Complete</span>
          </div>
          <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 shadow-[0_0_10px_rgba(34,211,238,0.5)]"
              initial={{ width: 0 }}
              animate={{ width: `${progressPct}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-6 shrink-0">
          <div className="hidden md:flex items-center gap-2 bg-yellow-400/10 px-3 py-1.5 rounded-full border border-yellow-400/30">
            <span className="text-yellow-400 text-sm">🪙</span>
            <span className="font-bold text-yellow-400 font-mono text-sm">{stats.coins}</span>
          </div>
          <div className="hidden lg:flex items-center gap-2 bg-purple-500/10 px-3 py-1.5 rounded-full border border-purple-500/30">
            <span className="text-purple-400 text-sm">⚡</span>
            <span className="font-bold text-purple-400 font-mono text-sm">{stats.xp} XP</span>
          </div>
          <div className="text-right">
            <div className="text-[10px] sm:text-xs text-slate-400 uppercase font-bold">Time Left</div>
            <div className={cn("text-base sm:text-xl font-mono font-bold leading-none", isTimeCritical ? "text-red-400 animate-pulse" : "text-cyan-400")}>
              {formatTime(timeLeft)}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto p-4 sm:p-8">
        <div className="max-w-4xl mx-auto flex flex-col h-full min-h-[500px]">
          {/* Center: Quiz Interaction */}
          <section className="flex flex-col flex-1 pb-10">
            <motion.div 
              key={question.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-[40px] p-6 sm:p-10 flex-1 flex flex-col shadow-2xl relative mt-4"
            >
              <div className="absolute -top-6 -right-2 sm:-right-6 w-16 h-16 sm:w-24 sm:h-24 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-full flex items-center justify-center text-3xl sm:text-5xl shadow-2xl animate-bounce">🤖</div>
              
              <div className="mb-6 sm:mb-8 pr-12 sm:pr-16">
                <span className="bg-cyan-500/20 text-cyan-400 text-[10px] font-bold px-3 py-1 rounded-full uppercase border border-cyan-400/30">
                  Question {currentIndex + 1} of {questions.length}
                </span>
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mt-4 leading-snug">
                  {question.text}
                </h2>
              </div>

              <div className="grid gap-3 sm:gap-4 flex-1">
                {question.options.map((option, i) => {
                  const isSelected = answers[question.id] === option;
                  const isCorrectAns = option === question.correctAnswer;
                  const hasAnswered = !!answers[question.id];
                  const letters = ['A', 'B', 'C', 'D'];

                  let btnClass = "bg-white/5 border-white/10 text-white";
                  
                  if (!hasAnswered) {
                    btnClass = "bg-white/5 border-white/10 hover:bg-white/10 hover:border-cyan-400 text-white group";
                  } else {
                    if (isCorrectAns) {
                      btnClass = "bg-cyan-500/20 border-cyan-400 text-white border-2";
                    } else if (isSelected) {
                      btnClass = "bg-red-500/20 border-red-500/50 text-red-300 border-2";
                    } else {
                      btnClass = "bg-white/5 border-white/10 text-gray-500 opacity-50";
                    }
                  }

                  return (
                    <button
                      key={i}
                      disabled={hasAnswered}
                      onClick={() => handleOptionSelect(option)}
                      className={cn(
                        "w-full p-4 sm:p-5 rounded-2xl border text-left transition-all flex justify-between items-center",
                        btnClass
                      )}
                    >
                      <span className="text-sm sm:text-lg font-medium">
                        <span className="w-8 inline-block text-cyan-400 font-bold font-mono">{letters[i]}.</span> 
                        {option}
                      </span>
                      {!hasAnswered && (
                        <span className="opacity-0 group-hover:opacity-100 text-cyan-400 transition-opacity hidden sm:inline">➔</span>
                      )}
                      {hasAnswered && isCorrectAns && (
                        <span className="text-cyan-400 font-bold ml-2">✓</span>
                      )}
                      {hasAnswered && isSelected && !isCorrectAns && (
                        <span className="text-red-400 font-bold ml-2">✗</span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Action Buttons within Card */}
              <div className="mt-6 sm:mt-8 flex justify-between items-center pt-6 sm:pt-8 border-t border-white/10 gap-2 sm:gap-4">
                <button 
                  onClick={() => { playSound('click'); setCurrentIndex(p => Math.max(0, p - 1)); }}
                  disabled={currentIndex === 0}
                  className="px-4 sm:px-6 py-2 sm:py-3 rounded-2xl bg-white/5 border border-white/10 text-xs sm:text-sm font-bold hover:bg-white/10 disabled:opacity-30 disabled:hover:bg-white/5 transition-colors shrink-0 whitespace-nowrap"
                >
                  ← <span className="hidden sm:inline">Previous</span>
                </button>
                <div className="flex gap-2 sm:gap-3 flex-1 justify-end items-center">
                   <button 
                     onClick={toggleBookmark}
                     className={cn(
                       "w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-2xl border border-white/10 hover:bg-white/10 transition-colors shrink-0",
                       bookmarked.has(question.id) ? "bg-yellow-400/20 border-yellow-400/50 text-yellow-400" : "bg-white/5 text-gray-400"
                     )}
                     title="Bookmark"
                   >
                     <Bookmark size={18} fill={bookmarked.has(question.id) ? "currentColor" : "none"} />
                   </button>
                   {!isLastQuestion ? (
                     <button 
                       onClick={() => { playSound('click'); setCurrentIndex(p => Math.min(questions.length - 1, p + 1)); }}
                       className="px-4 sm:px-8 py-2 sm:py-3 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-xs sm:text-base font-bold shadow-lg shadow-cyan-500/30 hover:scale-105 active:scale-95 transition-transform whitespace-nowrap"
                     >
                       Next ➔
                     </button>
                   ) : (
                     <button 
                       onClick={submitQuiz}
                       className="px-4 sm:px-8 py-2 sm:py-3 rounded-2xl bg-gradient-to-r from-purple-500 to-cyan-500 text-white text-xs sm:text-base font-bold shadow-lg shadow-purple-500/30 hover:scale-105 active:scale-95 transition-transform whitespace-nowrap"
                     >
                       Submit ➔
                     </button>
                   )}
                </div>
              </div>
              
              {/* Feedback overlay */}
              <AnimatePresence>
                {feedback && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.8, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className={cn(
                      "absolute -bottom-6 left-1/2 -translate-x-1/2 px-4 sm:px-8 py-2 sm:py-3 rounded-full font-bold text-sm sm:text-lg shadow-lg flex items-center gap-2 whitespace-nowrap z-50",
                      feedback === 'correct' ? "bg-green-500 text-black" : "bg-red-500 text-white"
                    )}
                  >
                    {feedback === 'correct' ? (
                      <>🎯 +10 XP! Awesome!</>
                    ) : (
                      <>❌ Oops! The correct answer was: {question.correctAnswer}</>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </section>
        </div>
      </main>
    </div>
  );
}
