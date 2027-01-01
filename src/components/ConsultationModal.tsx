import React, { useEffect, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { SERVICES } from '../data/siteData';
import { OrnamentLogo } from './OrnamentLogo';

interface ConsultationModalProps {
  isOpen: boolean;
  initialService?: string;
  onClose: () => void;
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({
  isOpen,
  initialService = '',
  onClose,
}) => {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [service, setService] = useState(initialService);
  const [comment, setComment] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setService(initialService);
    setSubmitted(false);
    setError('');
  }, [initialService, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedContact = contact.trim();

    if (trimmedName.length < 2) {
      setError('Пожалуйста, укажите ваше имя.');
      return;
    }
    if (trimmedContact.length < 5) {
      setError('Пожалуйста, укажите телефон, Telegram или email для связи.');
      return;
    }

    setError('');
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-[500px] rounded-[28px] bg-[#070707] border border-white/15 p-6 sm:p-8 text-white shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Закрыть окно"
          className="absolute right-5 top-5 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <OrnamentLogo size="sm" />

        {!submitted ? (
          <>
            <h2 id="modal-title" className="mt-4 text-[24px] font-bold leading-tight">
              Бесплатная консультация
            </h2>
            <p className="mt-2 text-[13px] text-[#A1A1AA] leading-relaxed">
              Оставьте контакты, и наш специалист свяжется с вами для обсуждения проекта и составления сметы.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label htmlFor="consult-name" className="block text-[12px] font-medium text-white/80 mb-1.5">
                  Ваше имя
                </label>
                <input
                  id="consult-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Например, Алексей"
                  className="w-full rounded-xl bg-[#121212] border border-white/15 focus:border-[#E4AA20] focus:outline-none px-4 py-3 text-[14px] text-white placeholder:text-white/35 transition-colors"
                />
              </div>

              <div>
                <label htmlFor="consult-contact" className="block text-[12px] font-medium text-white/80 mb-1.5">
                  Телефон, Telegram или Email
                </label>
                <input
                  id="consult-contact"
                  type="text"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="+000 000 000 000"
                  className="w-full rounded-xl bg-[#121212] border border-white/15 focus:border-[#E4AA20] focus:outline-none px-4 py-3 text-[14px] text-white placeholder:text-white/35 transition-colors"
                />
              </div>

              <div>
                <label htmlFor="consult-service" className="block text-[12px] font-medium text-white/80 mb-1.5">
                  Интересующая услуга
                </label>
                <select
                  id="consult-service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full rounded-xl bg-[#121212] border border-white/15 focus:border-[#E4AA20] focus:outline-none px-4 py-3 text-[14px] text-white transition-colors"
                >
                  <option value="">Общая консультация</option>
                  {SERVICES.map((item) => {
                    const label = item.title.replace('\n', ' ');
                    return (
                      <option key={item.id} value={label}>
                        {label}
                      </option>
                    );
                  })}
                </select>
              </div>

              <div>
                <label htmlFor="consult-comment" className="block text-[12px] font-medium text-white/80 mb-1.5">
                  Комментарий (необязательно)
                </label>
                <textarea
                  id="consult-comment"
                  rows={3}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Площадь объекта, желаемые сроки или вопросы..."
                  className="w-full rounded-xl bg-[#121212] border border-white/15 focus:border-[#E4AA20] focus:outline-none px-4 py-3 text-[14px] text-white placeholder:text-white/35 transition-colors resize-none"
                />
              </div>

              {error && (
                <p className="text-[12.5px] text-red-400 font-medium">{error}</p>
              )}

              <button
                type="submit"
                className="w-full bg-[#E4AA20] hover:bg-[#f0b933] text-[#070707] font-semibold text-[14px] py-3.5 rounded-full transition-colors cursor-pointer"
              >
                Отправить заявку
              </button>
            </form>

            <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#A1A1AA]">
              <span>Или напишите напрямую:</span>
              <div className="flex items-center gap-4 text-white">
                <a
                  href="#demo 000 000 000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#E4AA20] transition-colors"
                >
                  Telegram
                </a>
                <a
                  href="#demo"
                  className="hover:text-[#E4AA20] transition-colors"
                >
                  Mail
                </a>
              </div>
            </div>
          </>
        ) : (
          <div className="py-8 text-center">
            <div className="mx-auto w-14 h-14 rounded-full bg-[#083D31] flex items-center justify-center text-[#E4AA20]">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h2 id="modal-title" className="mt-5 text-[22px] font-bold text-white">
              Заявка отправлена
            </h2>
            <p className="mt-2.5 text-[14px] text-[#A1A1AA] leading-relaxed">
              Спасибо, {name.trim()}! Мы получили ваш запрос
              {service ? ` по направлению «${service}»` : ''} и скоро свяжемся с вами по контакту {contact.trim()}.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-7 inline-flex items-center justify-center bg-[#083D31] hover:bg-[#0c5343] text-white font-semibold text-[14px] px-10 py-3 rounded-full transition-colors cursor-pointer"
            >
              Вернуться на сайт
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
