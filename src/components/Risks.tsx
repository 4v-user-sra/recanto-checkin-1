import { pendingRisksData } from '../data';
import { FadeIn } from './FadeIn';
import { ShieldAlert, HelpCircle } from 'lucide-react';

export function Risks() {
  return (
    <section id="riscos" className="py-28 px-6 md:px-12 bg-brand-graphite text-brand-white relative overflow-hidden">
      {/* Decorative overlays */}
      <div className="absolute top-0 right-0 w-[450px] h-[450px] bg-brand-coral rounded-bl-[140px] mix-blend-multiply opacity-20 pointer-events-none"></div>
      <div className="absolute -bottom-24 -left-24 w-[350px] h-[350px] bg-brand-dark rounded-tr-[140px] mix-blend-multiply opacity-40 pointer-events-none"></div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Header */}
        <FadeIn>
          <div className="flex items-center gap-3 mb-4">
            <ShieldAlert className="text-brand-coral w-8 h-8" />
            <span className="text-brand-coral font-bold tracking-widest uppercase text-sm">
              {pendingRisksData.eyebrow}
            </span>
          </div>
          <h2 className="text-brand-white mb-4 text-4xl sm:text-5xl md:text-6xl font-heading font-bold">
            {pendingRisksData.title}
          </h2>
          <p className="text-lg text-brand-white/75 font-medium max-w-3xl mb-12">
            {pendingRisksData.subtitle}
          </p>
        </FadeIn>

        {/* Pendências Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pendingRisksData.items.map((item, idx) => (
            <FadeIn
              key={item.id}
              delay={idx * 0.1}
              className="bg-brand-white/5 border border-brand-white/15 hover:border-brand-coral/60 rounded-[14px] p-6 md:p-8 flex flex-col justify-between transition-all duration-300"
            >
              <div>
                <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-brand-coral mb-4">
                  <HelpCircle className="w-4 h-4" />
                  {item.tag}
                </div>

                <h3 className="text-xl md:text-2xl font-heading font-bold text-brand-white mb-6 leading-snug">
                  {item.title}
                </h3>
              </div>

              <div className="bg-brand-white/5 p-4 rounded-[10px] border-l-4 border-brand-coral">
                <p className="text-sm text-brand-white/85 leading-relaxed font-medium">
                  {item.detail}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>

      </div>
    </section>
  );
}
