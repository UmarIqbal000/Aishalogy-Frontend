import { useState } from 'react';
import Navigation from './components/Navigation';
import Landing from './pages/Landing';
import About from './pages/About';
import Courses from './pages/Courses';
import Quiz from './pages/Quiz';
import Magazine from './pages/Magazine';
import Footer from './components/Footer';

type Page = 'home' | 'about' | 'courses' | 'quiz' | 'magazine';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Landing onNavigate={setCurrentPage} />;
      case 'about':
        return <About />;
      case 'courses':
        return <Courses />;
      case 'quiz':
        return <Quiz />;
      case 'magazine':
        return <Magazine />;
      default:
        return <Landing onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Navigation currentPage={currentPage} onNavigate={setCurrentPage} />
      <main>{renderPage()}</main>
      <Footer />
    </div>
  );
}

export default App;
