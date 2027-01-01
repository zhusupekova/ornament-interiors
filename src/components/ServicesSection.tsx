import React, { useState } from 'react';
import { Building2 } from 'lucide-react';
import { SERVICES } from '../data/siteData';
import { StarRings } from './StarRings';

interface ServicesSectionProps {
  onOpenModal: (serviceName?: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onOpenModal }) => {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section id="services" className="bg-[#070707] text-white py-20 sm:py-24">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
        <h2 className="text-[32px] sm:text-[40px] font-bold text-center tracking-[-0.01em] text-white">
          Виды услуг
        </h2>

        {/* 3-Column Grid: 8 Service Cards + 9th Cell Decorative Star Rings */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-9 gap-y-12">
          {SERVICES.map((service) => {
            const singleLineName = service.title.replace('\n', ' ');
            const hasFailed = failedImages[service.id];

            return (
              <article key={service.id} className="flex flex-col">
                <div className="relative overflow-hidden rounded-[18px] aspect-[372/247] bg-[#121212]">
                  {!hasFailed ? (
                    <img
                      src={service.image}
                      alt={service.alt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [service.id]: true }))
                      }
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-[#083D31]/40 p-6 text-center">
                      <Building2 className="w-10 h-10 text-[#E4AA20] mb-2" />
                      <span className="text-xs font-semibold uppercase text-white/80">
                        {singleLineName}
                      </span>
                    </div>
                  )}
                </div>

                <h3 className="mt-4 text-[15px] sm:text-[16px] font-bold uppercase leading-[1.28] text-white whitespace-pre-line min-h-[42px]">
                  {service.title}
                </h3>

                <div className="mt-4">
                  <button
                    type="button"
                    onClick={() => onOpenModal(singleLineName)}
                    className="inline-flex items-center justify-center bg-[#E4AA20] hover:bg-[#f0b933] text-[#070707] text-[12px] font-semibold px-7 py-2 rounded-full transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Связаться
                  </button>
                </div>
              </article>
            );
          })}

          {/* 9th Cell: Decorative Star Rings matching bottom-right of Screenshot 4.12.02 PM */}
          <div className="hidden lg:flex items-center justify-center">
            <StarRings size="lg" />
          </div>
        </div>
      </div>
    </section>
  );
};
