import React from 'react';
import {
  Phone,
  Layers,
  Settings,
  Presentation,
  Link2,
  BarChart2,
} from 'lucide-react';
import { WORK_STAGES, WorkStage } from '../data/siteData';
import { StarRings } from './StarRings';

const StageIcon: React.FC<{ type: WorkStage['icon'] }> = ({ type }) => {
  const iconClass = 'w-[18px] h-[18px] text-[#03231b] shrink-0';
  switch (type) {
    case 'phone':
      return <Phone className={iconClass} />;
    case 'estimate':
      return <Layers className={iconClass} />;
    case 'details':
      return <Settings className={iconClass} />;
    case 'inspection':
      return <Presentation className={iconClass} />;
    case 'contract':
      return <Link2 className={iconClass} />;
    case 'control':
      return <BarChart2 className={iconClass} />;
  }
};

export const WorkStagesSection: React.FC = () => {
  return (
    <section id="stages" className="bg-[#083D31] text-white py-16 sm:py-24">
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6">
        {/* Centered Header Lockup */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
          <StarRings size="md" />
          <div className="text-center sm:text-left">
            <h2 className="text-[30px] sm:text-[36px] font-bold tracking-[-0.01em] text-white">
              Этапы работ
            </h2>
            <div className="mt-2.5 flex items-center justify-center sm:justify-start gap-2.5">
              <span className="text-[17px] sm:text-[19px] font-normal text-[#DFEAE6]">
                Эффективно
              </span>
              <span className="inline-flex items-center justify-center bg-[#E4AA20] text-white text-[14px] font-bold px-3.5 py-0.5 rounded-full leading-tight tabular-nums">
                80%
              </span>
            </div>
          </div>
        </div>

        {/* 3x2 Work Stages Grid */}
        <div className="mt-14 sm:mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
          {WORK_STAGES.map((stage) => (
            <div key={stage.id} className="max-w-[340px]">
              <div className="flex items-center gap-2.5">
                <StageIcon type={stage.icon} />
                <h3 className="text-[15.5px] sm:text-[16.5px] font-bold text-white leading-snug">
                  {stage.title}
                </h3>
              </div>
              <p className="mt-3 text-[13.5px] sm:text-[14px] leading-[1.52] text-white/85 font-normal">
                {stage.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
