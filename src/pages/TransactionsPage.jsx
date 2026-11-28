import React from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import { TRANSACTIONS_DATA, LIFECYCLE_STEPS } from '../data/platformData';
import { ArrowRight, MapPin, CheckCircle2, ChevronRight } from 'lucide-react';

export default function TransactionsPage() {
  return (
    <Layout>
      {/* Header Banner with Layered Gradient Depth & Ambient Radial Lighting */}
      <section className="relative w-full rounded-[24px] bg-gradient-to-br from-[#0B1320] via-[#070D18] to-[#050505] border border-[#C9A227]/30 p-8 sm:p-14 lg:p-20 overflow-hidden shadow-[0_25px_60px_rgba(0,0,0,0.9)] my-2">
        <div
          className="absolute -top-24 -right-24 w-[500px] h-[500px] pointer-events-none opacity-25"
          style={{
            background: 'radial-gradient(circle, rgba(201, 162, 39, 0.3) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#050505]/60 to-transparent pointer-events-none" />

        <div className="relative z-10 max-w-[960px] flex flex-col gap-5">
          <div className="flex items-center gap-2 text-[#C9A227]">
            <span className="w-2 h-2 rounded-full bg-[#C9A227]" />
            <span className="text-[11px] sm:text-[12px] font-sans font-semibold tracking-[0.18em] uppercase">
              TRANSACTION ADVISORY &amp; EXECUTION
            </span>
          </div>

          <h1 className="text-[38px] sm:text-[56px] lg:text-[68px] font-headings font-medium tracking-tight text-white leading-[1.04]">
            Strategic Transactions. Sustainable Outcomes.
          </h1>

          <p className="text-[18px] sm:text-[22px] text-[#CBD5E1] leading-relaxed max-w-[820px] font-body">
            Black Markt Network Consultancy advises clients across the full arc of complex transactions — from initial feasibility and financial structuring to capital syndication, negotiation, and closing. Our practice combines rigorous quantitative analysis with on-the-ground execution capabilities across London and key African markets.
          </p>

          <div className="flex flex-wrap gap-4 pt-3">
            <Link
              to="/book-consultation"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#C9A227] hover:bg-[#DFBA42] text-[#050505] font-semibold text-[13.5px] transition-all shadow-[0_4px_16px_rgba(201,162,39,0.25)]"
            >
              <span>Discuss a Mandate</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/investors"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 text-white border border-white/15 text-[13.5px] font-medium transition-all"
            >
              <span>Explore Investor Network</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Selected Mandate Profiles Grid (Direct Ingestion without Filters or Capsules) */}
      <section id="mandate-profiles" className="grid grid-cols-1 md:grid-cols-2 gap-6 my-6 scroll-mt-24">
        {TRANSACTIONS_DATA.map((tx) => (
          <div
            key={tx.slug}
            className="p-8 rounded-[20px] bg-[#0B1320] border border-white/10 shadow-[0_16px_40px_rgba(0,0,0,0.6)] flex flex-col justify-between hover:border-[#C9A227]/40 hover:-translate-y-1 transition-all duration-300 group"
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

              <h2 className="text-[20px] sm:text-[23px] font-headings font-medium text-white mb-2.5 group-hover:text-[#C9A227] transition-colors leading-snug">
                <Link to={`/transactions/${tx.slug}`}>{tx.title}</Link>
              </h2>

              <span className="inline-block text-[12px] font-sans font-semibold text-[#DFBA42] bg-[#050505] border border-[#C9A227]/20 px-3 py-1 rounded-md mb-4">
                {tx.scope}
              </span>

              <p className="text-[14px] text-[#94A3B8] leading-relaxed mb-6">
                {tx.overview}
              </p>

              <div className="pt-4 border-t border-white/5 space-y-2 mb-6">
                <span className="text-[11px] font-sans uppercase tracking-wider text-[#CBD5E1] block font-semibold">
                  Key Deliverables:
                </span>
                {tx.servicesDelivered.slice(0, 3).map((s, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-[12.5px] text-[#94A3B8]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#C9A227] shrink-0 mt-0.5" />
                    <span>{s}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 flex items-center justify-between">
              <Link
                to={`/transactions/${tx.slug}`}
                className="text-[13px] font-semibold text-[#CBD5E1] group-hover:text-[#C9A227] transition-colors flex items-center gap-1.5"
              >
                <span>Explore Transaction Scope</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        ))}
      </section>

      {/* The Four-Stage Execution Lifecycle with Lifecycle Connection */}
      <section id="lifecycle" className="p-8 sm:p-12 lg:p-16 rounded-[24px] bg-[#050505] border border-white/10 shadow-[0_16px_40px_rgba(0,0,0,0.7)] my-4 scroll-mt-24">
        <div className="max-w-[1408px] mx-auto">
          <div className="max-w-[700px] mb-10">
            <span className="text-[#C9A227] text-[11px] font-sans font-semibold uppercase tracking-wider block mb-2">
              Execution Rigor
            </span>
            <h2 className="text-[28px] sm:text-[38px] font-headings font-medium text-white leading-tight">
              The Four-Stage Execution Lifecycle
            </h2>
            <p className="text-[#94A3B8] text-[15px] leading-relaxed mt-2">
              Structured methodology designed to ensure commercial clarity, institutional diligence, and financial closing.
            </p>
          </div>

          <div className="relative">
            {/* Desktop Horizontal Connecting Rail */}
            <div className="hidden lg:block absolute top-[44px] left-[6%] right-[6%] h-[2px] bg-gradient-to-r from-[#C9A227]/20 via-[#C9A227]/60 to-[#C9A227]/20 z-0 pointer-events-none" />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
              {LIFECYCLE_STEPS.map((step, idx) => (
                <div
                  key={step.step}
                  className="p-7 sm:p-8 rounded-[20px] bg-[#0B1320] border border-white/10 flex flex-col justify-between hover:border-[#C9A227]/40 transition-all duration-300 group shadow-lg"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-11 h-11 rounded-xl bg-[#050505] border border-[#C9A227]/40 text-[#C9A227] flex items-center justify-center font-mono font-semibold text-[15px] shadow-[0_0_15px_rgba(201,162,39,0.15)] group-hover:scale-105 group-hover:border-[#C9A227] transition-all">
                        {step.step}
                      </div>

                      {idx < LIFECYCLE_STEPS.length - 1 && (
                        <div className="hidden lg:flex items-center text-[#C9A227]/60">
                          <ChevronRight className="w-5 h-5 group-hover:translate-x-1 group-hover:text-[#C9A227] transition-all" />
                        </div>
                      )}
                    </div>

                    <h3 className="text-white font-headings text-[17px] font-medium mb-2.5 leading-snug group-hover:text-[#C9A227] transition-colors">
                      {step.title}
                    </h3>
                    <p className="text-[#94A3B8] text-[13px] leading-relaxed">
                      {step.desc}
                    </p>
                  </div>

                  <div className="w-full h-[2px] bg-white/10 group-hover:bg-[#C9A227] transition-colors mt-6" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
