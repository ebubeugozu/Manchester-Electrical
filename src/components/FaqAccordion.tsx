import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FaqItem } from '../data/siteData';

interface FaqAccordionProps {
  items: FaqItem[];
  heading?: string;
  intro?: string;
}

export const FaqAccordion: React.FC<FaqAccordionProps> = ({ items, heading, intro }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div>
      {heading && (
        <div className="max-w-2xl mb-10">
          <h2 className="font-display text-[28px] sm:text-[36px] lg:text-[42px] font-bold tracking-tight text-[#0B1626] leading-[1.15]">
            {heading}
          </h2>
          {intro && <p className="mt-4 text-base sm:text-lg text-[#475569] leading-relaxed">{intro}</p>}
        </div>
      )}

      <div className="border-t border-[#DCE2E8] divide-y divide-[#DCE2E8]">
        {items.map((item, idx) => {
          const isOpen = openIndex === idx;
          const panelId = `faq-panel-${idx}`;
          const buttonId = `faq-button-${idx}`;
          return (
            <div key={item.question}>
              <h3>
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full py-5 sm:py-6 flex items-center justify-between gap-6 text-left group focus-visible:outline-2 focus-visible:outline-[#F5C542]"
                >
                  <span className="font-display text-base sm:text-lg font-semibold text-[#0B1626] group-hover:text-[#132438]">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#475569] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#0B1626]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </h3>
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                hidden={!isOpen}
                className="pb-6 pr-8 text-[15px] sm:text-base text-[#475569] leading-relaxed max-w-3xl"
              >
                {item.answer}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
