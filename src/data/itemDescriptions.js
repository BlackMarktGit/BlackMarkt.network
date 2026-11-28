// Map of deliverable/focus item name -> empirical description (concise, natural, empirical)
export const ITEM_DESCRIPTIONS = {
  // 4.1 Strategic Capital Advisory
  'Capital structure optimisation': 'Evaluating debt capacity, leverage ratios, and optimal blend of equity versus non-dilutive capital to lower overall weighted average cost of capital (WACC).',
  'Valuation and dilution modelling': 'Conducting multi-scenario discounted cash flow (DCF), trading multiples, and precedent transaction analyses to safeguard founder equity and establish defensible pricing.',
  'Funding roadmap design': 'Sequencing multi-round capital requirements against operational milestones to minimize capital overhang and timing mismatches.',
  'Capital partner mapping': 'Screening institutional investors based on mandate fit, ticket thresholds, regional risk appetites, and co-investment criteria.',
  'Term-sheet advisory': 'Negotiating commercial governance terms, liquidation preferences, tag-along/drag-along rights, and protective provisions.',

  // 4.2 Equity & Debt Capital Raising
  'Growth equity and buyout private equity': 'Securing minority expansion capital or control buyout liquidity from established regional and global private equity funds.',
  'Institutional venture capital (Series A and growth stages)': 'Positioning tech-enabled and scalable enterprises for institutional venture rounds with top-tier international VC syndicates.',
  'Sovereign wealth funds and institutional asset managers': 'Connecting large-scale national platforms with long-horizon patient capital seeking direct African exposure.',
  'Single- and multi-family office direct & co-investment capital': 'Accessing flexible, private family capital pools seeking direct operating equity and commercial real-asset backing.',
  'Commercial, syndicated, and trade finance facilities': 'Structuring multi-lender commercial credit, letters of credit, and revolving working capital lines for import-export flows.',
  'Structured credit, mezzanine, and hybrid instruments': 'Designing subordinated debt, convertibles, and revenue-share notes to bridge valuation gaps without excessive dilution.',
  'Development Finance Institutions (DFIs) & blended impact capital': 'Mobilising concessional finance, first-loss guarantees, and technical grants aligned with developmental and ESG benchmarks.',

  // 4.3 Project Finance & Infrastructure Advisory
  'Utility-scale energy and renewable power projects': 'Structuring non-recourse project finance for solar, hydro, wind, and geothermal assets backed by bankable power purchase agreements (PPAs).',
  'Transport corridors, ports, aviation, and logistics hubs': 'Arranging cross-border infrastructure finance for maritime berths, railway corridors, toll roads, and intermodal logistics platforms.',
  'Commercial, industrial, and mixed-use real estate developments': 'Securing construction loans and takeout financing for modern industrial warehousing, trade parks, and sustainable office developments.',
  'Special Economic Zones (SEZs) and industrial manufacturing parks': 'Designing fiscal and commercial incentive frameworks to attract anchor tenant developers and multinational operators.',
  'Water, telecommunications, and municipal utility infrastructure': 'Structuring long-term concessions and municipal revenue bonds for bulk water treatment, wastewater, and fibre trunk networks.',
  'Blended finance structuring, off-take alignment, and EPC/O&M partner selection': 'Vetting international engineering procurement construction contractors and aligning multi-currency off-take contracts.',

  // 4.4 Strategic Partnerships & Joint Ventures
  'Equity joint ventures and co-development consortia': 'Structuring shareholder agreements, deadlock resolution protocols, and profit-sharing waterfalls between regional and international partners.',
  'Regional distribution, off-take, and supply-chain alliances': 'Formulating bilateral distribution agreements and take-or-pay supply contracts to accelerate multi-country African market penetration.',
  'Technology transfer, IP licensing, and technical service agreements': 'Structuring licensing terms, royalty schedules, and technical training covenants to localize advanced manufacturing and software capabilities.',
  'Local-content and regulatory compliance partnerships for multinational entrants': 'Advising foreign multinationals on indigenous ownership thresholds, regulatory permitting, and reputable local operational co-sponsors.',

  // 4.5 Investment Readiness & Due Diligence
  'Commercial strategy refinement and unit-economics validation': 'Auditing customer acquisition costs (CAC), lifetime value (LTV), margin progression, and revenue defensibility prior to market launch.',
  'Institutional-grade financial modelling and sensitivity analysis': 'Building dynamic three-statement models, foreign-exchange stress tests, and working capital sensitivity matrices.',
  'Drafting of Teasers, Pitch Decks, and comprehensive Information Memorandums (IMs)': 'Authoring clear, compelling investment documentation adhering to London and global institutional private equity standards.',
  'Virtual Data Room (VDR) architecture and due diligence management': 'Structuring index hierarchies, coordinating commercial, legal, and tax inquiries, and managing vendor Q&A cycles.',
  'Corporate governance, board structuring, and ESG framework alignment': 'Instituting independent board oversight, audit committee charters, and environmental & social management systems (ESMS).',

  // 4.6 Mergers & Acquisitions (M&A) Advisory
  'Buy-side target screening, origination, and commercial evaluation': 'Identifying off-market regional targets, assessing strategic fit, and quantifying cost and operational revenue synergies.',
  'Sell-side positioning, competitive auction management, and value maximisation': 'Executing discreet competitive auctions and bilateral negotiations to achieve optimal valuation and clean closing terms.',
  'Cross-border acquisitions, divestitures, and corporate carve-outs': 'Managing multi-jurisdictional legal carve-outs, employee transfers, and transitional service agreements (TSAs).',
  'Strategic minority stake sales and succession liquidity solutions': 'Providing family-owned business founders with partial liquidity and institutional governance while retaining operating stewardship.',
  'Deal structuring, valuation negotiation, and closing execution': 'Drafting share purchase agreements (SPA), escrow mechanisms, indemnity caps, and regulatory merger-control filings.',

  // 4.7 Investor Relations & Capital Strategy
  'Institutional investor positioning and equity story articulation': 'Refining executive narrative to articulate competitive moats, market opportunity, and capital discipline.',
  'Long-term capital allocation and multi-round funding planning': 'Balancing reinvestment into operational growth against debt servicing and strategic dividend distributions.',
  'Board and shareholder reporting frameworks': 'Standardizing quarterly investor updates, KPI dashboards, and IFRS-compliant reporting packs.',
  'Strategic communication and stakeholder engagement management': 'Managing confidential communications during refinancings, recapitalisations, leadership transitions, and market expansions.',

  // 4.8 Cross-Border Market Entry
  'Country risk, regulatory landscape, and sector feasibility assessments': 'Analyzing foreign exchange volatility, profit repatriation mechanics, tariff schedules, and sector-specific licensing hurdles.',
  'Go-to-market structuring (subsidiary setup, acquisition, or local JV)': 'Recommending optimal corporate structures balancing liability ringfencing, operational control, and tax efficiency.',
  'Counterparty due diligence and local partner origination': 'Performing background verifications, integrity checks, and track-record audits on prospective local co-investors.',
  'Cross-border regulatory, tax-structuring coordination, and commercial launch support': 'Coordinating with local counsel on company formation, banking integration, and commercial contract execution.',

  // 4.9 Government & Public-Private Partnership (PPP) Advisory
  'Project commercial feasibility and bankability structuring': 'Assessing economic internal rates of return (EIRR), user tariff affordability, and fiscal impact on sovereign balance sheets.',
  'Concession framework design and balanced risk-allocation modelling': 'Allocating construction, operational, demand, and sovereign political risks equitably between public and private counterparts.',
  'Private-sector investor and technical operator mobilisation': 'Attracting experienced global concessionaires, EPC contractors, and international institutional project equity.',
  'Sovereign-DFI-private sector capital blending and transaction execution': 'Structuring political risk insurance, sovereign guarantees, and multilateral partial risk guarantees (PRGs) to achieve financial close.',

  // 5. Industries Focus Areas
  // 5.1 Infrastructure
  'Transport and logistics corridors (ports, rail, toll roads, aviation)': 'Financing essential transport arteries that reduce freight transit times and expand regional trade under the AfCFTA.',
  'Cold-chain and warehousing hubs': 'Modernizing temperature-controlled storage and dry bulk logistics to minimize post-harvest agricultural losses.',
  'Telecommunications backbone (fibre networks, data centres, tower infrastructure)': 'Deploying open-access terrestrial optical fibre, edge computing centres, and telecom tower sharing platforms.',
  'Water and municipal utilities': 'Developing sustainable desalination, wastewater treatment plants, and urban bulk water supply networks.',

  // 5.2 Energy & Renewable Resources
  'Utility-scale solar, wind, hydro, and geothermal generation': 'Origination and capital structuring for multi-megawatt grid-connected clean energy assets.',
  'Commercial & Industrial (C&I) captive solar and battery energy storage systems (BESS)': 'Structuring on-site corporate solar and storage systems that replace volatile diesel power generation.',
  'Decentralised mini-grids': 'Financing isolated micro-grid systems delivering reliable electricity to rural productive hubs.',
  'Transitional natural gas infrastructure': 'Developing domestic gas-to-power facilities, pipeline networks, and virtual LNG distribution.',
  'Grid transmission and distribution upgrades': 'Structuring private concession models for transmission lines, substations, and smart grid automation.',

  // 5.3 Real Estate
  'Modern industrial parks and Grade-A logistics warehousing': 'Master-planned industrial platforms with integrated power, water, and customs clearance.',
  'Mixed-use commercial and office developments': 'EDGE-certified, sustainable commercial properties anchored by multinational corporate tenants.',
  'Scalable residential and affordable housing platforms': 'Structuring scalable development funds and mortgage guarantee partnerships for urban housing.',
  'Retail centres and specialised student accommodation': 'Cash-generative retail plazas and purpose-built student housing communities.',

  // 5.4 Healthcare
  'Multi-specialty hospitals, outpatient clinics, and diagnostic centres': 'Capital syndication for tertiary clinical facilities and diagnostic imaging networks.',
  'Local pharmaceutical manufacturing and distribution': 'Financing WHO-prequalified generic formulation and medical consumables production.',
  'Medical equipment supply': 'Structuring vendor financing, equipment leasing, and maintenance partnerships for hospital equipment.',
  'Scalable health-tech and telemedicine platforms': 'Growth equity placement for digital pharmacy, remote diagnosis, and supply chain health tech.',

  // 5.5 Technology
  'Fintech, digital payments, and cross-border settlement infrastructure': 'Positioning multi-currency payment rails, wallets, and mobile money switches for institutional growth rounds.',
  'B2B e-commerce and supply-chain enablement': 'Financing platforms digitising inventory procurement, credit underwriting, and deliveries for merchants.',
  'Enterprise SaaS and cloud solutions': 'Backing vertical software providers delivering ERP, payroll, and compliance automation across African enterprises.',
  'Insurtech, edtech, and AI-driven data analytics': 'Syndicating growth capital for alternative risk underwriting, digital upskilling, and predictive analytics tools.',

  // 5.6 Manufacturing
  'Fast-Moving Consumer Goods (FMCG) production': 'Financing domestic packaged food, personal care, and beverage manufacturing facilities.',
  'Building and construction materials': 'Structuring capital for cement, steel, roofing, and modular building material plants.',
  'Light industrial assembly': 'Developing assembly operations for electronics, household appliances, and solar hardware.',
  'Packaging solutions': 'Capitalizing sustainable, food-grade corrugated cardboard, glass, and flexible packaging manufacturing.',
  'Textiles and automotive components': 'Establishing export-oriented garment factories and local automotive parts fabrication.',

  // 5.7 Agriculture
  'Agro-processing and value-added food manufacturing': 'Structuring commercial facilities that refine raw agricultural harvests into shelf-ready retail food products.',
  'Commercial farming and modern irrigation infrastructure': 'Funding drip-irrigation platforms, mechanised planting, and climate-resilient estate agriculture.',
  'Agricultural inputs and agritech distribution': 'Financing high-yield seed propagation, soil-specific fertilizer blending, and farmer advisory tech.',
  'Cold-chain storage': 'Deploying refrigerated packhouses and transport vehicles along primary agricultural trade routes.',
  'Export-oriented cash crops': 'Scaling sustainable, certified cocoa, coffee, cashew, tea, and horticulture production for global buyers.',

  // 5.8 Mining & Natural Resources
  'Critical and battery transition minerals (lithium, copper, cobalt, graphite, rare earths)': 'Attracting international development capital and off-take financing for essential electrification minerals.',
  'Precious and industrial metals': 'Structuring responsible commercial mining operations with strict environmental and safety standards.',
  'Midstream local beneficiation and processing facilities': 'Financing domestic smelting, refining, and chemical processing to capture greater in-country economic value.',
  'Mine-site renewable energy infrastructure': 'Structuring hybrid solar-battery-diesel captive power projects to lower mine operating expenditure.',

  // 5.9 Hospitality
  'Branded business and conference hotels in commercial hubs': 'Securing hotel development financing and negotiating international brand management agreements.',
  'Luxury eco-tourism and safari resorts': 'Financing sustainable, high-yield safari lodges and conservation-focused hospitality assets.',
  'Serviced executive apartments': 'Developing long-stay residential properties catering to multinational executives and diplomatic missions.',
  'Integrated leisure and mixed-use destinations': 'Structuring mixed-use tourism resorts incorporating conference facilities, golf, and residential components.',

  // 7. Transactions Services Delivered
  'Bankability structuring & PPA financial modelling': 'Constructing comprehensive project financial models, tariff indexation formulas, and debt service reserve metrics for bankability.',
  'DFI & blended finance tranche alignment': 'Syndicating senior concessional loans, mezzanine debt, and political risk guarantees from bilateral and multilateral lenders.',
  'Off-take security & risk mitigation framework': 'Structuring sovereign counter-guarantees, escrow liquidity accounts, and termination compensation protocols.',
  'Commercial negotiation & financial close execution': 'Managing intercreditor agreements, EPC contracting covenants, and conditions precedent through to capital drawdown.',
  'Market positioning & investment memorandum preparation': 'Crafting institutional-grade documentation detailing route-to-market advantage, cold-chain capacity, and expansion unit economics.',
  'International strategic partner identification & evaluation': 'Screening global logistics and port operators to select an aligned strategic joint-venture co-investor.',
  'Joint-venture structuring & governance framework': 'Designing shareholder voting rights, operational management boundaries, and profit-sharing mechanisms.',
  'Equity capital syndication & transaction completion': 'Leading investor bookbuilding, management presentations, and definitive legal closing.',
  'Equity story development & unit-economics validation': 'Articulating high-margin payment rail monetization, cohort retention metrics, and regulatory license moats.',
  'Global institutional investor outreach': 'Targeting Tier-1 international fintech venture capital funds and corporate strategic investment desks.',
  'Valuation defence & term-sheet negotiations': 'Protecting existing shareholder equity and negotiating founder-friendly governance and anti-dilution protections.',
  'Due diligence management & definitive documentation': 'Supervising technical code audits, compliance reviews, and closing documentation.',
  'Cross-border target screening & valuation analysis': 'Screening regional manufacturing peers and modeling fair-value acquisition multiples.',
  'Buy-side due diligence & regulatory clearance': 'Conducting legal and tax due diligence and securing multi-jurisdictional competition and antitrust approvals.',
  'Structured working capital facility arrangement': 'Negotiating commodity trade finance and revolving inventory facilities with regional commercial banks.',
  'Transaction structuring & SPA negotiation': 'Drafting share purchase contracts with customized earn-outs, escrow holdbacks, and warranty protections.'
};
