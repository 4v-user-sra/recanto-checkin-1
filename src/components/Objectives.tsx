import { objectivesData } from '../data';
import { FadeIn } from './FadeIn';
import { Target, Flag } from 'lucide-react';

export function Objectives() {
  return (
    <section id="objetivos" className="py-28 px-6 md:px-12 bg-brand-coral text-brand-white relative overflow-hidden">
      {/* Decorative Brand Overlays */}
      <div className="absolute -top-32 -right-32 w-[650px] h-[650px] bg-brand-accent rounded-bl-[140px] mix-blend-multiply opacity-50 pointer-events-none"></div>
      <div className="absolute -bottom-24 -left-24 w-[450px] h-[450px] bg-brand-dark rounded-tr-[140px] mix-blend-multiply opacity-60 pointer-events-none"></div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section Pill & Title */}
        <FadeIn>
          <div className="flex items-center gap-3 mb-4">
            <Target className="w-8 h-8 text-brand-white" />
            <span className="font-bold tracking-widest uppercase text-sm text-brand-white/90">
              {objectivesData.eyebrow}
            </span>
          </div>
          <h2 className="text-brand-white mb-12 text-4xl sm:text-5xl md:text-6xl font-heading font-bold">
            {objectivesData.title}
          </h2>
        </FadeIn>

        {/* Macro Objective Banner */}
        <FadeIn delay={0.1} className="bg-brand-white text-brand-graphite rounded-[14px] p-8 md:p-12 mb-12 shadow-2xl">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-6 border-b border-brand-graphite/10">
            <div className="flex items-center gap-2 font-mono font-bold text-xs uppercase tracking-widest text-brand-coral">
              <Flag className="w-4 h-4 text-brand-coral" /> Objetivo • {objectivesData.horizon}
            </div>
            <div className="bg-brand-coral text-brand-white text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full">
              Mídia Online: {objectivesData.budget}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <p className="text-lg md:text-2xl font-heading font-bold text-brand-graphite leading-relaxed">
                {objectivesData.macroStatement}
              </p>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-brand-graphite/5 border border-brand-graphite/10 p-5 rounded-[12px]">
                <span className="text-xs font-bold uppercase tracking-wider text-brand-graphite/60 block mb-1">
                  Volume de pedidos
                </span>
                <span className="text-xl md:text-2xl font-heading font-bold text-brand-graphite block">
                  {objectivesData.highlights.ordersTarget}
                </span>
                <span className="text-xs text-brand-graphite/60 mt-1 block">Meta de projeto</span>
              </div>

              <div className="bg-brand-coral/10 border-2 border-brand-coral/30 p-5 rounded-[12px]">
                <span className="text-xs font-bold uppercase tracking-wider text-brand-coral block mb-1">
                  Faturamento direto
                </span>
                <span className="text-xl md:text-2xl font-heading font-bold text-brand-coral block">
                  {objectivesData.highlights.revenueTarget}
                </span>
                <span className="text-xs text-brand-coral font-medium mt-1 block">Campanha projeto</span>
              </div>
            </div>
          </div>
        </FadeIn>

        {/* Indicators Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {objectivesData.indicators.map((ind, idx) => (
            <FadeIn
              key={idx}
              delay={0.15 + idx * 0.08}
              className="bg-brand-dark/70 border-2 border-brand-white/20 p-7 rounded-[14px] flex flex-col justify-between backdrop-blur-sm"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="bg-brand-white text-brand-dark px-3 py-1 rounded text-xs font-mono font-bold tracking-wider uppercase">
                    {ind.code}
                  </span>
                  <span className="text-xs uppercase font-bold tracking-widest text-brand-white/75">
                    {ind.badge}
                  </span>
                </div>

                <h3 className="text-lg md:text-xl font-heading font-bold mb-4 text-brand-white leading-snug">
                  {ind.title}
                </h3>
              </div>

              <div className="pt-4 border-t border-brand-white/15 flex flex-col gap-1 text-xs text-brand-white/85 font-semibold">
                <div>
                  Meta: <strong className="text-brand-white">{ind.target}</strong>
                </div>
                <div className="text-brand-white/75">{ind.current}</div>
              </div>
            </FadeIn>
          ))}
        </div>

      </div>
    </section>
  );
}
