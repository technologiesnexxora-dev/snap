import React from 'react';
import { UploadIcon } from './icons/UploadIcon';
import { ImageIcon } from './icons/ImageIcon';
import { GenerateIcon } from './icons/GenerateIcon';
import { DownloadIcon } from './icons/DownloadIcon';
import { HistoryIcon } from './icons/HistoryIcon';
import { SparklesIcon } from './icons/SparklesIcon';

const Step: React.FC<{ icon: React.ReactNode; title: string; description: string }> = ({ icon, title, description }) => (
  <div className="bg-slate-800/60 border border-slate-700/50 p-6 rounded-2xl flex items-start space-x-4 backdrop-blur-sm">
    <div className="flex-shrink-0 w-12 h-12 bg-slate-900 rounded-lg flex items-center justify-center text-violet-400">
      {icon}
    </div>
    <div>
      <h3 className="text-xl font-bold text-white">{title}</h3>
      <p className="text-gray-300 mt-1">{description}</p>
    </div>
  </div>
);

export const HowToUsePage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold text-white">How It Works</h1>
        <p className="mt-4 text-lg text-gray-300">Unlock your creativity in just a few simple steps.</p>
      </div>
      <div className="space-y-8">
        <Step
          icon={<UploadIcon className="w-7 h-7" />}
          title="Step 1: Upload an Image"
          description="Start by selecting an image from your device. You can either click the upload area to browse your files or simply drag and drop an image directly onto the designated zone. This image will serve as the inspiration for your AI-generated prompt."
        />
        <Step
          icon={<ImageIcon className="w-7 h-7" />}
          title="Step 2: Add a Subject"
          description="Optionally, provide a specific subject for the prompt. This helps the AI focus on the most important element of your image. If you leave it blank, the AI will intelligently analyze and determine the main subject on its own."
        />
         <Step
          icon={<SparklesIcon className="w-7 h-7" />}
          title="Step 3: Choose a Style"
          description="Select a prompt style from the dropdown menu. 'Technical' provides detailed, photorealistic instructions. 'Poetic' offers lyrical and evocative descriptions. 'Artistic' focuses on art styles and mediums, and 'JSON' creates a structured data output."
        />
        <Step
          icon={<GenerateIcon className="w-7 h-7" />}
          title="Step 4: Generate Your Prompt"
          description="Once you're ready, click the 'Generate Prompt' button. Our advanced AI will analyze your image and custom settings to craft a unique, high-quality prompt tailored to your specifications. Watch the magic happen in seconds!"
        />
        <Step
          icon={<DownloadIcon className="w-7 h-7" />}
          title="Step 5: Download and Use"
          description="Your generated prompt will appear on the screen. You can instantly copy it to your clipboard or download it as a .txt or .json file. It's now ready to be used in your favorite AI art generator like Midjourney or Stable Diffusion."
        />
         <Step
          icon={<HistoryIcon className="w-7 h-7" />}
          title="Step 6: Review Your History"
          description="All your generated prompts are automatically saved to the History panel. You can easily review your last five creations, helping you keep track of your creative journey and revisit past ideas."
        />
      </div>
    </div>
  );
};