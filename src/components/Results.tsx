import {
  ageBreakdownData,
  conversionFunnelData,
  financialOverview,
  investmentDistribution,
  novemberAdjustments,
  salesAdsData
} from '../data';
import { FadeIn } from './FadeIn';
import {
  TrendingUp,
  Wallet,
  ShoppingBag,
  Target,
  Zap,
  Percent,
  CheckCircle2,
  Layers,
  BarChart3,
  Users,
  SlidersHorizontal,
  Filter
} from 'lucide-react';
import { AnimatedCounter } from './AnimatedCounter';

export function Results() {
  const maxAgeCost = Math.max(...ageBreakdownData.rows.map((r) => r.costNum));

  return (
    <section id="resultados" className="py-28 px-6 md:px-12 bg-brand-white border-t-4 border-brand-graphite/5">
      <div className="max-w-6xl mx-auto">

        {/* Section Header */}
        <FadeIn>
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-4">
              <TrendingUp className="text-brand-coral w-8 h-8" />
              <span className="text-brand-coral font-bold tracking-widest uppercase text-xs md:text-sm">
                {financialOverview.eyebrow}
              </span>
            </div>
            <h2 className="text-brand-coral text-4xl md:text-[56px] leading-tight font-heading font-bold">
              {financialOverview.title}
            </h2>
          </div>
        </FadeIn>

        {/* Master Financial Highlight Box */}
        <FadeIn delay={0.1} className="bg-brand-coral rounded-[14px] p-8 md:p-12 mb-16 relative overflow-hidden text-brand-white shadow-xl">
          {/* Decorative collage shapes */}
          <div className="absolute top-0 right-0 w-72 h-72 bg-brand-dark rounded-bl-[90px] mix-blend-multiply opacity-80 pointer-events-none"></div>
          <div className="absolute -bottom-16 left-[20%] w-56 h-56 bg-brand-accent rounded-tr-[90px] mix-blend-multiply opacity-90 pointer-events-none"></div>

          <div className="relative z-10">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-6 border-b border-brand-white/20">
              <div className="flex items-center gap-2 font-bold uppercase tracking-widest text-xs md:text-sm text-brand-white/90">
                <Wallet className="w-5 h-5 text-brand-white" /> Vendas atribuídas aos anúncios (1–17 nov)
              </div>
              <div className="inline-flex items-center gap-2 bg-brand-white text-brand-coral px-4 py-1.5 rounded-full font-bold text-sm">
                <Zap className="w-4 h-4 fill-brand-coral" /> Retorno (ROAS): {financialOverview.roas}
              </div>
            </div>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
              <div>
                <span className="text-sm uppercase tracking-wider opacity-85 block mb-1 font-bold">
                  Vendas atribuídas ({financialOverview.revenueSub})
                </span>
                <div className="font-heading font-bold tracking-tight whitespace-nowrap text-5xl sm:text-6xl md:text-7xl lg:text-[88px] leading-none">
                  <AnimatedCounter
                    value={financialOverview.revenue}
                    prefix="R$ "
                    decimals={0}
                  />
                </div>
              </div>

              <div className="bg-brand-dark/70 border border-brand-white/20 px-8 py-5 rounded-[12px] backdrop-blur-sm">
                <div className="text-xs uppercase tracking-widest text-brand-white/80 font-bold mb-1">
                  Custo por pedido
                </div>
                <div className="text-3xl sm:text-4xl font-heading font-bold text-brand-white mb-1">
                  {financialOverview.costPerOrder}
                </div>
                <div className="text-xs text-brand-white/80 font-medium">
                  {financialOverview.costPerOrderSub}
                </div>
              </div>
            </div>

            {/* Key Metrics Row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 border-t-2 border-brand-white/20 pt-8">
              <div>
                <div className="text-xs uppercase tracking-wider opacity-80 mb-1 font-bold">Investimento</div>
                <div className="text-2xl sm:text-3xl font-heading font-bold mb-1">{financialOverview.spendFormatted}</div>
                <div className="text-xs opacity-75 font-medium">{financialOverview.spendSub}</div>
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider opacity-80 mb-1 font-bold flex items-center gap-1.5">
                  <ShoppingBag className="w-3.5 h-3.5" /> Pedidos no site
                </div>
                <div className="text-2xl sm:text-3xl font-heading font-bold mb-1">{financialOverview.orders}</div>
                <div className="text-xs opacity-75 font-medium">{financialOverview.ordersSub}</div>
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider opacity-80 mb-1 font-bold flex items-center gap-1.5">
                  <Target className="w-3.5 h-3.5" /> Retorno (ROAS)
                </div>
                <div className="text-2xl sm:text-3xl font-heading font-bold mb-1">{financialOverview.roas}</div>
                <div className="text-xs opacity-75 font-medium">{financialOverview.roasSub}</div>
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider opacity-80 mb-1 font-bold flex items-center gap-1.5">
                  <Percent className="w-3.5 h-3.5" /> Ticket médio
                </div>
                <div className="text-2xl sm:text-3xl font-heading font-bold text-brand-white mb-1">
                  {financialOverview.ticketMedio}
                </div>
                <div className="text-xs opacity-75 font-medium">{financialOverview.ticketMedioSub}</div>
              </div>
            </div>

            {/* Context Callout */}
            <div className="mt-8 pt-6 border-t border-brand-white/15 bg-brand-white/10 -mx-4 md:-mx-8 -mb-4 md:-mb-8 p-6 md:px-8 rounded-b-[12px] flex items-start gap-4">
              <CheckCircle2 className="w-6 h-6 text-brand-white shrink-0 mt-0.5" />
              <p className="text-sm md:text-base font-medium leading-relaxed text-brand-white/95">
                {financialOverview.summary}
              </p>
            </div>
          </div>
        </FadeIn>

        {/* Secondary Reach & Click Metrics Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-20">
          <FadeIn delay={0.1} className="bg-brand-white border-2 border-brand-graphite/10 p-6 rounded-[12px] hover:border-brand-coral transition-colors">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-coral block mb-2">Pessoas alcançadas</span>
            <div className="text-3xl md:text-4xl font-heading font-bold text-brand-graphite mb-1">{financialOverview.reach}</div>
            <p className="text-xs text-brand-graphite/70 font-medium">Frequência: <strong className="text-brand-graphite">{financialOverview.frequency}</strong></p>
          </FadeIn>

          <FadeIn delay={0.15} className="bg-brand-white border-2 border-brand-graphite/10 p-6 rounded-[12px] hover:border-brand-coral transition-colors">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-coral block mb-2">Impressões</span>
            <div className="text-3xl md:text-4xl font-heading font-bold text-brand-graphite mb-1">{financialOverview.impressions}</div>
            <p className="text-xs text-brand-graphite/70 font-medium">Exibições totais no período</p>
          </FadeIn>

          <FadeIn delay={0.2} className="col-span-2 lg:col-span-1 bg-brand-white border-2 border-brand-graphite/10 p-6 rounded-[12px] hover:border-brand-coral transition-colors">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-coral block mb-2">Cliques no link</span>
            <div className="text-3xl md:text-4xl font-heading font-bold text-brand-graphite mb-1">{financialOverview.linkClicks}</div>
            <p className="text-xs text-brand-graphite/70 font-medium">
              CTR <strong className="text-brand-graphite">{financialOverview.ctr}</strong> • CPC <strong className="text-brand-graphite">{financialOverview.cpc}</strong>
            </p>
          </FadeIn>
        </div>

        {/* Para onde foi o investimento */}
        <FadeIn delay={0.25} className="mb-24">
          <div className="flex items-center gap-3 mb-4">
            <Layers className="text-brand-coral w-7 h-7" />
            <h3 className="text-brand-graphite text-2xl md:text-4xl font-heading font-bold">
              {investmentDistribution.title}
            </h3>
          </div>
          <p className="text-brand-graphite/75 font-medium mb-8 text-base md:text-lg max-w-4xl leading-relaxed">
            {investmentDistribution.subtitle}
          </p>

          {/* Proportional Distribution Bar */}
          <div className="bg-brand-white border-2 border-brand-graphite/10 rounded-[12px] p-6 mb-6">
            <div className="w-full h-6 rounded-[6px] overflow-hidden flex mb-4">
              {investmentDistribution.bars.map((bar, idx) => (
                <div
                  key={idx}
                  style={{ width: `${bar.percent}%` }}
                  className={`${bar.colorClass} h-full transition-all`}
                  title={`${bar.label} · ${bar.percentLabel} · ${bar.amount}`}
                />
              ))}
            </div>
            <div className="flex flex-wrap gap-6 text-xs md:text-sm font-semibold text-brand-graphite">
              {investmentDistribution.bars.map((bar, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <span className={`w-3 h-3 rounded-xs ${bar.colorClass}`}></span>
                  <span>
                    {bar.label} · {bar.percentLabel} · <strong>{bar.amount}</strong>
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* 3 Campaigns Breakdown */}
          <div className="space-y-4">
            {investmentDistribution.campaigns.map((camp, idx) => (
              <div
                key={idx}
                className="bg-brand-white border-2 border-brand-graphite/10 hover:border-brand-coral rounded-[12px] p-6 transition-all duration-200"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-4 pb-4 border-b border-brand-graphite/10">
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-brand-coral mb-1">
                      {camp.share} do investimento
                    </div>
                    <h4 className="font-heading font-bold text-xl md:text-2xl text-brand-graphite">{camp.name}</h4>
                    <p className="text-xs md:text-sm text-brand-graphite/70 font-medium">{camp.subtitle}</p>
                  </div>
                  <div className="flex items-center gap-4 text-right">
                    <div>
                      <div className="text-xs font-bold uppercase text-brand-graphite/50 tracking-wider">Investido</div>
                      <div className="text-lg font-bold text-brand-graphite">{camp.spend}</div>
                    </div>
                    <div className={`px-4 py-2 rounded-[8px] ${camp.roasStatus === 'positive' ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-600'}`}>
                      <div className="text-xs font-bold uppercase tracking-wider">ROAS</div>
                      <div className="text-lg font-heading font-bold">{camp.roas}</div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 text-sm">
                  <div className="bg-brand-graphite/5 p-3 rounded-[8px]">
                    <div className="text-xs text-brand-graphite/60 font-medium">% do total</div>
                    <div className="text-lg font-heading font-bold text-brand-graphite">{camp.share}</div>
                  </div>
                  <div className="bg-brand-graphite/5 p-3 rounded-[8px]">
                    <div className="text-xs text-brand-graphite/60 font-medium">Cliques</div>
                    <div className="text-lg font-heading font-bold text-brand-graphite">{camp.clicks}</div>
                  </div>
                  <div className="bg-brand-graphite/5 p-3 rounded-[8px]">
                    <div className="text-xs text-brand-graphite/60 font-medium">Resultados</div>
                    <div className="text-lg font-heading font-bold text-brand-graphite">{camp.results}</div>
                  </div>
                  <div className="bg-brand-graphite/5 p-3 rounded-[8px]">
                    <div className="text-xs text-brand-graphite/60 font-medium">Pedidos</div>
                    <div className="text-lg font-heading font-bold text-brand-graphite">{camp.orders}</div>
                  </div>
                  <div className="bg-brand-graphite/5 p-3 rounded-[8px]">
                    <div className="text-xs text-brand-graphite/60 font-medium">Vendas</div>
                    <div className="text-lg font-heading font-bold text-brand-graphite">{camp.sales}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* Anúncios da campanha de vendas */}
        <FadeIn delay={0.2} className="mb-24">
          <div className="flex items-center gap-3 mb-4">
            <BarChart3 className="text-brand-coral w-7 h-7" />
            <h3 className="text-brand-graphite text-2xl md:text-4xl font-heading font-bold">
              {salesAdsData.title}
            </h3>
          </div>
          <p className="text-brand-graphite/75 font-medium mb-8 text-base md:text-lg max-w-4xl">
            {salesAdsData.subtitle}
          </p>

          <div className="bg-brand-white border-2 border-brand-graphite/10 rounded-[14px] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b-2 border-brand-graphite/10 bg-brand-graphite/5 text-xs font-bold uppercase tracking-wider text-brand-graphite/70">
                    <th className="py-3.5 px-4">Anúncio</th>
                    <th className="py-3.5 px-4 text-right">Investido</th>
                    <th className="py-3.5 px-4 text-right">Cliques</th>
                    <th className="py-3.5 px-4 text-right">Pedidos</th>
                    <th className="py-3.5 px-4 text-right">Custo/pedido</th>
                    <th className="py-3.5 px-4 text-right">Vendas</th>
                    <th className="py-3.5 px-4 text-right">ROAS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-graphite/10 text-sm">
                  {salesAdsData.rows.map((row, idx) => (
                    <tr key={idx} className="hover:bg-brand-graphite/[0.02] transition-colors">
                      <td className="py-3 px-4 font-semibold text-brand-graphite">{row.ad}</td>
                      <td className="py-3 px-4 text-right text-brand-graphite/80 font-medium">{row.spend}</td>
                      <td className="py-3 px-4 text-right text-brand-graphite/80 font-medium">{row.clicks}</td>
                      <td className="py-3 px-4 text-right font-bold text-brand-graphite">{row.orders}</td>
                      <td className={`py-3 px-4 text-right font-bold ${
                        row.costStatus === 'good'
                          ? 'text-emerald-700'
                          : row.costStatus === 'bad'
                          ? 'text-red-600'
                          : 'text-brand-graphite'
                      }`}>
                        {row.costPerOrder}
                      </td>
                      <td className="py-3 px-4 text-right font-semibold text-brand-graphite">{row.sales}</td>
                      <td className="py-3 px-4 text-right font-bold text-brand-graphite">{row.roas}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </FadeIn>

        {/* Custo por pedido por faixa de idade */}
        <FadeIn delay={0.2} className="mb-24">
          <div className="flex items-center gap-3 mb-4">
            <Users className="text-brand-coral w-7 h-7" />
            <h3 className="text-brand-graphite text-2xl md:text-4xl font-heading font-bold">
              {ageBreakdownData.title}
            </h3>
          </div>
          <p className="text-brand-graphite/75 font-medium mb-8 text-base md:text-lg max-w-4xl leading-relaxed">
            {ageBreakdownData.subtitle}
          </p>

          {/* Bar visualization matching PDF page 5 */}
          <div className="bg-brand-white border-2 border-brand-graphite/10 rounded-[14px] p-6 md:p-8 mb-6">
            <div className="grid grid-cols-6 gap-3 md:gap-6 items-end h-44 pb-2 border-b border-brand-graphite/10">
              {ageBreakdownData.rows.map((row, idx) => {
                const heightPercent = Math.round((row.costNum / maxAgeCost) * 100);
                return (
                  <div key={idx} className="flex flex-col items-center justify-end h-full">
                    <span className="text-xs md:text-sm font-bold text-brand-graphite mb-2">
                      {row.costPerOrder}
                    </span>
                    <div
                      style={{ height: `${Math.max(heightPercent, 28)}%` }}
                      className={`w-full max-w-[72px] rounded-t-[6px] transition-all ${
                        row.highlightBest ? 'bg-brand-coral' : 'bg-brand-graphite/20'
                      }`}
                    />
                  </div>
                );
              })}
            </div>
            <div className="grid grid-cols-6 gap-3 md:gap-6 pt-3 text-center">
              {ageBreakdownData.rows.map((row, idx) => (
                <div key={idx} className={`text-xs md:text-sm font-bold ${row.highlightBest ? 'text-brand-coral' : 'text-brand-graphite/70'}`}>
                  {row.age}
                </div>
              ))}
            </div>
          </div>

          {/* Age table */}
          <div className="bg-brand-white border-2 border-brand-graphite/10 rounded-[14px] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b-2 border-brand-graphite/10 bg-brand-graphite/5 text-xs font-bold uppercase tracking-wider text-brand-graphite/70">
                    <th className="py-3.5 px-4">Idade</th>
                    <th className="py-3.5 px-4 text-right">Pedidos</th>
                    <th className="py-3.5 px-4 text-right">Custo/pedido (vendas)</th>
                    <th className="py-3.5 px-4 text-right">ROAS (vendas)</th>
                    <th className="py-3.5 px-4 text-right">Investido no topo</th>
                    <th className="py-3.5 px-4 text-right">% do topo</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-graphite/10 text-sm">
                  {ageBreakdownData.rows.map((row, idx) => (
                    <tr key={idx} className="hover:bg-brand-graphite/[0.02] transition-colors">
                      <td className="py-3 px-4 font-bold text-brand-graphite">{row.age}</td>
                      <td className="py-3 px-4 text-right font-semibold text-brand-graphite">{row.orders}</td>
                      <td className={`py-3 px-4 text-right font-bold ${row.highlightBest ? 'text-emerald-700' : 'text-brand-graphite'}`}>
                        {row.costPerOrder}
                      </td>
                      <td className="py-3 px-4 text-right font-semibold text-brand-graphite">{row.roas}</td>
                      <td className="py-3 px-4 text-right text-brand-graphite/80 font-medium">{row.topSpend}</td>
                      <td className={`py-3 px-4 text-right font-bold ${row.highlightTop ? 'text-brand-accent' : 'text-brand-graphite/80'}`}>
                        {row.topShare}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </FadeIn>

        {/* O que ajustar para o resto de novembro */}
        <FadeIn delay={0.2} className="mb-24">
          <div className="flex items-center gap-3 mb-6">
            <SlidersHorizontal className="text-brand-coral w-7 h-7" />
            <h3 className="text-brand-graphite text-2xl md:text-4xl font-heading font-bold">
              {novemberAdjustments.title}
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {novemberAdjustments.items.map((item, idx) => (
              <div
                key={idx}
                className="bg-brand-white border-2 border-brand-graphite/10 hover:border-brand-coral rounded-[12px] p-6 transition-all duration-200"
              >
                <div className="text-xs font-mono font-bold uppercase tracking-widest text-brand-coral mb-2">
                  Ajuste 0{idx + 1}
                </div>
                <h4 className="text-xl font-heading font-bold text-brand-graphite mb-2">
                  {item.title}
                </h4>
                <p className="text-sm md:text-base text-brand-graphite/85 font-medium leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* Resultado Geral — Funil de Conversão (Page 6) */}
        <div id="funil-conversao">
          <FadeIn delay={0.2}>
            <div className="flex items-center gap-3 mb-4">
              <Filter className="text-brand-coral w-8 h-8" />
              <h3 className="text-brand-graphite text-3xl md:text-5xl font-heading font-bold">
                {conversionFunnelData.title}
              </h3>
            </div>
            <p className="text-base md:text-lg text-brand-graphite/80 font-medium mb-10 max-w-3xl">
              {conversionFunnelData.subtitle}
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Insights Column */}
            <FadeIn delay={0.25} className="lg:col-span-5 space-y-4">
              {conversionFunnelData.insights.map((ins, idx) => (
                <div
                  key={idx}
                  className="bg-brand-white border-2 border-brand-graphite/10 rounded-[12px] p-5"
                >
                  <p className="text-sm md:text-base text-brand-graphite/90 font-medium leading-relaxed">
                    <strong className="text-brand-coral font-bold">{ins.label}</strong> {ins.text}
                  </p>
                </div>
              ))}
            </FadeIn>

            {/* Funnel Comparison Chart */}
            <FadeIn delay={0.3} className="lg:col-span-7 bg-brand-white border-2 border-brand-graphite/10 rounded-[14px] p-6 md:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-brand-graphite/10">
                <div>
                  <h4 className="text-xl font-heading font-bold text-brand-graphite">Funil de conversão</h4>
                  <span className="text-xs text-brand-graphite/60 font-medium">
                    {conversionFunnelData.periodOct} vs {conversionFunnelData.periodNov}
                  </span>
                </div>
                <div className="flex items-center gap-4 text-xs font-bold">
                  <span className="flex items-center gap-1.5 text-brand-graphite">
                    <span className="w-3 h-3 rounded-xs bg-brand-dark inline-block"></span>
                    {conversionFunnelData.periodOct}
                  </span>
                  <span className="flex items-center gap-1.5 text-brand-coral">
                    <span className="w-3 h-3 rounded-xs bg-brand-coral inline-block"></span>
                    {conversionFunnelData.periodNov}
                  </span>
                </div>
              </div>

              <div className="space-y-6">
                {conversionFunnelData.stages.map((stage, idx) => (
                  <div key={idx}>
                    <div className="flex items-baseline justify-between mb-2">
                      <div>
                        <span className="font-heading font-bold text-base text-brand-graphite">{stage.name}</span>
                        <span className="text-xs text-brand-graphite/60 ml-2">{stage.description}</span>
                      </div>
                    </div>

                    {/* Outubro Bar */}
                    <div className="flex items-center gap-3 mb-1.5">
                      <div className="flex-1 bg-brand-graphite/5 rounded-[4px] h-5 overflow-hidden">
                        <div
                          style={{ width: `${stage.octPercent}%` }}
                          className="bg-brand-dark h-full flex items-center justify-end pr-2 text-[11px] font-bold text-brand-white"
                        >
                          {stage.octPercentLabel}
                        </div>
                      </div>
                      <div className="w-28 text-right text-xs font-bold text-brand-graphite/70 tabular-nums whitespace-nowrap">
                        {stage.octCount.toLocaleString('pt-BR')}
                      </div>
                    </div>

                    {/* Novembro Bar */}
                    <div className="flex items-center gap-3">
                      <div className="flex-1 bg-brand-graphite/5 rounded-[4px] h-5 overflow-hidden">
                        <div
                          style={{ width: `${stage.novPercent}%` }}
                          className="bg-brand-coral h-full flex items-center justify-end pr-2 text-[11px] font-bold text-brand-white"
                        >
                          {stage.novPercentLabel}
                        </div>
                      </div>
                      <div className="w-28 text-right text-xs font-bold text-brand-graphite tabular-nums whitespace-nowrap">
                        {stage.novCount.toLocaleString('pt-BR')} <span className="text-emerald-700 ml-1">{stage.growth}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>

      </div>
    </section>
  );
}
