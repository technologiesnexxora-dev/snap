import React, { useState } from 'react';

const FaqItem: React.FC<{ question: string; answer: string }> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-slate-700/50">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center text-left py-5 px-2"
      >
        <h3 className="text-lg font-semibold text-white">{question}</h3>
        <svg
          className={`w-6 h-6 text-gray-400 transform transition-transform duration-300 ${isOpen ? 'rotate-180' : 'rotate-0'}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96' : 'max-h-0'}`}>
        <p className="text-gray-300 pb-5 px-2">{answer}</p>
      </div>
    </div>
  );
};

const faqs = [
    {
      q: "What types of images can I upload?",
      a: "You can upload most common image formats, including JPEG, PNG, WEBP, and GIF. For best results, use a clear, high-quality image that distinctly features your desired subject."
    },
    {
      q: "How does the 'Prompt Style' change the output?",
      a: "Each style tailors the AI's output for a different purpose. 'Technical' is for photorealistic detail, 'Poetic' creates artistic and metaphorical text, 'Artistic' suggests specific art styles and artists, and 'JSON' provides a structured data format for developers or advanced workflows."
    },
    {
      q: "Is there a limit to how many prompts I can generate?",
      a: "Currently, the web app is free to use without a hard limit. However, we encourage fair use to ensure the service remains available for everyone. In the future, we may introduce usage tiers."
    },
    {
      q: "How is my prompt history saved?",
      a: "Your prompt history is saved directly in your browser's localStorage. This means it's private to you and stored only on your computer. Clearing your browser's cache or data may erase your history."
    },
    {
      q: "Can I use the generated prompts commercially?",
      a: "Yes, the prompts you generate are yours to use as you wish, including for commercial projects. The prompts are tools to help you create, and the final artwork you produce is your own."
    },
    {
      q: "What is a 'Negative Prompt'?",
      a: "A negative prompt is a way to tell the AI art generator what you *don't* want to see in the final image. Common examples include 'blurry,' 'extra limbs,' 'watermark,' or 'text.' This helps you refine the output and avoid common AI art mistakes."
    },
    {
      q: "How do I download my prompt?",
      a: "Once a prompt is generated, a 'Download' icon will appear in the top-right corner of the output box. Clicking this will save the prompt to your computer as a .txt file (or a .json file if you selected the JSON style)."
    },
    {
      q: "Why isn't my image uploading?",
      a: "Please ensure your image is a supported file type (JPG, PNG, etc.) and that it is not excessively large. If you're on a slow connection, it may take a moment. If the problem persists, try refreshing the page or using a different browser."
    },
    {
      q: "Is my data and privacy protected?",
      a: "Absolutely. The uploaded image is sent to the Gemini API for analysis and is not stored on our servers. Your prompt history is stored locally on your device. We are committed to protecting your privacy."
    },
    {
      q: "Who is behind this amazing tool?",
      a: "Prompt Vision was built by a world-class senior frontend React engineer with deep expertise in Gemini API and UI/UX design, aiming to provide a powerful and beautiful tool for the creative community."
    }
];


export const FaqsPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold text-white">Frequently Asked Questions</h1>
        <p className="mt-4 text-lg text-gray-300">Have questions? We've got answers.</p>
      </div>
      <div className="bg-slate-800/60 backdrop-blur-md border border-slate-700/50 rounded-2xl p-4 md:p-8">
        {faqs.map((faq, index) => (
          <FaqItem key={index} question={faq.q} answer={faq.a} />
        ))}
      </div>
    </div>
  );
};