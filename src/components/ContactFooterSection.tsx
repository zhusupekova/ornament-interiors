import React from 'react';
import { OrnamentLogo } from './OrnamentLogo';

interface ContactFooterSectionProps {
  onOpenModal: (serviceName?: string) => void;
}

export const ContactFooterSection: React.FC<ContactFooterSectionProps> = ({
  onOpenModal,
}) => {
  return (
    <footer id="contacts" className="bg-[#070707] text-white pt-24 sm:pt-32 pb-12">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
        {/* Large "НАШИ КОНТАКТЫ" block with overlaid WHATSAPP / TELEGRAM / MAIL */}
        <div className="relative pb-16 sm:pb-24">
          <h2
            className="text-[40px] sm:text-[76px] lg:text-[108px] font-normal uppercase tracking-[-0.02em] leading-[0.92] text-[#454545] select-none"
          >
            НАШИ КОНТАКТЫ
          </h2>

          <div className="mt-4 sm:mt-0 sm:absolute sm:left-0 sm:right-0 sm:bottom-[64px] lg:bottom-[86px] grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-8 max-w-[820px]">
            <a
              href="#demo"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[22px] sm:text-[26px] lg:text-[28px] font-normal uppercase tracking-[0.01em] text-white hover:text-[#E4AA20] transition-colors w-fit"
            >
              WHATSAPP
            </a>
            <a
              href="#demo 000 000 000"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[22px] sm:text-[26px] lg:text-[28px] font-normal uppercase tracking-[0.01em] text-white hover:text-[#E4AA20] transition-colors w-fit"
            >
              TELEGRAM
            </a>
            <a
              href="#demo"
              className="text-[22px] sm:text-[26px] lg:text-[28px] font-normal uppercase tracking-[0.01em] text-white hover:text-[#E4AA20] transition-colors w-fit"
            >
              MAIL
            </a>
          </div>
        </div>

        {/* Top Hairline Divider */}
        <div className="border-t border-white/30" />

        {/* Main Footer Columns */}
        <div className="py-10 grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Column 1: Logo & Office/Org */}
          <div className="md:col-span-4">
            <a href="#hero" aria-label="ОРНАМЕНТ — наверх">
              <OrnamentLogo size="md" />
            </a>
            <p className="mt-4 text-[14px] font-bold text-white">Адрес офиса.</p>
            <p className="mt-8 text-[14px] font-bold text-white">Организация</p>
          </div>

          {/* Column 2: Menu */}
          <div className="md:col-span-4">
            <h3 className="text-[15px] font-bold uppercase text-white mb-5">
              МЕНЮ
            </h3>
            <nav className="grid grid-cols-2 gap-x-6 gap-y-4 text-[13px] font-normal text-white/90 max-w-[260px]">
              <a href="#hero" className="hover:text-[#E4AA20] transition-colors">
                ГЛАВНАЯ
              </a>
              <a href="#why-us" className="hover:text-[#E4AA20] transition-colors">
                ОТЗЫВЫ
              </a>
              <a href="#why-us" className="hover:text-[#E4AA20] transition-colors">
                О НАС
              </a>
              <a href="#faq" className="hover:text-[#E4AA20] transition-colors">
                F.A.Q
              </a>
              <a href="#services" className="hover:text-[#E4AA20] transition-colors">
                УСЛУГИ
              </a>
              <a href="#contacts" className="hover:text-[#E4AA20] transition-colors">
                КОНТАКТЫ
              </a>
            </nav>
          </div>

          {/* Column 3: Contacts */}
          <div className="md:col-span-4">
            <h3 className="text-[15px] font-bold uppercase text-white mb-5">
              КОНТАКТЫ
            </h3>
            <div className="space-y-4 text-[13px] text-white/90">
              <div className="grid grid-cols-[110px_1fr] items-center">
                <button
                  type="button"
                  onClick={() => onOpenModal()}
                  className="text-left hover:text-[#E4AA20] transition-colors cursor-pointer"
                >
                  WhatsApp
                </button>
                <a
                  href="#demo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#E4AA20] transition-colors"
                >
                  &nbsp;
                </a>
              </div>

              <div className="grid grid-cols-[110px_1fr] items-center">
                <span>Telegram</span>
                <a
                  href="#demo 000 000 000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#E4AA20] transition-colors tabular-nums"
                >
                  +000 000 000 000
                </a>
              </div>

              <div className="grid grid-cols-[110px_1fr] items-center">
                <span>Mail</span>
                <a
                  href="#demo"
                  className="hover:text-[#E4AA20] transition-colors break-all"
                >
                  demo@example.org
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Hairline Divider */}
        <div className="border-t border-white/30" />

        {/* Legal Row */}
        <div className="pt-4 flex flex-wrap items-center gap-6 text-[12px] font-bold text-white tabular-nums">
          <span>Демонстрационный проект · ОРНАМЕНТ</span>
        </div>
      </div>
    </footer>
  );
};
