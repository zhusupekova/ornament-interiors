import React, { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { OrnamentLogo } from './OrnamentLogo';

interface NavbarAndHeroProps {
  onOpenModal: (serviceName?: string) => void;
}

const NAV_LINKS = [
  { label: 'Преимущества', href: '#why-us' },
  { label: 'Услуги', href: '#services' },
  { label: 'Проекты', href: '#why-us-showcase' },
  { label: 'Этапы работ', href: '#stages' },
  { label: 'Вопросы и ответы', href: '#faq' },
];

export const NavbarAndHero: React.FC<NavbarAndHeroProps> = ({ onOpenModal }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <section
      id="hero"
      className="relative bg-[#083D31] text-white overflow-hidden pt-5 pb-16 sm:pb-24"
    >
      {/* Subtle diagonal hatch pattern on right half matching reference */}
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-[58%] opacity-25"
        aria-hidden="true"
      >
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id="emerald-hatch"
              width="48"
              height="48"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(14)"
            >
              <line
                x1="12"
                y1="4"
                x2="14"
                y2="20"
                stroke="#ffffff"
                strokeOpacity="0.32"
                strokeWidth="1"
                strokeLinecap="round"
              />
              <line
                x1="34"
                y1="26"
                x2="38"
                y2="42"
                stroke="#ffffff"
                strokeOpacity="0.24"
                strokeWidth="1"
                strokeLinecap="round"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#emerald-hatch)" />
        </svg>
      </div>

      {/* Top Floating Pill Navigation */}
      <div className="relative z-20 max-w-[1220px] mx-auto px-4 sm:px-6">
        <header className="bg-[#070707] rounded-full px-5 sm:px-7 py-2.5 flex items-center justify-between gap-4 shadow-lg">
          {/* Left Brand + Quality Badge */}
          <div className="flex items-center gap-3 shrink-0">
            <a href="#hero" aria-label="ОРНАМЕНТ — на главную" className="shrink-0">
              <OrnamentLogo size="sm" />
            </a>
            <span className="hidden sm:inline-flex items-center justify-center bg-[#E4AA20] text-[#070707] text-[11px] font-semibold px-4 py-1 rounded-full leading-none whitespace-nowrap shrink-0">
              Качество
            </span>
          </div>

          {/* Center Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7 text-[12px] font-medium text-white/90">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href + link.label}
                href={link.href}
                className="hover:text-[#E4AA20] transition-colors whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right CTA + Mobile Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onOpenModal()}
              className="hidden sm:inline-flex items-center justify-center border border-white/80 hover:border-[#E4AA20] hover:bg-[#E4AA20] hover:text-[#070707] text-white text-[12px] font-medium px-5 py-1.5 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Бесплатная консультация
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Закрыть меню' : 'Открыть меню'}
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </header>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-3 bg-[#070707] rounded-3xl p-5 border border-white/10 shadow-xl space-y-3">
            <nav className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href + link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-[14px] font-medium text-white/90 hover:text-[#E4AA20] transition-colors py-1"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenModal();
              }}
              className="w-full border border-white/80 text-white hover:bg-[#E4AA20] hover:text-[#070707] hover:border-[#E4AA20] text-[13px] font-medium px-5 py-2.5 rounded-full transition-colors cursor-pointer"
            >
              Бесплатная консультация
            </button>
          </div>
        )}
      </div>

      {/* Hero Main Content */}
      <div className="relative z-10 max-w-[1220px] mx-auto px-4 sm:px-6 pt-10 sm:pt-14">
        {/* Giant Headline */}
        <h1 className="uppercase tracking-[-0.02em] leading-[1.03]">
          <span className="block text-[40px] sm:text-[62px] lg:text-[74px] font-extrabold text-white">
            ОРНАМЕНТ
          </span>
          <span className="block text-[28px] sm:text-[48px] lg:text-[64px] font-normal text-[#DFEAE6] mt-0.5">
            ДОМ ТАМ, ГДЕ СЕРДЦЕ
          </span>
        </h1>

        {/* 2-Column Split: Left Copy + CTA, Right Oval Interior Visual */}
        <div className="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-start">
          {/* Left Column */}
          <div className="lg:col-span-5 pt-2 sm:pt-4 max-w-[440px]">
            <p className="text-[15px] sm:text-[16px] leading-[1.52] text-white/90 font-normal">
              Предоставляем услуги по расширению и ремонту квартир под ключ,
              строительству домов, комплексному управлению проектами, а также
              изготовлению мебели на заказ
            </p>
            <p className="mt-6 text-[15px] sm:text-[16px] leading-[1.52] text-white/90 font-normal">
              Мы работаем так же ответственно, как и вы. Обратитесь к нам прямо
              сейчас и начните проект без промедления!
            </p>
            <div className="mt-9">
              <a
                href="#why-us"
                className="inline-flex items-center justify-center bg-[#070707] hover:bg-[#171717] text-white text-[14px] font-semibold px-14 py-4 rounded-full transition-colors whitespace-nowrap"
              >
                Подробнее
              </a>
            </div>
          </div>

          {/* Right Column: Oval Interior Photo + Overlapping Golden Arrow Circle */}
          <div className="lg:col-span-7 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[680px]">
              <div className="relative overflow-hidden rounded-full aspect-[760/475] bg-[#062d24]">
                <img
                  src={import.meta.env.BASE_URL + "images/hero-interior.png"}
                  alt="Современный интерьер лаунж-зоны с живыми оливковыми деревьями"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Interactive Golden Circular Action Button matching exact screenshot position */}
              <button
                type="button"
                onClick={() => onOpenModal()}
                aria-label="Записаться на бесплатную консультацию"
                className="group absolute right-[0.5%] top-[17.5%] w-[15%] aspect-square rounded-full bg-[#E4AA20] hover:bg-[#f0b933] text-[#070707] flex items-center justify-center shadow-lg transition-transform duration-200 hover:scale-105 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <ArrowUpRight className="w-[46%] h-[46%] stroke-[2.4] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
