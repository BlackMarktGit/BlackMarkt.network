import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import Icon from '../components/common/Icon';
import {
  INVESTOR_POOLS,
  MANDATE_ALIGNMENT_MATRIX,
  ORIGINATION_ADVANTAGES,
  INDUSTRIES_DATA,
} from '../data/platformData';
import { ArrowRight, CheckCircle2, ChevronRight, ChevronDown, Layers, Table } from 'lucide-react';

export default function InvestorsPage() {
  const [selectedPoolIdx, setSelectedPoolIdx] = useState(0);
  const [viewMode, setViewMode] = useState('cards'); // 'cards' | 'table'
  // Mobile accordion state for instant mobile navigation
  const [mobileExpandedIdx, setMobileExpandedIdx] = useState(0);

  const activePool = MANDATE_ALIGNMENT_MATRIX[selectedPoolIdx] || MANDATE_ALIGNMENT_MATRIX[0];

  const toggleMobileAccordion = (idx) => {
    setMobileExpandedIdx((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <Layout>
      {/* Header Banner with Layered Gradient Depth & Ambient Radial Lighting */}
      <section className="relative w-full rounded-[24px] bg-gradient-to-br from-[#0B1320] via-[#070D18] to-[#050505] border border-[#C9A227]/30 p-8 sm:p-14 lg:p-20 overflow-hidden shadow-[0_25px_60px_rgba(0,0,0,0.9)] my-2">
        {/* Subtle Ambient Radial Glow */}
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
              INSTITUTIONAL INVESTOR NETWORK
            </span>
          </div>

          <h1 className="text-[38px] sm:text-[56px] lg:text-[68px] font-headings font-medium tracking-tight text-white leading-[1.04]">
            Tailored Engagement for Global Capital Pools
          </h1>

          <p className="text-[18px] sm:text-[22px] text-[#CBD5E1] leading-relaxed max-w-[820px] font-body">
            We partner with international institutional investors, private credit funds, family offices, and DFIs seeking proprietary, derisked investment opportunities and strategic co-investments across high-growth African markets.
          </p>

          <div className="flex flex-wrap gap-4 pt-3">
            <Link
              to="/book-consultation"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#C9A227] hover:bg-[#DFBA42] text-[#050505] font-semibold text-[13.5px] transition-all shadow-[0_4px_16px_rgba(201,162,39,0.25)]"
            >
              <span>Register Capital Mandate</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/transactions"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 text-white border border-white/15 text-[13.5px] font-medium transition-all"
            >
              <span>Explore Active Transactions</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 5 Investor Categories Showcase */}
      <section id="capital-pools" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 my-4 scroll-mt-24">
        {INVESTOR_POOLS.map((pool, idx) => (
          <div
            key={idx}
            className="p-8 rounded-[20px] bg-[#0B1320] border border-white/10 shadow-[0_16px_40px_rgba(0,0,0,0.6)] flex flex-col justify-between hover:border-[#C9A227]/40 hover:-translate-y-1 transition-all duration-300 group"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#121E33] to-[#070D18] border border-[#C9A227]/40 shadow-[0_4px_20px_rgba(201,162,39,0.15)] flex items-center justify-center text-[#C9A227] mb-5 group-hover:border-[#C9A227] transition-all">
                <Icon name={pool.iconName} className="w-6 h-6 text-[#C9A227]" />
              </div>

              <h2 className="text-[20px] sm:text-[22px] font-headings font-medium text-white mb-3 group-hover:text-[#C9A227] transition-colors leading-snug">
                {pool.category || pool.title}
              </h2>

              <p className="text-[14px] text-[#94A3B8] leading-relaxed mb-6">
                {pool.desc || pool.description}
              </p>
            </div>

            <div className="pt-4 border-t border-white/10">
              <span className="text-[12px] font-sans text-[#C9A227] font-semibold tracking-wider uppercase block">
                Mandate-Aligned Origination
              </span>
            </div>
          </div>
        ))}
      </section>

      {/* Mandate Alignment Matrix Redesigned with Mobile-First UX */}
      <section id="mandate-matrix" className="p-6 sm:p-10 lg:p-16 rounded-[24px] bg-[#0B1320] border border-white/10 shadow-[0_16px_40px_rgba(0,0,0,0.7)] my-4 scroll-mt-24">
        <div className="max-w-[1408px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 pb-6 border-b border-white/10">
            <div className="max-w-[700px]">
              <span className="text-[#C9A227] text-[11px] font-sans font-semibold uppercase tracking-wider block mb-2">
                Strategic Fit &amp; Capital Architecture
              </span>
              <h2 className="text-[26px] sm:text-[34px] lg:text-[38px] font-headings font-medium text-white leading-tight">
                Mandate Alignment Matrix
              </h2>
              <p className="text-[#94A3B8] text-[14px] sm:text-[15px] leading-relaxed mt-2">
                How we map global liquidity pools with African growth assets according to ticket size, return horizons, and risk tolerance.
              </p>
            </div>

            {/* View Mode Toggle: Desktop / Tablet */}
            <div className="hidden sm:flex items-center gap-2 p-1.5 rounded-xl bg-[#050505] border border-white/10 self-start md:self-end">
              <button
                type="button"
                onClick={() => setViewMode('cards')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-[12.5px] font-medium transition-all ${
                  viewMode === 'cards'
                    ? 'bg-[#C9A227] text-[#050505] font-semibold shadow-sm'
                    : 'text-[#94A3B8] hover:text-white'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Executive View</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('table')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-[12.5px] font-medium transition-all ${
                  viewMode === 'table'
                    ? 'bg-[#C9A227] text-[#050505] font-semibold shadow-sm'
                    : 'text-[#94A3B8] hover:text-white'
                }`}
              >
                <Table className="w-3.5 h-3.5" />
                <span>Matrix View</span>
              </button>
            </div>
          </div>

          {/* ============================================================== */}
          {/* MOBILE VIEW (< md): Accordion Cards for Seamless Navigation */}
          {/* ============================================================== */}
          <div className="md:hidden space-y-3.5">
            {MANDATE_ALIGNMENT_MATRIX.map((row, idx) => {
              const isOpen = mobileExpandedIdx === idx;
              return (
                <div
                  key={idx}
                  className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                    isOpen
                      ? 'bg-[#050505] border-[#C9A227]/60 shadow-[0_4px_24px_rgba(201,162,39,0.15)] ring-1 ring-[#C9A227]/30'
                      : 'bg-[#050505]/60 border-white/5'
                  }`}
                >
                  {/* Accordion Header */}
                  <button
                    type="button"
                    onClick={() => toggleMobileAccordion(idx)}
                    className="w-full p-4.5 text-left flex items-center justify-between gap-3 cursor-pointer select-none"
                    aria-expanded={isOpen}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className={`w-2 h-2 rounded-full shrink-0 ${isOpen ? 'bg-[#C9A227]' : 'bg-white/40'}`} />
                      <span className={`font-headings text-[16px] font-medium ${isOpen ? 'text-[#C9A227]' : 'text-white'}`}>
                        {row.category}
                      </span>
                    </div>
                    <div
                      className={`w-7 h-7 rounded-full border flex items-center justify-center shrink-0 transition-transform duration-200 ${
                        isOpen
                          ? 'bg-[#C9A227] border-[#C9A227] text-[#050505] rotate-180'
                          : 'border-white/15 text-[#94A3B8]'
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  {/* Accordion Body */}
                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 border-t border-white/5 space-y-4 animate-fadeIn">
                      <div>
                        <span className="text-[#C9A227] text-[11px] font-sans font-semibold uppercase tracking-wider block mb-1.5">
                          Investment Focus &amp; Return Profiles:
                        </span>
                        <p className="text-[13.5px] text-[#CBD5E1] leading-relaxed bg-[#0B1320] p-3.5 rounded-xl border border-white/5">
                          {row.focus}
                        </p>
                      </div>

                      <div>
                        <span className="text-[#C9A227] text-[11px] font-sans font-semibold uppercase tracking-wider block mb-2">
                          Preferred Transaction Instruments:
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {(row.preferredInstruments || row.instruments || '')
                            .split(',')
                            .map((inst, i) => (
                              <span
                                key={i}
                                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#070D18] border border-[#C9A227]/30 text-[#DFBA42] text-[12px] font-medium"
                              >
                                <span className="w-1 h-1 rounded-full bg-[#C9A227]" />
                                <span>{inst.trim()}</span>
                              </span>
                            ))}
                        </div>
                      </div>

                      <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                        <Link
                          to="/book-consultation"
                          className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#C9A227] hover:bg-[#DFBA42] text-[#050505] font-semibold text-[13px] transition-all"
                        >
                          <span>Inquire on Mandate Alignment</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* ============================================================== */}
          {/* DESKTOP / TABLET VIEW (md and up) */}
          {/* ============================================================== */}
          <div className="hidden md:block">
            {viewMode === 'cards' ? (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Left Selector List */}
                <div className="lg:col-span-5 flex flex-col gap-2.5">
                  {MANDATE_ALIGNMENT_MATRIX.map((row, idx) => {
                    const isSelected = selectedPoolIdx === idx;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setSelectedPoolIdx(idx)}
                        className={`w-full p-4.5 sm:p-5 rounded-2xl text-left border transition-all duration-200 cursor-pointer ${
                          isSelected
                            ? 'bg-[#050505] border-[#C9A227] shadow-[0_4px_20px_rgba(201,162,39,0.15)] ring-1 ring-[#C9A227]/40'
                            : 'bg-[#050505]/60 border-white/5 hover:border-white/15 hover:bg-[#050505]'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className={`text-[15px] font-headings font-medium ${isSelected ? 'text-[#C9A227]' : 'text-white'}`}>
                            {row.category}
                          </span>
                          <ChevronRight className={`w-4 h-4 transition-transform ${isSelected ? 'text-[#C9A227] translate-x-1' : 'text-white/20'}`} />
                        </div>
                        <span className="text-[12.5px] text-[#94A3B8] block mt-1 line-clamp-1">
                          {row.focus}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Right Details Panel */}
                <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 rounded-2xl bg-[#050505] border border-[#C9A227]/30 shadow-2xl flex flex-col justify-between">
                  <div className="space-y-6">
                    <div className="flex items-center justify-between border-b border-white/10 pb-4">
                      <div>
                        <span className="text-[#C9A227] text-[11px] font-sans font-semibold uppercase tracking-wider block">
                          Capital Pool Profile
                        </span>
                        <h3 className="text-white font-headings text-[22px] sm:text-[26px] font-medium mt-1">
                          {activePool.category}
                        </h3>
                      </div>
                    </div>

                    <div>
                      <span className="text-[#CBD5E1] text-[12px] font-sans uppercase tracking-wider block font-semibold mb-2">
                        Investment Focus &amp; Return Profiles:
                      </span>
                      <p className="text-[14.5px] text-[#CBD5E1] leading-relaxed bg-[#0B1320] p-4 rounded-xl border border-white/5">
                        {activePool.focus}
                      </p>
                    </div>

                    <div>
                      <span className="text-[#CBD5E1] text-[12px] font-sans uppercase tracking-wider block font-semibold mb-3">
                        Preferred Transaction Instruments:
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {(activePool.preferredInstruments || activePool.instruments || '')
                          .split(',')
                          .map((inst, i) => (
                            <span
                              key={i}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#070D18] border border-[#C9A227]/30 text-[#DFBA42] text-[12.5px] font-medium"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-[#C9A227]" />
                              <span>{inst.trim()}</span>
                            </span>
                          ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-white/10 mt-6 flex items-center justify-between">
                    <span className="text-[12px] text-[#94A3B8]">
                      Confidential Mandate Origination
                    </span>
                    <Link
                      to="/book-consultation"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#C9A227] hover:bg-[#DFBA42] text-[#050505] font-semibold text-[13px] transition-all"
                    >
                      <span>Inquire on Mandate Fit</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            ) : (
              /* Table View */
              <div className="overflow-x-auto rounded-[16px] border border-white/10 bg-[#050505]">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-white/10 bg-[#070D18]">
                      <th className="py-4 px-6 text-[#C9A227] text-[12px] font-sans font-semibold uppercase tracking-wider w-[28%]">
                        Capital Pool
                      </th>
                      <th className="py-4 px-6 text-[#C9A227] text-[12px] font-sans font-semibold uppercase tracking-wider w-[40%]">
                        Investment Focus &amp; Return Profiles
                      </th>
                      <th className="py-4 px-6 text-[#C9A227] text-[12px] font-sans font-semibold uppercase tracking-wider w-[32%]">
                        Preferred Transaction Instruments
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 text-[13.5px]">
                    {MANDATE_ALIGNMENT_MATRIX.map((row, idx) => (
                      <tr key={idx} className="hover:bg-white/[0.02] transition-colors">
                        <td className="py-5 px-6 font-headings text-white font-medium align-top">
                          <div className="flex items-center gap-2.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#C9A227]" />
                            <span>{row.category}</span>
                          </div>
                        </td>
                        <td className="py-5 px-6 text-[#CBD5E1] leading-relaxed align-top">
                          {row.focus}
                        </td>
                        <td className="py-5 px-6 text-[#94A3B8] leading-relaxed align-top">
                          <div className="flex flex-wrap gap-1.5">
                            {(row.preferredInstruments || row.instruments || '')
                              .split(',')
                              .map((inst, i) => (
                                <span
                                  key={i}
                                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#070D18] border border-[#C9A227]/30 text-[#DFBA42] text-[12px] font-medium tracking-wide shadow-sm"
                                >
                                  <span className="w-1 h-1 rounded-full bg-[#C9A227]" />
                                  <span>{inst.trim()}</span>
                                </span>
                              ))}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Supported Sectors for Investors */}
      <section id="sectors-exposure" className="p-8 sm:p-12 lg:p-16 rounded-[24px] bg-[#050505] border border-white/10 shadow-[0_16px_40px_rgba(0,0,0,0.6)] my-4 scroll-mt-24">
        <div className="max-w-[1408px] mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="max-w-[700px]">
              <span className="text-[#C9A227] text-[11px] font-sans font-semibold uppercase tracking-wider block mb-2">
                Sectors of Exposure
              </span>
              <h2 className="text-[28px] sm:text-[38px] font-headings font-medium text-white leading-tight">
                High-Conviction Investment Themes
              </h2>
              <p className="text-[#94A3B8] text-[15px] leading-relaxed mt-2">
                We originate and diligence opportunities across foundational growth sectors aligned with AfCFTA integration and structural macro tailwinds.
              </p>
            </div>
            <Link
              to="/industries"
              className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#C9A227] hover:text-[#DFBA42] shrink-0"
            >
              <span>Explore All Sectors</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {INDUSTRIES_DATA.slice(0, 6).map((ind) => (
              <div
                key={ind.slug}
                className="p-6 rounded-[20px] bg-[#0B1320] border border-white/10 hover:border-[#C9A227]/40 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#121E33] to-[#070D18] border border-[#C9A227]/40 flex items-center justify-center text-[#C9A227] mb-4">
                    <Icon name={ind.iconName} className="w-5 h-5 text-[#C9A227]" />
                  </div>
                  <h3 className="text-white font-headings text-[18px] font-medium mb-2 group-hover:text-[#C9A227] transition-colors">
                    <Link to={`/industries/${ind.slug}`}>{ind.name}</Link>
                  </h3>
                  <p className="text-[#94A3B8] text-[13px] leading-relaxed">
                    {ind.desc}
                  </p>
                </div>
                <div className="pt-4 border-t border-white/10 mt-4 flex items-center justify-between">
                  <Link
                    to={`/industries/${ind.slug}`}
                    className="text-[12px] font-semibold text-[#CBD5E1] group-hover:text-[#C9A227] transition-colors flex items-center gap-1"
                  >
                    <span>View Opportunities</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Origination Advantages */}
      <section id="advantages" className="p-8 sm:p-12 lg:p-16 rounded-[24px] bg-[#0B1320] border border-white/10 shadow-[0_16px_40px_rgba(0,0,0,0.6)] my-4 scroll-mt-24">
        <div className="max-w-[1408px] mx-auto">
          <div className="max-w-[700px] mb-10">
            <span className="text-[#C9A227] text-[11px] font-sans font-semibold uppercase tracking-wider block mb-2">
              Why Allocate Through Black Markt Network
            </span>
            <h2 className="text-[28px] sm:text-[38px] font-headings font-medium text-white leading-tight">
              Origination &amp; Underwriting Advantages
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {ORIGINATION_ADVANTAGES.map((adv, i) => (
              <div
                key={i}
                className="p-6 rounded-[20px] bg-[#050505] border border-white/10 hover:border-[#C9A227]/40 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-lg bg-[#0B1320] border border-[#C9A227]/40 flex items-center justify-center text-[#C9A227] mb-4">
                    <Icon name={adv.iconName} className="w-5 h-5 text-[#C9A227]" />
                  </div>
                  <h3 className="text-white font-headings text-[17px] font-medium mb-2 leading-snug">
                    {adv.title}
                  </h3>
                  <p className="text-[#94A3B8] text-[13px] leading-relaxed">
                    {adv.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Card */}
      <section className="p-8 sm:p-12 rounded-[24px] bg-[#050505] border border-[#C9A227]/30 text-white shadow-xl my-4 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="max-w-[700px]">
          <span className="text-[#C9A227] text-[11px] font-sans font-semibold tracking-wider uppercase block mb-1">
            Institutional Mandate Onboarding
          </span>
          <h3 className="text-[24px] sm:text-[28px] font-headings font-medium text-white">
            Discuss your firm’s African capital allocation strategy
          </h3>
          <p className="text-[#94A3B8] text-[14px] mt-2">
            Schedule a confidential discussion with our London partners to review our pipeline and co-investment structures.
          </p>
        </div>

        <Link
          to="/book-consultation"
          className="inline-flex items-center gap-2 whitespace-nowrap bg-[#C9A227] hover:bg-[#DFBA42] text-[#050505] font-semibold px-7 py-4 rounded-xl text-[14px] transition-all shadow-[0_4px_16px_rgba(201,162,39,0.3)] shrink-0"
        >
          <span>Schedule an Introductory Discussion</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </section>
    </Layout>
  );
}
