import React from 'react';
import { OrnamentLogo } from './OrnamentLogo';
import { StarRings } from './StarRings';

interface WhyUsSectionProps {
  onOpenModal: (serviceName?: string) => void;
}

export const WhyUsSection: React.FC<WhyUsSectionProps> = ({ onOpenModal }) => {
  return (
    <section id="why-us" className="bg-[#070707] text-white pt-14 sm:pt-20 pb-20 sm:pb-24">
      <div className="max-w-[1220px] mx-auto px-4 sm:px-6">
        {/* Top 2-Column Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* Left Column */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div className="flex items-center gap-4">
              <StarRings size="md" />
              <h2 className="text-[28px] sm:text-[32px] font-bold tracking-[-0.01em] text-white">
                Почему мы
              </h2>
            </div>

            <div className="mt-16 lg:mt-24 max-w-[335px]">
              <p className="text-[12.5px] sm:text-[13px] leading-[1.55] text-[#A1A1AA]">
                Наша миссия воплотить вашу идею быстро, качественно и без лишних
                хлопот. Ведь дом — это источник вдохновения, уюта и силы для
                вашей семьи.
              </p>
              <button
                type="button"
                onClick={() => onOpenModal()}
                className="mt-6 inline-flex items-center justify-center bg-[#083D31] hover:bg-[#0c5343] text-white text-[14px] font-semibold px-8 py-3.5 rounded-full transition-colors whitespace-nowrap cursor-pointer"
              >
                Записаться на консультацию
              </button>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-7 lg:pl-6">
            <h3 className="text-[26px] sm:text-[34px] lg:text-[38px] font-light uppercase leading-[1.18] tracking-[-0.01em] text-white">
              ОРНАМЕНТ СОЗДАЕТ
              <br />
              ПРОСТРАНСТВО, <span className="text-[#6E6E73]">В КОТОРОМ</span>
              <br />
              ХОЧЕТСЯ ЖИТЬ, <span className="text-[#6E6E73]">МЕЧТАТЬ</span>
              <br />
              И БЫТЬ СОБОЙ.
            </h3>

            <p className="mt-5 max-w-[390px] text-[12.5px] sm:text-[13px] leading-[1.55] text-[#A1A1AA]">
              Доверьте нам создание вашего идеального дома, и мы воплотим самые
              смелые идеи в реальность.
            </p>

            {/* 3 KPI Stats */}
            <div className="mt-10 grid grid-cols-3 gap-6 sm:gap-10 max-w-[540px]">
              <div>
                <div className="text-[28px] sm:text-[34px] font-bold leading-none tabular-nums">
                  <span className="text-white">95</span>{' '}
                  <span className="text-[#E4AA20]">%</span>
                </div>
                <p className="mt-3 text-[11.5px] sm:text-[12px] leading-[1.35] text-[#A1A1AA]">
                  рекомендуют
                  <br />
                  нас друзьям
                </p>
              </div>

              <div>
                <div className="text-[28px] sm:text-[34px] font-bold leading-none tabular-nums">
                  <span className="text-white">10</span>{' '}
                  <span className="text-[#E4AA20]">+</span>
                </div>
                <p className="mt-3 text-[11.5px] sm:text-[12px] leading-[1.35] text-[#A1A1AA]">
                  Лет опыта
                  <br />
                  на рынке
                </p>
              </div>

              <div>
                <div className="text-[28px] sm:text-[34px] font-bold leading-none tabular-nums">
                  <span className="text-white">300</span>{' '}
                  <span className="text-[#E4AA20]">+</span>
                </div>
                <p className="mt-3 text-[11.5px] sm:text-[12px] leading-[1.35] text-[#A1A1AA]">
                  Успешных проектов
                  <br />в Москве и МО
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Centered Bedroom Pill Showcase */}
        <div id="why-us-showcase" className="mt-16 sm:mt-20 flex flex-col items-center">
          <div className="relative w-full max-w-[820px] pb-7">
            {/* Subtle dark backing card extending slightly at bottom */}
            <div
              className="absolute inset-x-0 bottom-0 top-[28%] bg-[#121212] rounded-b-[110px] sm:rounded-b-[160px] rounded-t-[48px]"
              aria-hidden="true"
            />
            {/* Pill-cropped bedroom photo */}
            <div className="relative z-10 overflow-hidden rounded-full aspect-[872/365] bg-[#141414]">
              <img
                src={import.meta.env.BASE_URL + "images/whyus-bedroom.png"}
                alt="Дизайнерский ремонт спальни с декоративной подсветкой"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Centered ОРНАМЕНТ logo overlapping bottom border */}
            <div className="relative z-20 -mt-6 sm:-mt-8 flex justify-center">
              <OrnamentLogo size="lg" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
