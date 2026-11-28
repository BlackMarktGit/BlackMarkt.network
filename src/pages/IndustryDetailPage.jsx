import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import Icon from '../components/common/Icon';
import { INDUSTRIES_DATA } from '../data/platformData';
import { ITEM_DESCRIPTIONS } from '../data/itemDescriptions';
import { ArrowRight, CheckCircle2, ChevronRight, ChevronDown } from 'lucide-react';

export default function IndustryDetailPage() {
  const { slug } = useParams();
  const industry = INDUSTRIES_DATA.find((i) => i.slug === slug) || INDUSTRIES_DATA[0];

  // State to track expanded focus items; first item expanded by default
  const [expandedItems, setExpandedItems] = useState({ 0: true });

  const toggleItem = (index) => {
    setExpandedItems((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  return (
    <Layout>
      {/* Breadcrumb Header Card with Layered Gradient Depth & Ambient Radial Lighting */}
      <section className="relative w-full rounded-[24px] bg-gradient-to-br from-[#0B1320] via-[#070D18] to-[#050505] border border-[#C9A227]/30 p-8 sm:p-14 lg:p-16 overflow-hidden shadow-[0_25px_60px_rgba(0,0,0,0.9)] my-2">
        <div
          className="absolute -top-24 -right-24 w-[500px] h-[500px] pointer-events-none opacity-25"
          style={{
            background: 'radial-gradient(circle, rgba(201, 162, 39, 0.3) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#050505]/60 to-transparent pointer-events-none" />

        <div className="relative z-10 flex items-center gap-2 text-[12px] text-[#94A3B8] mb-5 overflow-hidden">
          <Link to="/" className="hover:text-white transition-colors shrink-0">Home</Link>
          <ChevronRight className="w-3.5 h-3.5 text-white/30 shrink-0" />
          <Link to="/industries" className="hover:text-white transition-colors shrink-0">Industries</Link>
          <ChevronRight className="w-3.5 h-3.5 text-white/30 shrink-0" />
          <span className="text-[#C9A227] font-semibold truncate">{industry.name}</span>
        </div>

        <div className="max-w-[960px] flex flex-col gap-5">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#121E33] to-[#070D18] border border-[#C9A227]/40 shadow-[0_4px_20px_rgba(201,162,39,0.15)] flex items-center justify-center text-[#C9A227]">
            <Icon name={industry.iconName} className="w-6 h-6 text-[#C9A227]" />
          </div>

          <h1 className="text-[36px] sm:text-[52px] lg:text-[62px] font-headings font-medium tracking-tight text-white leading-[1.04]">
            {industry.name}
          </h1>

          <p className="text-[18px] sm:text-[21px] text-[#CBD5E1] leading-relaxed max-w-[820px]">
            {industry.desc}
          </p>

          <div className="flex flex-wrap gap-4 pt-3">
            <Link
              to="/book-consultation"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#C9A227] hover:bg-[#DFBA42] text-[#050505] font-semibold text-[13.5px] transition-all shadow-[0_4px_16px_rgba(201,162,39,0.25)]"
            >
              <span>Book a Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/industries"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 text-white border border-white/15 text-[13.5px] font-medium transition-all"
            >
              <span>All Growth Sectors</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 my-4">
        {/* Left Column: Sector Overview & Expandable Focus Areas */}
        <div className="lg:col-span-8 p-8 sm:p-12 rounded-[24px] bg-[#0B1320] border border-white/10 shadow-[0_16px_40px_rgba(0,0,0,0.6)] space-y-6">
          <span className="text-[#C9A227] text-[11px] font-sans font-semibold uppercase tracking-wider block">
            Sector Involvement &amp; Advisory Scope
          </span>

          <h2 className="text-[26px] sm:text-[32px] font-headings font-medium text-white leading-snug">
            Supporting capital allocation and sustainable project delivery in {industry.name}
          </h2>

          <div className="text-[16px] text-[#CBD5E1] leading-[1.7] space-y-4">
            <p>{industry.overview}</p>
            <p>
              We work closely with project developers, corporate operators, and international investors to ensure projects in this sector meet bankability criteria, commercial viability hurdles, and environmental and governance standards.
            </p>
          </div>

          <div className="pt-6 border-t border-white/10">
            <h3 className="text-white font-headings text-[20px] font-medium mb-4">
              Key Transaction &amp; Advisory Focus Areas
            </h3>

            {/* Expandable Listings with Developed Empirical Content */}
            <div className="space-y-3">
              {industry.focusAreas.map((item, idx) => {
                const isExpanded = !!expandedItems[idx];
                const detailText = ITEM_DESCRIPTIONS[item] ||
                  `We provide strategic structuring, financial modelling, and capital deployment advisory across this focus area.`;

                return (
                  <div
                    key={idx}
                    className={`rounded-xl border transition-all duration-200 overflow-hidden ${
                      isExpanded
                        ? 'bg-[#050505] border-[#C9A227]/40 shadow-md'
                        : 'bg-[#050505]/60 border-white/5 hover:border-white/15'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleItem(idx)}
                      className="w-full p-4 text-left flex items-center justify-between gap-3 cursor-pointer select-none"
                      aria-expanded={isExpanded}
                    >
                      <div className="flex items-start gap-3">
                        <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${isExpanded ? 'text-[#C9A227]' : 'text-[#94A3B8]'}`} />
                        <span className={`text-[14px] font-medium transition-colors ${isExpanded ? 'text-white' : 'text-[#CBD5E1]'}`}>
                          {item}
                        </span>
                      </div>
                      <div
                        className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 ${
                          isExpanded ? 'rotate-180 text-[#C9A227]' : 'text-[#94A3B8]'
                        }`}
                      >
                        <ChevronDown className="w-4 h-4" />
                      </div>
                    </button>

                    {isExpanded && (
                      <div className="px-5 pb-4 pt-1 border-t border-white/5 text-[13.5px] text-[#94A3B8] leading-relaxed animate-fadeIn">
                        <p>{detailText}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Next Steps & Navigation */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <div className="p-8 rounded-[24px] bg-[#050505] border border-[#C9A227]/30 shadow-xl space-y-5">
            <span className="text-[#C9A227] text-[11px] font-sans font-semibold uppercase tracking-wider block">
              Consultation
            </span>
            <h3 className="text-white font-headings text-[22px] font-medium leading-snug">
              Discuss a project in {industry.name}
            </h3>
            <p className="text-[#94A3B8] text-[13.5px] leading-relaxed">
              We welcome confidential inquiries from project sponsors, businesses, and institutional capital providers.
            </p>
            <Link
              to="/book-consultation"
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-[#C9A227] hover:bg-[#DFBA42] text-[#050505] font-semibold text-[13.5px] transition-all"
            >
              <span>Schedule a Discussion</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Other Industries Navigation */}
          <div className="p-8 rounded-[24px] bg-[#0B1320] border border-white/10 space-y-4">
            <h4 className="text-white font-headings text-[18px] font-medium border-b border-white/10 pb-3">
              Other Growth Sectors
            </h4>
            <div className="flex flex-col gap-2">
              {INDUSTRIES_DATA.filter((i) => i.slug !== industry.slug).map((other) => (
                <Link
                  key={other.slug}
                  to={`/industries/${other.slug}`}
                  className="text-[13.5px] text-[#CBD5E1] hover:text-[#C9A227] transition-colors py-1.5 flex items-center justify-between group"
                >
                  <span className="truncate">{other.name}</span>
                  <span className="text-white/20 group-hover:text-[#C9A227] text-sm">&rarr;</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
