import { deliverablesData } from '../data';
import { FadeIn } from './FadeIn';
import { CheckSquare, Calendar, UserCheck } from 'lucide-react';

export function PendingActions() {
  return (
    <section id="entregas" className="py-28 px-6 md:px-12 bg-brand-white border-t-4 border-brand-graphite/5">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <FadeIn>
          <div className="flex items-center gap-3 mb-4">
            <CheckSquare className="text-brand-coral w-8 h-8" />
            <span className="text-brand-coral font-bold tracking-widest uppercase text-sm">
              {deliverablesData.eyebrow}
            </span>
          </div>
          <h2 className="text-brand-coral mb-12 text-4xl sm:text-5xl md:text-6xl font-heading font-bold">
            {deliverablesData.title}
          </h2>
        </FadeIn>

        {/* Entregas Table (Page 12 of PDF) */}
        <FadeIn delay={0.1}>
          <div className="bg-brand-white border-2 border-brand-graphite/10 rounded-[14px] overflow-hidden shadow-lg">
            {/* Coral top bar matching PDF table header accent */}
            <div className="h-3 bg-brand-coral w-full" />

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b-2 border-brand-graphite/10 bg-brand-graphite/5">
                    <th className="py-5 px-6">
                      <div className="text-sm font-bold uppercase tracking-wider text-brand-graphite">
                        {deliverablesData.columns.what.label}
                      </div>
                      <div className="text-xs font-medium italic text-brand-graphite/60">
                        {deliverablesData.columns.what.sub}
                      </div>
                    </th>
                    <th className="py-5 px-6">
                      <div className="text-sm font-bold uppercase tracking-wider text-brand-graphite">
                        {deliverablesData.columns.who.label}
                      </div>
                      <div className="text-xs font-medium italic text-brand-graphite/60">
                        {deliverablesData.columns.who.sub}
                      </div>
                    </th>
                    <th className="py-5 px-6">
                      <div className="text-sm font-bold uppercase tracking-wider text-brand-graphite">
                        {deliverablesData.columns.when.label}
                      </div>
                      <div className="text-xs font-medium italic text-brand-graphite/60">
                        {deliverablesData.columns.when.sub}
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-graphite/10 text-sm md:text-base">
                  {deliverablesData.rows.map((row, idx) => (
                    <tr key={idx} className="hover:bg-brand-coral/[0.03] transition-colors">
                      <td className="py-5 px-6 font-heading font-bold text-brand-graphite text-base md:text-lg">
                        {row.what}
                      </td>
                      <td className="py-5 px-6 font-medium text-brand-graphite/85">
                        <span className="inline-flex items-center gap-2">
                          <UserCheck className="w-4 h-4 text-brand-coral shrink-0" />
                          {row.who}
                        </span>
                      </td>
                      <td className="py-5 px-6 font-mono font-bold text-brand-graphite whitespace-nowrap">
                        <span className="inline-flex items-center gap-2 bg-brand-graphite/5 px-3 py-1 rounded-[6px]">
                          <Calendar className="w-3.5 h-3.5 text-brand-coral" />
                          {row.when}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </FadeIn>

      </div>
    </section>
  );
}
