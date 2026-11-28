import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, CheckCircle2, ChevronRight } from 'lucide-react';
import { TRANSACTIONS_DATA, LIFECYCLE_STEPS } from '../../data/platformData';

const MANDATE_CAPABILITIES = [
  {
    num: '01',
    title: 'Growth Capital & Institutional Equity',
    desc: 'Structuring and placing Series B, expansion-stage, and late-stage minority or control equity investments for scalable African market leaders seeking institutional shareholders.',
  },
  {
    num: '02',
    title: 'Project Finance & Blended Capital',
    desc: 'Arranging limited-recourse and non-recourse financing packages combining DFI facilities, export credit agency (ECA) backing, commercial debt, and infrastructure equity.',
  },
  {
    num: '03',
    title: 'Strategic Investments & Co-Investments',
    desc: 'Originating and structuring direct co-investment opportunities for family offices, sovereign wealth funds, and corporate strategics alongside proven regional sponsors.',
  },
  {
    num: '04',
    title: 'Joint Ventures & Operational Alliances',
    desc: 'Designing equity joint ventures, off-take-backed consortia, and technical licensing partnerships that pair local market leadership with global operational capability.',
  },
  {
    num: '05',
    title: 'Mergers, Acquisitions & Divestitures',
    desc: 'Executing buy-side regional roll-ups, sell-side competitive processes, corporate carve-outs, and founder succession exits across African and international jurisdictions.',
  },
  {
    num: '06',
    title: 'Public-Private Partnerships (PPPs)',
    desc: 'Advising ministries, state-owned enterprises, and private consortia on bankable concession structures, risk allocation, and private capital mobilisation for public assets.',
  },
  {
    num: '07',
    title: 'Cross-Border Expansion & Market Entry',
    desc: 'Structuring dual-corridor transactions supporting international corporates entering African jurisdictions and enabling African champions to scale regionally.',
  },
];

