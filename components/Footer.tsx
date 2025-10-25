import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-transparent mt-12">
      <div className="container mx-auto px-4 py-6 text-center text-gray-500 text-sm border-t border-slate-800">
        <p>&copy; {new Date().getFullYear()} Prompt Vision. All rights reserved.</p>
        <p className="mt-1">Built with passion by a world-class React engineer.</p>
      </div>
    </footer>
  );
};