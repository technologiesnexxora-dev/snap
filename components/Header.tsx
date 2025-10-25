import React from 'react';
import { NAV_ITEMS } from '../constants';
import { Page } from '../types';
import { LogoIcon } from './icons/LogoIcon';

interface HeaderProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentPage, setCurrentPage }) => {
  return (
    <header className="bg-slate-900/50 backdrop-blur-sm border-b border-slate-700/50 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setCurrentPage('Home')}>
            <LogoIcon className="w-8 h-8 text-violet-400" />
            <span className="text-2xl font-bold text-white tracking-tight">Prompt Vision</span>
          </div>
          <nav className="hidden md:flex items-center space-x-2">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.name}
                onClick={() => setCurrentPage(item.page)}
                className={`text-sm font-medium transition-colors duration-200 px-4 py-2 rounded-lg ${
                  currentPage === item.page
                    ? 'bg-slate-700 text-white'
                    : 'text-gray-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                {item.name}
              </button>
            ))}
          </nav>
          <button 
            onClick={() => setCurrentPage('Home')}
            className="hidden md:inline-block bg-gradient-to-r from-blue-500 to-cyan-400 hover:from-blue-600 hover:to-cyan-500 text-white font-semibold py-2 px-5 rounded-lg transition-all duration-300 transform hover:scale-105"
          >
            Try It Now
          </button>
           <div className="md:hidden">
            {/* Mobile menu could be implemented here */}
          </div>
        </div>
      </div>
    </header>
  );
};