export default function TransactionsSection() {
  return (
    <section
      id="transactions"
      className="relative w-full py-16 sm:py-24 bg-[#0B1320] border-t border-b border-white/10"
      aria-labelledby="transactions-heading"
    >
      <div className="max-w-[1408px] mx-auto px-4 sm:px-6 md:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-white/10">
          <div className="max-w-[720px]">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-full bg-[#C9A227]" />
              <span className="text-[#C9A227] text-[11px] sm:text-[12px] font-sans font-semibold tracking-[0.18em] uppercase">
                Transaction Advisory &amp; Execution
              </span>
            </div>
            <h2
              id="transactions-heading"
              className="font-headings text-[clamp(28px,3.8vw,50px)] font-medium leading-[1.12] text-white tracking-[-0.02em]"
            >
              Strategic Transactions. Sustainable Outcomes.
            </h2>
          </div>
          <p className="text-[#94A3B8] max-w-[460px] text-[14.5px] leading-relaxed">
            We advise clients across the full arc of complex transactions — combining rigorous quantitative analysis with on-the-ground execution capabilities across London and key African markets.
          </p>
        </div>

        {/* Transaction Capabilities Architectural Grid (Replacing Tacky Capsules) */}
        <div className="pt-10 pb-12">
          <div className="flex items-center justify-between mb-6">
            <span className="text-[#C9A227] text-[11.5px] font-sans uppercase tracking-widest block font-semibold">
              Transaction Mandate Scope &amp; Capabilities
            </span>
            <span className="text-[12px] text-[#94A3B8] hidden sm:block">
              Core Execution Capabilities
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {MANDATE_CAPABILITIES.map((mandate, index) => (
              <div
                key={index}
                className="p-5 rounded-2xl bg-[#050505] border border-white/10 hover:border-[#C9A227]/40 transition-all flex flex-col justify-between group"
              >
                <div>
                  <span className="font-mono text-[#C9A227] text-[12px] font-semibold block mb-2">
                    {mandate.num}
                  </span>
                  <h3 className="text-white font-headings text-[16px] font-medium leading-snug group-hover:text-[#C9A227] transition-colors mb-2">
                    {mandate.title}
                  </h3>
                  <p className="text-[#94A3B8] text-[12.5px] leading-relaxed">
                    {mandate.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* The Four-Stage Execution Lifecycle with Connecting Rail */}
        <div className="pt-4 pb-12">
          <div className="max-w-[700px] mb-8">
            <span className="text-[#C9A227] text-[11.5px] font-sans uppercase tracking-widest block mb-2 font-semibold">
              Execution Rigor
            </span>
            <h3 className="text-white font-headings text-[24px] sm:text-[30px] font-medium leading-tight">
              The Four-Stage Execution Lifecycle
            </h3>
          </div>

          <div className="relative">
            {/* Desktop Horizontal Connecting Rail */}
            <div className="hidden lg:block absolute top-[36px] left-[6%] right-[6%] h-[2px] bg-gradient-to-r from-[#C9A227]/20 via-[#C9A227]/60 to-[#C9A227]/20 z-0 pointer-events-none" />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
              {LIFECYCLE_STEPS.map((item, idx) => (
                <div
                  key={item.step}
                  className="p-6 rounded-2xl bg-[#050505] border border-white/10 flex flex-col justify-between hover:border-[#C9A227]/40 transition-all duration-300 group shadow-lg"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 rounded-xl bg-[#0B1320] border border-[#C9A227]/40 text-[#C9A227] flex items-center justify-center font-mono font-semibold text-[14px]">
                        {item.step}
                      </div>
                      {idx < LIFECYCLE_STEPS.length - 1 && (
                        <div className="hidden lg:flex items-center text-[#C9A227]/60">
                          <ChevronRight className="w-4 h-4 group-hover:translate-x-1 group-hover:text-[#C9A227] transition-all" />
                        </div>
                      )}
                    </div>
                    <h4 className="text-white font-headings text-[16px] font-medium mb-2 leading-snug group-hover:text-[#C9A227] transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-[#94A3B8] text-[12.5px] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                  <div className="w-full h-[2px] bg-white/10 group-hover:bg-[#C9A227] transition-colors mt-5" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Selected Mandates Overview */}
        <div className="pt-6 border-t border-white/10">
          <div className="flex items-center justify-between mb-8">
            <div>
              <span className="text-[#C9A227] text-[11px] font-sans font-semibold uppercase tracking-wider block">
                Representative Mandates
              </span>
              <h3 className="font-headings text-[24px] sm:text-[28px] font-medium text-white mt-1">
                Selected Transaction Profiles
              </h3>
            </div>
            <Link
              to="/transactions"
              className="text-[#C9A227] hover:text-[#DFBA42] font-semibold text-[13px] inline-flex items-center gap-1.5 transition-colors"
            >
              <span>View All Transactions</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TRANSACTIONS_DATA.slice(0, 2).map((tx) => (
              <div
                key={tx.slug}
                className="p-8 rounded-[20px] bg-[#050505] border border-white/10 flex flex-col justify-between hover:border-[#C9A227]/40 transition-all duration-300 group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[11.5px] font-sans text-[#C9A227] font-semibold tracking-wider uppercase">
                      {tx.sector}
                    </span>
                    <span className="flex items-center gap-1 text-[11.5px] text-[#94A3B8]">
                      <MapPin className="w-3 h-3 text-[#C9A227]" />
                      <span>{tx.location}</span>
                    </span>
                  </div>

                  <h4 className="text-[20px] font-headings font-medium text-white mb-2 group-hover:text-[#C9A227] transition-colors">
                    <Link to={`/transactions/${tx.slug}`}>{tx.title}</Link>
                  </h4>

                  <span className="inline-block text-[12px] font-sans font-medium text-[#DFBA42] bg-[#0B1320] border border-[#C9A227]/20 px-3 py-1 rounded-md mb-4">
                    {tx.scope}
                  </span>

                  <p className="text-[13.5px] text-[#94A3B8] leading-relaxed mb-6">
                    {tx.overview}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <Link
                    to={`/transactions/${tx.slug}`}
                    className="text-[13px] font-semibold text-[#CBD5E1] group-hover:text-[#C9A227] transition-colors flex items-center gap-1.5"
                  >
                    <span>Explore Transaction Scope</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
