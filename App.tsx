import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { HowToUsePage } from './components/HowToUsePage';
import { FaqsPage } from './components/FaqsPage';
import { Page } from './types';
import { NAV_ITEMS } from './constants';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(NAV_ITEMS[0].page);

  const renderPage = useCallback(() => {
    switch (currentPage) {
      case 'Home':
        return <HomePage />;
      case 'HowToUse':
        return <HowToUsePage />;
      case 'FAQs':
        return <FaqsPage />;
      default:
        return <HomePage />;
    }
  }, [currentPage]);

  return (
    <div className="min-h-screen bg-[#0B1120] flex flex-col">
      <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main className="flex-grow container mx-auto px-4 py-8 md:py-12">
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
};

export default App;
