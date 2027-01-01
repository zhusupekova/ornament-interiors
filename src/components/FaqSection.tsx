import React from 'react';
import { FAQ_ITEMS } from '../data/siteData';

export const FaqSection: React.FC = () => {
  return (
    <section id="faq" className="bg-[#083D31] text-white py-20 sm:py-24">
      <div className="max-w-[820px] mx-auto px-4 sm:px-6">
        <h2 className="text-[32px] sm:text-[40px] font-bold text-center tracking-[-0.01em] text-white">
          Частые вопросы
        </h2>

        <div className="mt-12 space-y-4">
          {FAQ_ITEMS.map((item) => (
            <div key={item.id} className="space-y-4">
              {/* Client Question Bubble (Black with bottom-left speech tail) */}
              <div className="relative bg-[#070707] text-white rounded-[26px] px-6 sm:px-8 py-4 sm:py-4.5">
                <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-5">
                  <span className="text-[10px] font-bold tracking-[0.06em] uppercase text-white/95 w-[90px] shrink-0">
                    КЛИЕНТ:
                  </span>
                  <p className="text-[13.5px] sm:text-[14px] font-normal leading-[1.45] text-white">
                    {item.question}
                  </p>
                </div>
                {/* Bottom-left speech tail */}
                <svg
                  viewBox="0 0 22 18"
                  className="absolute -bottom-[10px] left-3.5 w-[20px] h-[16px] text-[#070707]"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M20 0C14 7 6 12 0 16C8 14 14 11 22 4L20 0Z" />
                </svg>
              </div>

              {/* Support Answer Bubble (White with bottom-right speech tail) */}
              <div className="relative bg-white text-[#111111] rounded-[26px] px-6 sm:px-8 py-5 sm:py-6">
                <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-5">
                  <span className="text-[10px] font-bold tracking-[0.06em] uppercase text-[#111111] w-[90px] shrink-0">
                    ПОДДЕРЖКА:
                  </span>
                  <p className="text-[13px] sm:text-[13.5px] font-normal leading-[1.52] text-[#1F2937]">
                    {item.answer}
                  </p>
                </div>
                {/* Bottom-right speech tail */}
                <svg
                  viewBox="0 0 22 18"
                  className="absolute -bottom-[10px] right-3.5 w-[20px] h-[16px] text-white"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M2 0C8 7 16 12 22 16C14 14 8 11 0 4L2 0Z" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
