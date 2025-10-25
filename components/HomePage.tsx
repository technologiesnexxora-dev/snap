import React, { useState, useEffect, useCallback } from 'react';
import { ImageUploader } from './ImageUploader';
import { PromptOutput } from './PromptOutput';
import { HistoryPanel } from './HistoryPanel';
import { PromptStyle, HistoryItem } from '../types';
import { PROMPT_STYLE_OPTIONS } from '../constants';
import { generatePromptFromImage } from '../services/geminiService';
import { GenerateIcon } from './icons/GenerateIcon';
import { motion } from 'framer-motion';

const MAX_PROMPTS_PER_DAY = 5;

const iconVariants = {
  idle: {
    rotate: 0,
    transition: { duration: 0.5 }
  },
  loading: {
    rotate: 360,
    transition: {
      repeat: Infinity,
      ease: 'linear',
      duration: 1,
    },
  },
};


export const HomePage: React.FC = () => {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [subject, setSubject] = useState('');
  const [promptStyle, setPromptStyle] = useState<PromptStyle>(PromptStyle.Technical);
  const [negativePrompt, setNegativePrompt] = useState('');
  const [generatedPrompt, setGeneratedPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [promptsRemaining, setPromptsRemaining] = useState(MAX_PROMPTS_PER_DAY);

  useEffect(() => {
    try {
      const storedHistory = localStorage.getItem('promptHistory');
      if (storedHistory) {
        setHistory(JSON.parse(storedHistory));
      }
    } catch (e) {
      console.error("Failed to parse history from localStorage", e);
    }

    const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD
    try {
        const storedLimit = localStorage.getItem('promptDailyLimit');
        if (storedLimit) {
            const { count, date } = JSON.parse(storedLimit);
            if (date === today) {
                setPromptsRemaining(count);
            } else {
                localStorage.setItem('promptDailyLimit', JSON.stringify({ count: MAX_PROMPTS_PER_DAY, date: today }));
                setPromptsRemaining(MAX_PROMPTS_PER_DAY);
            }
        } else {
            localStorage.setItem('promptDailyLimit', JSON.stringify({ count: MAX_PROMPTS_PER_DAY, date: today }));
            setPromptsRemaining(MAX_PROMPTS_PER_DAY);
        }
    } catch (e) {
        console.error("Failed to process daily limit from localStorage", e);
        setPromptsRemaining(MAX_PROMPTS_PER_DAY);
    }
  }, []);

  const handleImageChange = (file: File | null) => {
    setImageFile(file);
    if (file) {
      const previewUrl = URL.createObjectURL(file);
      setImagePreview(previewUrl);
    } else {
      setImagePreview(null);
    }
  };
  
  const handleGenerate = async () => {
    if (!imageFile) {
      setError('Please upload an image first.');
      return;
    }
    
    if (promptsRemaining <= 0) {
        setError("You have reached your daily limit of 5 prompts. Please try again tomorrow.");
        return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedPrompt('');

    try {
      const promptText = await generatePromptFromImage(imageFile, promptStyle, subject, negativePrompt);
      let formattedPrompt = promptText;
      if(promptStyle === PromptStyle.JSON) {
        try {
            const parsedJson = JSON.parse(promptText);
            formattedPrompt = JSON.stringify(parsedJson, null, 2);
        } catch (e) {
            console.error("Failed to parse JSON response, showing raw text.");
        }
      }

      setGeneratedPrompt(formattedPrompt);

      const newHistoryItem: HistoryItem = {
        id: new Date().toISOString(),
        imagePreview: imagePreview!,
        prompt: formattedPrompt,
        style: promptStyle,
        subject,
        negativePrompt,
        timestamp: new Date().toLocaleString(),
      };

      setHistory(prev => {
          const updatedHistory = [newHistoryItem, ...prev].slice(0, 5);
          localStorage.setItem('promptHistory', JSON.stringify(updatedHistory));
          return updatedHistory;
      });

      // Decrement and save the new prompt count
      const newCount = promptsRemaining - 1;
      setPromptsRemaining(newCount);
      const today = new Date().toISOString().split('T')[0];
      localStorage.setItem('promptDailyLimit', JSON.stringify({ count: newCount, date: today }));

    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  const deleteHistoryItem = useCallback((id: string) => {
    setHistory(prev => {
        const updatedHistory = prev.filter(item => item.id !== id);
        localStorage.setItem('promptHistory', JSON.stringify(updatedHistory));
        return updatedHistory;
    });
  }, []);

  const clearHistory = useCallback(() => {
    if (window.confirm("Are you sure you want to clear all prompt history?")) {
        setHistory([]);
        localStorage.removeItem('promptHistory');
    }
  }, []);
  
  const isButtonDisabled = isLoading || !imageFile || promptsRemaining <= 0;

  return (
    <div className="space-y-12">
        <div className="text-center pt-8">
            <h1 className="text-4xl md:text-5xl font-extrabold text-white">
                Beyond the Image: <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-violet-500">Prompts Reimagined.</span>
            </h1>
            <p className="mt-4 text-lg text-gray-400 max-w-3xl mx-auto">
                Upload any image. Generate rich, detailed prompts for AI art, creative writing, and content ideation.
            </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            <div className="lg:col-span-3 space-y-8">
                <div className="bg-slate-800/60 backdrop-blur-md border border-slate-700/50 p-6 rounded-2xl shadow-lg">
                    <h2 className="text-xl font-bold mb-4 text-white">Inspiration Image</h2>
                    <ImageUploader onImageChange={handleImageChange} imagePreview={imagePreview} />
                </div>
                <PromptOutput prompt={generatedPrompt} isLoading={isLoading} style={promptStyle} />
            </div>
            <div className="lg:col-span-2">
                <div className="bg-slate-800/60 backdrop-blur-md border border-slate-700/50 p-6 rounded-2xl shadow-lg space-y-6 sticky top-24">
                    <h2 className="text-xl font-bold text-white">Customize</h2>
                    <div>
                        <label htmlFor="subject" className="block text-sm font-medium text-gray-300 mb-2">Subject (Optional)</label>
                        <input type="text" id="subject" value={subject} onChange={e => setSubject(e.target.value)} placeholder="e.g., a cybernetic cat, ancient forest" className="w-full bg-slate-900/70 border border-slate-600 rounded-lg px-3 py-2.5 text-white placeholder-gray-500 focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition"/>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Prompt Style</label>
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
                            {PROMPT_STYLE_OPTIONS.map(opt => (
                                <button 
                                    key={opt.value} 
                                    onClick={() => setPromptStyle(opt.value)}
                                    className={`px-2 py-2 text-sm font-semibold rounded-lg transition-colors duration-200 border-2 border-transparent ${
                                        promptStyle === opt.value 
                                        ? 'bg-violet-600 text-white'
                                        : 'bg-slate-700/50 hover:bg-slate-600/50 text-gray-300'
                                    }`}
                                >
                                    {opt.label}
                                </button>
                            ))}
                        </div>
                    </div>
                    <div>
                        <label htmlFor="negative" className="block text-sm font-medium text-gray-300 mb-2">Negative Prompt (Optional)</label>
                        <textarea id="negative" rows={3} value={negativePrompt} onChange={e => setNegativePrompt(e.target.value)} placeholder="Things to avoid, e.g., blurry, text, watermark" className="w-full bg-slate-900/70 border border-slate-600 rounded-lg px-3 py-2.5 text-white placeholder-gray-500 focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition"/>
                    </div>
                    <div className="pt-2 space-y-3">
                         <motion.button 
                            onClick={handleGenerate} 
                            disabled={isButtonDisabled} 
                            className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold py-3 px-6 rounded-xl transition-all duration-300 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                            whileHover={{ scale: isButtonDisabled ? 1 : 1.05 }}
                            whileTap={{ scale: isButtonDisabled ? 1 : 0.98 }}
                         >
                            <motion.div
                                variants={iconVariants}
                                animate={isLoading ? 'loading' : 'idle'}
                            >
                                <GenerateIcon className="w-6 h-6"/>
                            </motion.div>
                            {isLoading ? 'Generating...' : 'Generate Prompt'}
                        </motion.button>
                        <p className="text-center text-xs text-gray-400">
                            You have <span className="font-bold text-gray-200">{promptsRemaining}</span> out of {MAX_PROMPTS_PER_DAY} prompts remaining today.
                        </p>
                    </div>
                     {error && <div className="text-red-400 bg-red-900/50 border border-red-700 p-3 rounded-lg text-sm">{error}</div>}
                </div>
            </div>
        </div>

        {history.length > 0 && <HistoryPanel history={history} onDelete={deleteHistoryItem} onClear={clearHistory} />}
    </div>
  );
};