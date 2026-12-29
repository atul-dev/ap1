import type { ReactNode } from 'react';
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AudioProvider } from './components/audio/AudioContext';
import { SpeechProvider } from './components/audio/SpeechContext';
import { AppShell } from './components/layout/AppShell';
import { AboutPage, MorePage, SourcesPage } from './pages/About/AboutPages';
import { ConversationPage, ConversationsPage } from './pages/Conversations/ConversationsPages';
import { CoursesPage, LevelPage } from './pages/Courses/CoursesPage';
import { DashboardPage } from './pages/Dashboard/DashboardPage';
import { DialectsPage } from './pages/Dialects/DialectsPage';
import { GrammarPage, GrammarTopicPage } from './pages/Grammar/GrammarPages';
import { HomePage } from './pages/Home/HomePage';
import { LessonPage, LessonPracticePage } from './pages/Lesson/LessonPage';
import { SongsPage } from './pages/Songs/SongsPage';
import { ListeningPage } from './pages/Listening/ListeningPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { AssessmentPage, PracticePage, PracticeSessionPage } from './pages/Practice/PracticePages';
import { ProgressPage } from './pages/Progress/ProgressPage';
import { SettingsPage } from './pages/Settings/SettingsPage';
import { VocabularyPage, WordPage } from './pages/Vocabulary/VocabularyPages';
import { ProgressProvider } from './progress/ProgressContext';

/**
 * Hash-based routing keeps the app deployable to any static host without
 * server rewrite rules, and makes deep links work offline.
 */
/**
 * Gives stateful pages a fresh instance when only the URL parameters change
 * (e.g. going from one lesson's practice straight to the next), so results
 * and answers from the previous page are not carried over.
 */
function Remount({ children }: { children: ReactNode }) {
  const { pathname, search } = useLocation();
  return <div key={pathname + search}>{children}</div>;
}

export default function App() {
  return (
    <ProgressProvider>
      <AudioProvider>
        <SpeechProvider>
        <HashRouter>
          <AppShell>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/sources" element={<SourcesPage />} />
              <Route path="/learn" element={<DashboardPage />} />
              <Route path="/courses" element={<CoursesPage />} />
              <Route path="/courses/:levelId" element={<LevelPage />} />
              <Route path="/lesson/:lessonId" element={<LessonPage />} />
              <Route path="/lesson/:lessonId/practice" element={<Remount><LessonPracticePage /></Remount>} />
              <Route path="/assessment/:levelId" element={<Remount><AssessmentPage /></Remount>} />
              <Route path="/vocabulary" element={<VocabularyPage />} />
              <Route path="/word/:id" element={<WordPage />} />
              <Route path="/grammar" element={<GrammarPage />} />
              <Route path="/grammar/:topicId" element={<GrammarTopicPage />} />
              <Route path="/practice" element={<PracticePage />} />
              <Route path="/practice/session" element={<Remount><PracticeSessionPage /></Remount>} />
              <Route path="/listening" element={<ListeningPage />} />
              <Route path="/songs" element={<SongsPage />} />
              <Route path="/conversations" element={<ConversationsPage />} />
              <Route path="/conversations/:conversationId" element={<Remount><ConversationPage /></Remount>} />
              <Route path="/dialects" element={<DialectsPage />} />
              <Route path="/progress" element={<ProgressPage />} />
              <Route path="/settings" element={<SettingsPage />} />
              <Route path="/more" element={<MorePage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </AppShell>
        </HashRouter>
        </SpeechProvider>
      </AudioProvider>
    </ProgressProvider>
  );
}
