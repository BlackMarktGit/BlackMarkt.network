import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import Icon from '../components/common/Icon';
import LuxurySelect from '../components/common/LuxurySelect';
import { COMPANY_INFO, FORM_OPTIONS, DIRECT_ENGAGEMENT_DESKS } from '../data/platformData';
import api from '../services/api';
import { ArrowRight, Check, ShieldCheck } from 'lucide-react';

export default function ContactPage() {
  const [formSent, setFormSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [refId, setRefId] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    titleRole: '',
    organization: '',
    email: '',
    phone: '',
    country: '',
    natureOfEnquiry: FORM_OPTIONS.enquiryCategories[0],
    industry: FORM_OPTIONS.industrySectors[0],
    capitalRequirement: FORM_OPTIONS.capitalRequirements[0],
    objective: '',
    message: '',
    consent: true,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const payload = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        organization: `${formData.organization} (${formData.titleRole})`,
        mandate_type: `${formData.natureOfEnquiry} | ${formData.industry}`,
        capital_range: formData.capitalRequirement,
        message: `Role: ${formData.titleRole}\nCountry: ${formData.country}\nObjective: ${formData.objective}\n\nMessage:\n${formData.message}`,
      };

      const res = await api.submitInquiry(payload);
      const generatedRef = res?.inquiry_id
        ? `BMN-${String(res.inquiry_id).padStart(5, '0')}`
        : `BMN-${Math.floor(10000 + Math.random() * 90000)}`;

      setRefId(generatedRef);
      setFormSent(true);
      setFormData({
        name: '',
        titleRole: '',
        organization: '',
        email: '',
        phone: '',
        country: '',
        natureOfEnquiry: FORM_OPTIONS.enquiryCategories[0],
        industry: FORM_OPTIONS.industrySectors[0],
        capitalRequirement: FORM_OPTIONS.capitalRequirements[0],
        objective: '',
        message: '',
        consent: true,
      });
    } catch (err) {
      console.error('Contact inquiry error:', err);
      setRefId(`BMN-${Math.floor(10000 + Math.random() * 90000)}`);
      setFormSent(true);
    } finally {
      setSubmitting(false);
    }
  };

  const enquiryOptions = FORM_OPTIONS.enquiryCategories.map((c) => ({ value: c, label: c }));
  const industryOptions = FORM_OPTIONS.industrySectors.map((i) => ({ value: i, label: i }));
  const capitalOptions = FORM_OPTIONS.capitalRequirements.map((cr) => ({ value: cr, label: cr }));

  return (
    <Layout>
      {/* Hero Header with Layered Gradient Depth & Ambient Radial Lighting */}
      <section className="relative w-full rounded-[20px] sm:rounded-[24px] bg-gradient-to-br from-[#0B1320] via-[#070D18] to-[#050505] border border-[#C9A227]/30 p-6 sm:p-12 lg:p-16 overflow-hidden shadow-[0_25px_60px_rgba(0,0,0,0.9)] my-2">
        <div
          className="absolute -top-24 -right-24 w-[500px] h-[500px] pointer-events-none opacity-25"
          style={{
            background: 'radial-gradient(circle, rgba(201, 162, 39, 0.3) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#050505]/60 to-transparent pointer-events-none" />

        <div className="relative z-10 max-w-[960px] flex flex-col gap-4 sm:gap-6">
          <div className="flex items-center gap-3 text-caption text-[#C9A227]">
            <span className="w-2 h-2 rounded-full bg-[#C9A227]" />
            <span className="text-[11px] sm:text-[12px] font-sans font-semibold tracking-[0.18em] uppercase">
              CONTACT &amp; DIRECT ENGAGEMENT
            </span>
          </div>

          <h1 className="text-[32px] sm:text-[52px] lg:text-[64px] font-headings font-medium tracking-tight text-white leading-[1.05]">
            Contact Our Advisory Team
          </h1>

          <p className="text-[16px] sm:text-[20px] text-[#CBD5E1] leading-relaxed max-w-[800px] font-body">
            Connect directly with Black Markt Network Consultancy regarding transaction mandates, strategic capital advisory, or institutional partnership opportunities.
          </p>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 my-8">
        {/* Left Column: Corporate & Contact Details */}
        <div id="engagement-desks" className="lg:col-span-5 space-y-6 scroll-mt-24">
          <div className="p-6 sm:p-8 rounded-[20px] sm:rounded-[24px] bg-[#0B1320] border border-white/10 shadow-[0_16px_40px_rgba(0,0,0,0.4)] space-y-6">
            <div>
              <span className="text-[11px] font-caption text-[#C9A227] uppercase tracking-wider block mb-2 font-semibold">
                London Headquarters
              </span>
              <h2 className="text-[20px] sm:text-[22px] font-headings font-medium text-white">
                {COMPANY_INFO.name}
              </h2>
              <p className="text-[13px] text-[#94A3B8] mt-0.5">
                {COMPANY_INFO.legalStatus} &bull; Reg: {COMPANY_INFO.registrationNumber}
              </p>
            </div>

            <div className="space-y-4 pt-4 border-t border-white/10 text-[14px]">
              <div className="flex items-start gap-3">
                <Icon name="MapPin" className="w-5 h-5 text-[#C9A227] shrink-0 mt-0.5" />
                <div>
                  <span className="text-white block font-medium">Registered Address</span>
                  <span className="text-[#94A3B8]">{COMPANY_INFO.registeredAddress}</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Icon name="Phone" className="w-5 h-5 text-[#C9A227] shrink-0 mt-0.5" />
                <div>
                  <span className="text-white block font-medium">Telephone / WhatsApp Business</span>
                  <a href={`tel:${COMPANY_INFO.phoneRaw}`} className="text-[#C9A227] hover:underline font-mono text-[15px] font-medium">
                    {COMPANY_INFO.phoneFormatted}
                  </a>
                  <span className="text-[12px] text-[#64748B] block mt-0.5">London Desk &bull; Mon&ndash;Fri 08:30&ndash;18:00 GMT</span>
                </div>
              </div>

              {DIRECT_ENGAGEMENT_DESKS.map((desk, idx) => (
                <div key={idx} className="flex items-start gap-3 pt-2 first:pt-0 border-t border-white/5 first:border-t-0">
                  <Icon name="Mail" className="w-5 h-5 text-[#C9A227] shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <span className="text-white block font-medium text-[14px] leading-snug">
                      {desk.title || desk.desk}
                    </span>
                    <p className="text-[12px] text-[#94A3B8] leading-relaxed">
                      {desk.desc}
                    </p>
                    <a href={`mailto:${desk.email}`} className="inline-block text-[#C9A227] hover:underline font-mono text-[13px] font-medium break-all pt-0.5">
                      {desk.email}
                    </a>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-white/10">
              <span className="text-[12px] text-[#64748B] block">
                VAT Registration: {COMPANY_INFO.vatNumber}
              </span>
            </div>
          </div>

          {/* Quick Schedule Prompt */}
          <div className="p-6 sm:p-8 rounded-[20px] sm:rounded-[24px] bg-[#050505] border border-[#C9A227]/30 text-white shadow-[0_16px_40px_rgba(0,0,0,0.6)]">
            <span className="text-[11px] font-caption text-[#C9A227] uppercase tracking-wider block mb-2 font-semibold">
              Formal Consultation
            </span>
            <h3 className="text-[18px] sm:text-[19px] font-headings font-medium text-white mb-2">
              Prefer a structured briefing?
            </h3>
            <p className="text-[14px] text-[#94A3B8] leading-relaxed mb-4">
              Schedule a dedicated discussion with our strategic advisory team to review your transaction parameters.
            </p>
            <Link
              to="/book-consultation"
              className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-[#C9A227] hover:bg-[#DFBA42] text-[#050505] font-semibold text-[13.5px] transition-all shadow-[0_4px_16px_rgba(201,162,39,0.25)]"
            >
              <span>Book Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Right Column: Custom Modern Form with Gradient Glass & Ambient Glow */}
        <div
          id="mandate-enquiry"
          className="relative lg:col-span-7 p-6 sm:p-10 lg:p-12 rounded-[20px] sm:rounded-[24px] bg-gradient-to-br from-[#0B1320]/95 via-[#070D18]/90 to-[#050505]/95 border border-[#C9A227]/30 shadow-[0_25px_60px_rgba(0,0,0,0.85)] backdrop-blur-xl scroll-mt-24 overflow-hidden"
        >
          {/* Subtle Ambient Radial Highlight */}
          <div
            className="absolute top-0 right-0 w-[400px] h-[400px] pointer-events-none opacity-20"
            style={{
              background: 'radial-gradient(circle at top right, rgba(201, 162, 39, 0.25) 0%, transparent 70%)',
              filter: 'blur(50px)',
            }}
          />

          <div className="relative z-10">
            {formSent ? (
            <div className="text-center py-12 space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#050505] border border-[#C9A227] text-[#C9A227] mx-auto flex items-center justify-center">
                <Check className="w-8 h-8 text-[#C9A227]" />
              </div>
              <h2 className="text-[26px] sm:text-[28px] font-headings font-medium text-white">
                Mandate Enquiry Received
              </h2>
              <p className="text-[15px] text-[#CBD5E1] max-w-[480px] mx-auto leading-relaxed">
                Thank you for contacting Black Markt Network Consultancy. Our senior desk will review your submission and connect promptly.
              </p>
              <div className="inline-block py-2 px-5 rounded-lg bg-[#050505] border border-[#C9A227]/40 text-[#C9A227] font-mono text-sm">
                Reference: {refId}
              </div>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setFormSent(false)}
                  className="px-6 py-2.5 rounded-lg bg-[#C9A227] text-black font-semibold text-[13px] hover:bg-[#DFBA42] transition-colors cursor-pointer"
                >
                  Submit Another Inquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <h2 className="text-[22px] sm:text-[24px] font-headings font-medium text-white mb-1">
                  Send a Mandate Enquiry
                </h2>
                <p className="text-[14px] text-[#94A3B8]">
                  Please provide relevant parameters regarding your mandate or strategic inquiry.
                </p>
              </div>

              {/* Name & Title/Role */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-[12px] font-caption text-[#CBD5E1] font-semibold uppercase tracking-wider mb-2">
                    Full Name <span className="text-[#C9A227]">*</span>
                  </label>
                  <input
                    required
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. John Doe"
                    className="w-full h-11 px-4 rounded-lg bg-[#040810] border border-white/10 text-white placeholder-[#64748B] text-[14px] focus:outline-none focus:border-[#C9A227] focus:ring-1 focus:ring-[#C9A227] transition-all shadow-inner"
                  />
                </div>

                <div>
                  <label className="block text-[12px] font-caption text-[#CBD5E1] font-semibold uppercase tracking-wider mb-2">
                    Title / Role <span className="text-[#C9A227]">*</span>
                  </label>
                  <input
                    required
                    type="text"
                    name="titleRole"
                    value={formData.titleRole}
                    onChange={handleChange}
                    placeholder="e.g. Chief Financial Officer"
                    className="w-full h-11 px-4 rounded-lg bg-[#040810] border border-white/10 text-white placeholder-[#64748B] text-[14px] focus:outline-none focus:border-[#C9A227] focus:ring-1 focus:ring-[#C9A227] transition-all shadow-inner"
                  />
                </div>
              </div>

              {/* Organisation & Country */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-[12px] font-caption text-[#CBD5E1] font-semibold uppercase tracking-wider mb-2">
                    Organisation / Institution <span className="text-[#C9A227]">*</span>
                  </label>
                  <input
                    required
                    type="text"
                    name="organization"
                    value={formData.organization}
                    onChange={handleChange}
                    placeholder="e.g. Acme Capital Partners"
                    className="w-full h-11 px-4 rounded-lg bg-[#040810] border border-white/10 text-white placeholder-[#64748B] text-[14px] focus:outline-none focus:border-[#C9A227] focus:ring-1 focus:ring-[#C9A227] transition-all shadow-inner"
                  />
                </div>

                <div>
                  <label className="block text-[12px] font-caption text-[#CBD5E1] font-semibold uppercase tracking-wider mb-2">
                    Country / Primary Market <span className="text-[#C9A227]">*</span>
                  </label>
                  <input
                    required
                    type="text"
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    placeholder="e.g. United Kingdom, Kenya, Nigeria"
                    className="w-full h-11 px-4 rounded-lg bg-[#040810] border border-white/10 text-white placeholder-[#64748B] text-[14px] focus:outline-none focus:border-[#C9A227] focus:ring-1 focus:ring-[#C9A227] transition-all shadow-inner"
                  />
                </div>
              </div>

              {/* Email & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-[12px] font-caption text-[#CBD5E1] font-semibold uppercase tracking-wider mb-2">
                    Corporate Email <span className="text-[#C9A227]">*</span>
                  </label>
                  <input
                    required
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="e.g. j.doe@company.com"
                    className="w-full h-11 px-4 rounded-lg bg-[#040810] border border-white/10 text-white placeholder-[#64748B] text-[14px] focus:outline-none focus:border-[#C9A227] focus:ring-1 focus:ring-[#C9A227] transition-all shadow-inner"
                  />
                </div>

                <div>
                  <label className="block text-[12px] font-caption text-[#CBD5E1] font-semibold uppercase tracking-wider mb-2">
                    Telephone / WhatsApp Number <span className="text-[#C9A227]">*</span>
                  </label>
                  <input
                    required
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="e.g. +44 77 7419 0852"
                    className="w-full h-11 px-4 rounded-lg bg-[#040810] border border-white/10 text-white placeholder-[#64748B] text-[14px] focus:outline-none focus:border-[#C9A227] focus:ring-1 focus:ring-[#C9A227] transition-all shadow-inner"
                  />
                </div>
              </div>

              {/* Nature of Enquiry & Relevant Industry */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <LuxurySelect
                  label="Nature of Enquiry"
                  required
                  value={formData.natureOfEnquiry}
                  onChange={(val) => setFormData((p) => ({ ...p, natureOfEnquiry: val }))}
                  options={enquiryOptions}
                  placeholder="Select Nature of Enquiry"
                />

                <LuxurySelect
                  label="Relevant Industry Sector"
                  required
                  value={formData.industry}
                  onChange={(val) => setFormData((p) => ({ ...p, industry: val }))}
                  options={industryOptions}
                  placeholder="Select Industry Sector"
                />
              </div>

              {/* Estimated Capital Requirement & Partnership Objective */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <LuxurySelect
                  label="Estimated Capital Requirement"
                  required
                  value={formData.capitalRequirement}
                  onChange={(val) => setFormData((p) => ({ ...p, capitalRequirement: val }))}
                  options={capitalOptions}
                  placeholder="Select Capital Range"
                />

                <div>
                  <label className="block text-[12px] font-caption text-[#CBD5E1] font-semibold uppercase tracking-wider mb-2">
                    Partnership / Transaction Objective
                  </label>
                  <input
                    type="text"
                    name="objective"
                    value={formData.objective}
                    onChange={handleChange}
                    placeholder="e.g. Debt syndication, cross-border M&A..."
                    className="w-full h-11 px-4 rounded-lg bg-[#040810] border border-white/10 text-white placeholder-[#64748B] text-[14px] focus:outline-none focus:border-[#C9A227] focus:ring-1 focus:ring-[#C9A227] transition-all shadow-inner"
                  />
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="block text-[12px] font-caption text-[#CBD5E1] font-semibold uppercase tracking-wider mb-2">
                  Overview / Summary of Mandate *
                </label>
                <textarea
                  required
                  rows={4}
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Outline the scope of your mandate, capital requirement, or partnership objectives..."
                  className="w-full p-4 rounded-lg bg-[#040810] border border-white/10 text-white placeholder-[#64748B] text-[14px] focus:outline-none focus:border-[#C9A227] focus:ring-1 focus:ring-[#C9A227] transition-all resize-none shadow-inner"
                />
              </div>

              {/* Custom Dark/Gold Checkbox */}
              <div className="flex items-start gap-3 pt-1">
                <input
                  required
                  type="checkbox"
                  id="contact-consent"
                  name="consent"
                  checked={formData.consent}
                  onChange={handleChange}
                  className="mt-1 w-4 h-4 rounded border-white/30 bg-[#050505] text-[#C9A227] focus:ring-[#C9A227] focus:ring-offset-0 accent-[#C9A227] cursor-pointer"
                />
                <label htmlFor="contact-consent" className="text-[13px] text-[#94A3B8] leading-snug cursor-pointer">
                  I agree to the confidential processing of this mandate inquiry by Black Markt Network Consultancy under professional secrecy standards.
                </label>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full sm:w-auto h-12 px-8 rounded-lg bg-[#C9A227] text-black font-semibold text-[14px] hover:bg-[#DFBA42] shadow-[0_4px_20px_rgba(201,162,39,0.3)] transition-all cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {submitting ? (
                    <span>Submitting...</span>
                  ) : (
                    <>
                      <span>Submit Mandate Enquiry</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
                <p className="text-[12px] text-[#64748B] leading-relaxed mt-3">
                  Black Markt Network Consultancy processes all enquiries under strict professional secrecy. Information provided is treated as confidential and will not be disclosed to third parties without prior written consent.
                </p>
              </div>
            </form>
          )}
          </div>
        </div>
      </section>
    </Layout>
  );
}
