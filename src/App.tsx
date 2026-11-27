/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { ContentDrawer } from './components/ContentDrawer';
import { FlashCardView } from './components/FlashCardView';
import { LessonView } from './components/LessonView';
import { RegistrationView } from './components/RegistrationView';
import { SummaryView } from './components/SummaryView';
import { TopBar } from './components/TopBar';
import { WelcomeView } from './components/WelcomeView';
import type { AppView, LessonScene, StudentInfo } from './types/lesson';
import { stopSpeech, unlockSpeechAudio } from './utils/speech';

export default function App() {
  const [view, setView] = useState<AppView>('register');
  const [scene, setScene] = useState<LessonScene>(1);
  const [student, setStudent] = useState<StudentInfo>({
    fullName: '',
    classroom: '',
    studentNumber: '',
  });
  const [isMuted, setIsMuted] = useState(false);
  const [isContentDrawerOpen, setIsContentDrawerOpen] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  const [quizTotal, setQuizTotal] = useState(5);
  const [quizRunKey, setQuizRunKey] = useState(0);

  const hasRegistered =
    Boolean(student.fullName.trim()) &&
    Boolean(student.classroom.trim()) &&
    Boolean(student.studentNumber.trim());

  const handleStartLesson = (registeredStudent: StudentInfo) => {
    // Unlock Web Speech Audio directly on user click gesture
    unlockSpeechAudio();
    setStudent(registeredStudent);
    setScene(1);
    setView('welcome');
  };

  const handleNavigateHome = () => {
    stopSpeech();
    setView('register');
  };

  const handleOpenFlashCards = () => {
    stopSpeech();
    setView('flashcards');
  };

  const handleReturnToLesson = () => {
    stopSpeech();
    if (hasRegistered) {
      setView('lesson');
    } else {
      setView('register');
    }
  };

  const handleFinishQuiz = (score: number, total: number) => {
    stopSpeech();
    setQuizScore(score);
    setQuizTotal(total);
    setView('summary');
  };

  const handleRetryQuiz = () => {
    stopSpeech();
    setQuizRunKey((prev) => prev + 1);
    setScene(4);
    setView('lesson');
  };

  return (
    <div className="min-h-[100dvh] flex flex-col bg-[#F5F5F7] text-[#1D1D1F]">
      <TopBar
        currentView={view}
        onNavigateHome={handleNavigateHome}
        onOpenFlashCards={handleOpenFlashCards}
        onOpenContentDrawer={() => setIsContentDrawerOpen(true)}
        canReturnToLesson={hasRegistered}
        onReturnToLesson={handleReturnToLesson}
      />

      <main className="flex-1 flex flex-col">
        <AnimatePresence mode="wait">
          {view === 'register' && (
            <RegistrationView
              key="register"
              initialStudent={student}
              onStartLesson={handleStartLesson}
              onOpenFlashCards={handleOpenFlashCards}
            />
          )}

          {view === 'flashcards' && (
            <FlashCardView
              key="flashcards"
              onBack={handleNavigateHome}
            />
          )}

          {view === 'welcome' && (
            <WelcomeView
              key="welcome"
              student={student}
              isMuted={isMuted}
              onToggleMute={() => setIsMuted((prev) => !prev)}
              onProceed={() => {
                setScene(1);
                setView('lesson');
              }}
            />
          )}

          {view === 'lesson' && (
            <LessonView
              key="lesson"
              student={student}
              scene={scene}
              isMuted={isMuted}
              quizRunKey={quizRunKey}
              onToggleMute={() => setIsMuted((prev) => !prev)}
              onChangeScene={(nextScene) => setScene(nextScene)}
              onOpenContentDrawer={() => setIsContentDrawerOpen(true)}
              onFinishQuiz={handleFinishQuiz}
            />
          )}

          {view === 'summary' && (
            <SummaryView
              key="summary"
              student={student}
              score={quizScore}
              totalQuestions={quizTotal}
              onRetryQuiz={handleRetryQuiz}
              onOpenFlashCards={handleOpenFlashCards}
              onBackToRegister={handleNavigateHome}
            />
          )}
        </AnimatePresence>
      </main>

      <ContentDrawer
        isOpen={isContentDrawerOpen}
        onClose={() => setIsContentDrawerOpen(false)}
        isMuted={isMuted}
      />
    </div>
  );
}
