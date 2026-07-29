/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { ScreenState, UserDetails, UserStats, Question } from './types';
import { getAllQuestions, TOTAL_QUESTIONS, TIME_LIMIT } from './data/questions';
import { WelcomeScreen } from './components/WelcomeScreen';
import { InstructionsScreen } from './components/InstructionsScreen';
import { QuizScreen } from './components/QuizScreen';
import { ResultScreen } from './components/ResultScreen';

export default function App() {
  const [screen, setScreen] = useState<ScreenState>('welcome');
  const [userDetails, setUserDetails] = useState<UserDetails | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [stats, setStats] = useState<UserStats | null>(null);
  const [timeSpent, setTimeSpent] = useState<number>(0);
  const [startTime, setStartTime] = useState<number>(0);

  useEffect(() => {
    // Pre-load questions
    setQuestions(getAllQuestions());
  }, []);

  const handleStart = (details: UserDetails) => {
    setUserDetails(details);
    setScreen('instructions');
  };

  const handleProceedToQuiz = () => {
    setStartTime(Date.now());
    setScreen('quiz');
  };

  const handleQuizComplete = (finalStats: UserStats) => {
    setStats(finalStats);
    setTimeSpent(Math.floor((Date.now() - startTime) / 1000));
    setScreen('result');
  };

  const handleRestart = () => {
    setQuestions(getAllQuestions());
    setScreen('welcome');
    setUserDetails(null);
    setStats(null);
  };

  return (
    <>
      {screen === 'welcome' && <WelcomeScreen onStart={handleStart} />}
      {screen === 'instructions' && userDetails && (
        <InstructionsScreen details={userDetails} onProceed={handleProceedToQuiz} />
      )}
      {screen === 'quiz' && (
        <QuizScreen 
          questions={questions} 
          timeLimit={TIME_LIMIT} 
          onComplete={handleQuizComplete} 
        />
      )}
      {screen === 'result' && stats && userDetails && (
        <ResultScreen 
          stats={stats} 
          details={userDetails} 
          totalQuestions={TOTAL_QUESTIONS} 
          timeSpent={timeSpent}
          onRestart={handleRestart}
        />
      )}
    </>
  );
}
