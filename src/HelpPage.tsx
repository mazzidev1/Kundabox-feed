import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, ChevronLeft, HelpCircle } from 'lucide-react';

const helpSections = [
  {
    id: 'about-us',
    title: 'About Us',
    content: (
      <div className="space-y-4 text-gray-700 leading-relaxed">
        <p>With Kunda Box you can sell your digital content to a community of millions of users. Each Kunda Box you create has a limited number of copies. Once it sells out, only users who own a copy can sell it. Whenever a Kunda Box trades hands, you as the content creator gets a percentage of the sale. Watch your fans race to buy your Kunda Box before it sells out!</p>
        <p>We're a US based company registered in the state of Washington. We've proudly served thousands of customers since our initial launch in 2022.</p>
        <p>Check back regularly as we may update these user guide refences based on customer feedback and as we update our policies.</p>
      </div>
    )
  },
  {
    id: 'contact-us',
    title: 'Contact Us',
    content: (
      <div className="space-y-4 text-gray-700 leading-relaxed">
        <p>For any questions you can't find an answer here - email our support staff at <a href="mailto:contact@kundabox.com" className="text-primary hover:underline">contact@kundabox.com</a></p>
      </div>
    )
  },
  {
    id: 'returns-refund',
    title: 'Returns and Refund Policy',
    content: <div className="text-gray-700">Returns and Refund Policy details will be available here.</div>
  },
  {
    id: 'privacy-policy',
    title: 'Privacy Policy',
    content: <div className="text-gray-700">Privacy Policy details will be available here.</div>
  },
  {
    id: 'disclaimer',
    title: 'Disclaimer',
    content: <div className="text-gray-700">Disclaimer details will be available here.</div>
  },
  {
    id: 'content-guidelines',
    title: 'Content Guidelines',
    content: <div className="text-gray-700">Content Guidelines will be available here.</div>
  },
  {
    id: 'sales-reference',
    title: 'Sales Reference',
    content: <div className="text-gray-700">Sales Reference details will be available here.</div>
  },
  {
    id: 'payments-policy',
    title: 'Payments Policy',
    content: <div className="text-gray-700">Payments Policy details will be available here.</div>
  },
  {
    id: 'terms-conditions',
    title: 'Terms and Conditions',
    content: <div className="text-gray-700">Terms and Conditions will be available here.</div>
  }
];

export const HelpPage = ({ onBack }: { onBack: () => void }) => {
  const [activeSection, setActiveSection] = useState(helpSections[0].id);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const activeContent = helpSections.find(s => s.id === activeSection);

  return (
    <div className="min-h-screen bg-gray-50 animate-in fade-in duration-300">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 pt-6 pb-20">
        <div className="flex items-center gap-4 mb-8">
          <button 
            onClick={onBack}
            className="p-2 hover:bg-white rounded-full transition-colors shadow-sm bg-white/50"
          >
            <ChevronLeft className="w-6 h-6 text-gray-900" />
          </button>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <HelpCircle className="w-6 h-6 text-primary" />
            </div>
            <h1 className="font-serif font-bold text-[24px] md:text-[32px] text-gray-900">Help & Guide</h1>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-8 relative">
          {/* Mobile Sidebar Toggle */}
          <button 
            className="md:hidden flex items-center justify-between bg-white p-4 rounded-xl shadow-sm border border-gray-100"
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          >
            <span className="font-medium text-gray-900">{activeContent?.title}</span>
            <ChevronRight className={`w-5 h-5 text-gray-500 transition-transform ${isSidebarOpen ? 'rotate-90' : ''}`} />
          </button>

          {/* Sidebar */}
          <div className={`md:w-64 shrink-0 flex flex-col gap-2 ${isSidebarOpen ? 'block' : 'hidden md:flex'}`}>
            {helpSections.map(section => (
              <button
                key={section.id}
                onClick={() => {
                  setActiveSection(section.id);
                  setIsSidebarOpen(false);
                }}
                className={`text-left px-4 py-3 rounded-xl transition-all font-medium text-[15px] ${
                  activeSection === section.id 
                    ? 'bg-primary text-white shadow-md' 
                    : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-100 hover:border-gray-200'
                }`}
              >
                {section.title}
              </button>
            ))}
          </div>

          {/* Content Area */}
          <div className="flex-grow bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-10 min-h-[500px]">
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <h2 className="font-serif font-bold text-[28px] text-gray-900 mb-6 pb-4 border-b border-gray-100">
                {activeContent?.title}
              </h2>
              <div className="prose prose-gray max-w-none">
                {activeContent?.content}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};
