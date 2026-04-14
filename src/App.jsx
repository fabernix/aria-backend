import React, { useMemo, useState } from 'react';
import WelcomeScreen from './components/WelcomeScreen.jsx';
import QuestionScreen from './components/QuestionScreen.jsx';
import ResultScreen from './components/ResultScreen.jsx';
import { questions, MIN_SCORE, MAX_SCORE } from './data/questions.js';

const STEP = {
  WELCOME: 'welcome',
  QUESTION: 'question',
  RESULT: 'result',
};

export default function App() {
  const [step, setStep] = useState(STEP.WELCOME);
  const [currentIndex, setCurrentIndex] = useState(0);
  // answers[i] = value numerico della risposta alla domanda i-esima
  const [answers, setAnswers] = useState([]);

  const totalQuestions = questions.length;

  // Calcolo del punteggio finale in centesimi, clampato in [MIN_SCORE, MAX_SCORE].
  const finalScore = useMemo(() => {
    const sum = answers.reduce((acc, v) => acc + (Number(v) || 0), 0);
    return Math.max(MIN_SCORE, Math.min(MAX_SCORE, sum));
  }, [answers]);

  const handleStart = () => {
    setAnswers([]);
    setCurrentIndex(0);
    setStep(STEP.QUESTION);
  };

  const handleAnswer = (value) => {
    const nextAnswers = [...answers];
    nextAnswers[currentIndex] = value;
    setAnswers(nextAnswers);

    if (currentIndex + 1 >= totalQuestions) {
      setStep(STEP.RESULT);
    } else {
      setCurrentIndex((i) => i + 1);
    }
  };

  const handleBack = () => {
    setCurrentIndex((i) => Math.max(0, i - 1));
  };

  const handleRestart = () => {
    setAnswers([]);
    setCurrentIndex(0);
    setStep(STEP.WELCOME);
  };

  return (
    <div className="min-h-full flex flex-col">
      {/* Header minimale */}
      <header className="w-full px-4 sm:px-6 py-4 sm:py-5">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand-blue text-white font-bold">
              Ai
            </span>
            <span className="font-semibold text-brand-ink">
              Pagine AI <span className="text-brand-slate font-normal">| AI-Index</span>
            </span>
          </div>
          <span className="hidden sm:inline text-xs text-brand-slate">
            Powered by Zero to AI
          </span>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 w-full px-4 sm:px-6 pb-10">
        <div className="w-full">
          {step === STEP.WELCOME && (
            <WelcomeScreen onStart={handleStart} totalQuestions={totalQuestions} />
          )}

          {step === STEP.QUESTION && (
            <QuestionScreen
              question={questions[currentIndex]}
              index={currentIndex}
              total={totalQuestions}
              onAnswer={handleAnswer}
              onBack={handleBack}
              canGoBack={currentIndex > 0}
            />
          )}

          {step === STEP.RESULT && (
            <ResultScreen score={finalScore} onRestart={handleRestart} />
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full px-4 sm:px-6 py-6 text-center text-xs text-brand-slate/80">
        &copy; {new Date().getFullYear()} Pagine AI &middot; Tutti i diritti riservati
      </footer>
    </div>
  );
}
