import React, { useState } from 'react';
import { PromptStyle } from '../types';
import { DownloadIcon } from './icons/DownloadIcon';
import { CopyIcon } from './icons/CopyIcon';
import { CheckIcon } from './icons/CheckIcon';
import { SparklesIcon } from './icons/SparklesIcon';

interface PromptOutputProps {
  prompt: string;
  isLoading: boolean;
  style: PromptStyle;
}

const LoadingSpinner: React.FC = () => (
    <div className="flex items-center justify-center space-x-2">
        <div className="w-4 h-4 rounded-full bg-violet-400 animate-pulse [animation-delay:-0.3s]"></div>
        <div className="w-4 h-4 rounded-full bg-violet-400 animate-pulse [animation-delay:-0.15s]"></div>
        <div className="w-4 h-4 rounded-full bg-violet-400 animate-pulse"></div>
        <span className="ml-2 text-gray-300">Generating masterpiece...</span>
    </div>
);

export const PromptOutput: React.FC<PromptOutputProps> = ({ prompt, isLoading, style }) => {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(prompt);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleDownload = () => {
        const fileExtension = style === PromptStyle.JSON ? 'json' : 'txt';
        const blob = new Blob([prompt], { type: `text/${fileExtension}` });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `prompt.${fileExtension}`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    const renderContent = () => {
        if (isLoading) {
            return <LoadingSpinner />;
        }
        if (!prompt) {
            return (
                <div className="text-center text-gray-400">
                    <SparklesIcon className="w-12 h-12 mx-auto mb-4 text-slate-600" />
                    Your generated prompt will appear here.
                </div>
            );
        }
        return (
            <pre className="whitespace-pre-wrap break-words text-gray-200 text-sm font-prompt">
                <code>{prompt}</code>
            </pre>
        );
    };

  return (
    <div className="bg-slate-800/60 backdrop-blur-md border border-slate-700/50 rounded-2xl shadow-lg relative min-h-[350px] flex items-center justify-center">
      <div className="p-6 w-full">
          <div className="bg-slate-900/70 p-4 rounded-lg min-h-[250px] max-h-96 overflow-y-auto w-full flex items-center justify-center">
             {renderContent()}
          </div>
      </div>
       {prompt && !isLoading && (
        <div className="absolute top-4 right-4 flex space-x-2">
          <button onClick={handleCopy} className="p-2 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors">
            {copied ? <CheckIcon className="w-5 h-5 text-green-400" /> : <CopyIcon className="w-5 h-5 text-gray-300" />}
          </button>
          <button onClick={handleDownload} className="p-2 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors">
            <DownloadIcon className="w-5 h-5 text-gray-300" />
          </button>
        </div>
      )}
    </div>
  );
};