import React from 'react';
import { HistoryItem } from '../types';
import { TrashIcon } from './icons/TrashIcon';
import { HistoryIcon } from './icons/HistoryIcon';

interface HistoryPanelProps {
  history: HistoryItem[];
  onDelete: (id: string) => void;
  onClear: () => void;
}

export const HistoryPanel: React.FC<HistoryPanelProps> = ({ history, onDelete, onClear }) => {
  return (
    <div className="bg-slate-800/60 backdrop-blur-md border border-slate-700/50 p-6 rounded-2xl shadow-lg h-full">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <HistoryIcon className="w-6 h-6 text-violet-400"/>
            Prompt History
        </h3>
        {history.length > 0 && (
          <button onClick={onClear} className="text-xs text-red-400 hover:text-red-300 transition-colors font-semibold">Clear All</button>
        )}
      </div>
      {history.length === 0 ? (
        <p className="text-gray-400 text-sm text-center py-10">Your recent prompts will be saved here.</p>
      ) : (
        <div className="space-y-4 max-h-[calc(100vh-250px)] overflow-y-auto pr-2">
          {history.map(item => (
            <div key={item.id} className="bg-slate-900/70 p-3 rounded-lg flex space-x-3 group relative hover:bg-slate-800/50 transition-colors">
              <img src={item.imagePreview} alt="History preview" className="w-16 h-16 object-cover rounded-md flex-shrink-0" />
              <div className="flex-grow overflow-hidden">
                <p className="text-sm font-semibold text-white truncate">{item.subject || 'Untitled Prompt'}</p>
                <p className="text-xs text-gray-400">{item.style} - {item.timestamp}</p>
                <p className="text-xs text-gray-300 mt-1 truncate">{item.prompt}</p>
              </div>
              <button onClick={() => onDelete(item.id)} className="absolute top-2 right-2 p-1 bg-red-800/50 hover:bg-red-700/80 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                <TrashIcon className="w-4 h-4 text-red-300" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};