
import React, { useState } from 'react';

const faqs = [
  {
    q: "How long does it take?",
    a: "The whole process usually takes between 3 to 5 minutes from selecting your card to receiving your code."
  },
  {
    q: "Is it really free?",
    a: "Yes! The advertisers pay for the gift cards in exchange for you installing and engaging with the apps for a short period."
  },
  {
    q: "Can I do it more than once?",
    a: "Each device is eligible for one reward per campaign. Using multiple devices is allowed."
  },
  {
    q: "Why do I need to watch for 60 seconds?",
    a: "To ensure that you are a real user and not a bot, our tracking system requires at least 60 seconds of active app usage."
  }
];

const Faq: React.FC = () => {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="py-20">
      <div className="container mx-auto px-4 max-w-3xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-10 text-center">Questions?</h2>
        
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="rounded-2xl glass border border-white/5 overflow-hidden">
              <button 
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between p-6 text-left font-bold text-lg hover:bg-white/5 transition-colors"
              >
                {faq.q}
                <svg 
                  className={`w-6 h-6 transition-transform ${open === i ? 'rotate-180' : ''}`} 
                  fill="none" viewBox="0 0 24 24" stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {open === i && (
                <div className="px-6 pb-6 text-gray-400">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Faq;
