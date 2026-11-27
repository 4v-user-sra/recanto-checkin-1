import { conversionFunnelData } from '../data';
import { FadeIn } from './FadeIn';
import { Filter } from 'lucide-react';

export function Funnel() {
  return (
    <section id="funil" className="py-28 px-6 md:px-12 bg-brand-white border-t-4 border-brand-graphite/5">
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <div className="flex items-center gap-3 mb-4">
            <Filter className="text-brand-coral w-8 h-8" />
            <span className="text-brand-coral font-bold tracking-widest uppercase text-sm">
              Funil de Conversão • R O P R E
            </span>
          </div>
          <h2 className="text-brand-coral mb-6 text-4xl sm:text-5xl md:text-6xl font-heading font-bold">
            {conversionFunnelData.title}
          </h2>
          <p className="text-lg md:text-xl text-brand-graphite font-medium leading-relaxed max-w-3xl mb-12">
            {conversionFunnelData.subtitle}
          </p>
        </FadeIn>

        <div className="space-y-4">
          {conversionFunnelData.stages.map((stage, idx) => (
            <FadeIn key={idx} delay={idx * 0.08} className="bg-brand-white border-2 border-brand-graphite/10 rounded-[12px] p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div>
                  <h3 className="text-xl font-heading font-bold text-brand-graphite">{stage.name}</h3>
                  <p className="text-xs text-brand-graphite/60 font-medium">{stage.description}</p>
                </div>
                <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
                  {stage.growth}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="bg-brand-graphite/5 p-3 rounded-[8px]">
                  <div className="text-xs text-brand-graphite/60">{conversionFunnelData.periodOct}</div>
                  <div className="font-bold text-brand-graphite">{stage.octPercentLabel} ({stage.octCount})</div>
                </div>
                <div className="bg-brand-coral/10 p-3 rounded-[8px]">
                  <div className="text-xs text-brand-coral">{conversionFunnelData.periodNov}</div>
                  <div className="font-bold text-brand-coral">{stage.novPercentLabel} ({stage.novCount})</div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
