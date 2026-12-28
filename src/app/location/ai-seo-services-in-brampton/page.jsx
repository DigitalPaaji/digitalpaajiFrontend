
import React from "react";
import Link from "next/link";
import {
  FiArrowRight,
  FiArrowUpRight,
  FiCheckCircle,
  FiTrendingUp,
  FiTarget,
  FiUsers,
  FiSearch,
  FiMonitor,
  FiSettings,
  FiRefreshCw,
  FiShield,
  FiZap,
  FiMapPin,
  FiGlobe,
  FiBarChart2,
  FiLayers,
  FiChevronDown,
  FiMessageCircle,
  FiFileText,
  FiCode,
  FiAward,
  FiPenTool,
  FiDatabase,
  FiTool,
  FiEye,
  FiTablet,
} from "react-icons/fi";

const PAGE_URL =
  "https://digitalpaaji.com/location/ai-seo-services-in-brampton/";

const PAGE_TITLE =
  "AI SEO Services in Brampton - GEO & AEO Experts";

const PAGE_DESCRIPTION =
  "Boost your visibility across Google and AI search platforms with Digital Paaji's AI SEO services in Brampton, including GEO, AEO and entity optimisation.";

export const metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    "AI SEO services in Brampton",
    "AI SEO agency Brampton",
    "Generative Engine Optimization Brampton",
    "Answer Engine Optimization Brampton",
    "AI search optimization Brampton",
    "GEO services Brampton",
    "ChatGPT SEO Brampton",
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
    siteName: "Digital Paaji",
    type: "website",
    locale: "en_CA",
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
  },
};

const outcomes = [
  "Enhanced discoverability across AI-powered search platforms",
  "Stronger brand and entity recognition",
  "Improved traditional organic search visibility",
  "Increased opportunities for AI-generated citations",
  "Greater topical authority and content relevance",
  "More qualified organic traffic and business enquiries",
];

const services = [
  {
    number: "01",
    title: "Generative Engine Optimization (GEO)",
    description:
      "Our GEO strategies focus on developing authoritative, well-structured and contextually relevant content that AI-powered search systems can interpret and potentially reference when generating answers to user queries.",
    icon: FiZap,
    color: "bg-blue-50 text-blue-600",
  },
  {
    number: "02",
    title: "Answer Engine Optimization (AEO)",
    description:
      "We optimise your website content to provide accurate, concise and direct answers to customer questions. Our approach includes structured FAQs, conversational content and question-based keyword targeting.",
    icon: FiMessageCircle,
    color: "bg-purple-50 text-purple-600",
  },
  {
    number: "03",
    title: "ChatGPT Search Optimisation",
    description:
      "We strengthen your brand's online information, website accessibility, content credibility and third-party authority to improve its potential discoverability within ChatGPT Search experiences.",
    icon: FiMonitor,
    color: "bg-pink-50 text-pink-600",
  },
  {
    number: "04",
    title: "Google AI Search Optimisation",
    description:
      "Our strategies focus on creating informative, search-intent-driven content supported by technical SEO and credible information to improve eligibility for visibility within Google's AI-powered search experiences.",
    icon: FiSearch,
    color: "bg-green-50 text-green-600",
  },
  {
    number: "05",
    title: "Entity-Based SEO",
    description:
      "We establish clear relationships between your brand, services, products, locations and industry through consistent business information, contextual internal linking and relevant structured data.",
    icon: FiDatabase,
    color: "bg-indigo-50 text-indigo-600",
  },
  {
    number: "06",
    title: "AI-Ready Content Development",
    description:
      "Our team develops original, authoritative and semantically relevant website content, service pages, blogs and FAQs that address customer questions and provide meaningful topical coverage.",
    icon: FiFileText,
    color: "bg-rose-50 text-rose-600",
  },
  {
    number: "07",
    title: "Structured Data & Schema Markup",
    description:
      "We implement appropriate structured data, including Organization, Service, Product, Article and Breadcrumb schema, to help search systems understand your website's content and business information.",
    icon: FiCode,
    color: "bg-cyan-50 text-cyan-600",
  },
  {
    number: "08",
    title: "AI-Focused Local SEO",
    description:
      "Connect with customers searching for businesses in Brampton through conversational and location-based queries. We combine Google Business Profile optimisation, local content, business citations and brand consistency.",
    icon: FiMapPin,
    color: "bg-orange-50 text-orange-600",
  },
  {
    number: "09",
    title: "Digital PR & Brand Authority Building",
    description:
      "We focus on strengthening your brand's credibility through relevant backlinks, authoritative mentions, industry publications, reputable directories and valuable content outreach.",
    icon: FiAward,
    color: "bg-amber-50 text-amber-600",
  },
];

const reasons = [
  {
    title: "Integrated SEO, GEO & AEO Strategies",
    description:
      "We combine established search engine optimisation techniques with emerging AI search strategies to develop a comprehensive approach to online discoverability.",
    icon: FiLayers,
  },
  {
    title: "Advanced Entity Optimisation",
    description:
      "Our strategies focus on helping search systems understand who your business is, what services you offer, where you operate and how your brand relates to relevant topics.",
    icon: FiDatabase,
  },
  {
    title: "Search Intent & Conversational Research",
    description:
      "We analyse how potential customers search, ask questions and explore products or services across traditional and conversational search experiences.",
    icon: FiMessageCircle,
  },
  {
    title: "Topical Authority Development",
    description:
      "We create interconnected content clusters that comprehensively address relevant industry topics, customer concerns and commercial search queries.",
    icon: FiFileText,
  },
  {
    title: "Technical SEO Expertise",
    description:
      "Our team strengthens website crawlability, indexing, site architecture, structured data and content accessibility to support effective search discovery.",
    icon: FiSettings,
  },
  {
    title: "Ethical AI SEO Practices",
    description:
      "We prioritise original content, accurate information, genuine brand mentions and sustainable optimisation techniques rather than automated content spam or manipulative practices.",
    icon: FiShield,
  },
  {
    title: "AI Visibility Monitoring",
    description:
      "We evaluate brand mentions, citations, relevant AI-generated responses, referral traffic and traditional organic performance where measurable.",
    icon: FiBarChart2,
  },
  {
    title: "Customised Business Strategies",
    description:
      "Every business has unique challenges. Our AI SEO campaigns are developed around your industry, target audience, competitive environment and growth objectives.",
    icon: FiTarget,
  },
];

const process = [
  {
    number: "01",
    title: "AI Search Visibility Audit",
    description:
      "We evaluate your existing search visibility, website accessibility, brand mentions, content quality and discoverability across relevant AI-powered platforms.",
    icon: FiSearch,
  },
  {
    number: "02",
    title: "Competitor & Entity Analysis",
    description:
      "We identify competitor visibility, information gaps, brand associations and opportunities to strengthen your digital authority.",
    icon: FiUsers,
  },
  {
    number: "03",
    title: "Conversational Keyword Research",
    description:
      "Our team researches natural-language questions, commercial search queries and customer problems to understand how your target audience seeks information.",
    icon: FiMessageCircle,
  },
  {
    number: "04",
    title: "AI-Ready Website & Content Optimisation",
    description:
      "We implement technical improvements, structured data, contextual internal linking, authoritative content and information designed around customer search intent.",
    icon: FiCode,
  },
  {
    number: "05",
    title: "Brand Authority Development",
    description:
      "We work to strengthen your online credibility through relevant citations, digital PR, business listings and authoritative brand mentions.",
    icon: FiAward,
  },
  {
    number: "06",
    title: "Monitoring & Continuous Optimisation",
    description:
      "We track available search and AI visibility signals, evaluate campaign performance and refine your strategy as search technologies evolve.",
    icon: FiTrendingUp,
  },
];

const industries = [
  "Real estate and property management",
  "Immigration consultants",
  "Automotive and car detailing businesses",
  "Healthcare and dental clinics",
  "Retail and eCommerce stores",
  "Construction and renovation companies",
  "Restaurants and hospitality businesses",
  "Financial and professional service providers",
  "Education and training institutes",
  "Technology and software companies",
];

const comparison = [
  {
    traditional: "Focuses primarily on organic search rankings",
    ai: "Focuses on AI discoverability alongside traditional search",
  },
  {
    traditional: "Targets search keywords",
    ai: "Targets keywords, conversational queries and entities",
  },
  {
    traditional: "Optimises website pages",
    ai: "Optimises content, brand information and contextual relevance",
  },
  {
    traditional: "Measures rankings and organic traffic",
    ai: "Measures available brand mentions, AI citations and referral traffic",
  },
  {
    traditional: "Builds relevant backlinks",
    ai: "Builds backlinks, credible mentions and digital authority",
  },
  {
    traditional: "Targets search engine results",
    ai: "Targets traditional and AI-generated search experiences",
  },
];

const faqs = [
  {
    question: "What are AI SEO services in Brampton?",
    answer:
      "AI SEO services help businesses improve their discoverability across traditional search engines and AI-powered search platforms through structured content, technical SEO, entity optimisation, GEO, AEO and digital authority building.",
  },
  {
    question: "What is Generative Engine Optimization (GEO)?",
    answer:
      "Generative Engine Optimization is the process of improving content relevance, credibility and accessibility to increase its potential visibility within AI-generated search responses.",
  },
  {
    question: "What is Answer Engine Optimization (AEO)?",
    answer:
      "Answer Engine Optimization focuses on helping search systems identify clear and relevant answers to customer questions through informative content, FAQs and structured information.",
  },
  {
    question: "Can you help my business appear in ChatGPT Search?",
    answer:
      "Digital Paaji helps improve your brand's discoverability through accessible website content, consistent business information, credible third-party mentions and entity-focused optimisation. However, inclusion in ChatGPT responses cannot be guaranteed.",
  },
  {
    question: "Is AI SEO different from traditional SEO?",
    answer:
      "AI SEO extends traditional SEO by focusing on conversational search behaviour, brand entities, authoritative information and AI-generated answers. Traditional SEO remains an essential foundation for AI search discoverability.",
  },
  {
    question: "How much do AI SEO services cost in Brampton?",
    answer:
      "AI SEO pricing depends on website size, existing brand authority, industry competition, content requirements and campaign objectives. Digital Paaji provides customised proposals based on your business requirements.",
  },
  {
    question: "Can AI SEO help local businesses in Brampton?",
    answer:
      "Yes, AI SEO can support local business discoverability by improving business information consistency, location-specific content, local authority and answers to conversational customer queries.",
  },
  {
    question: "Which AI search platforms do you optimise for?",
    answer:
      "Our strategies are designed to support discoverability across AI-powered search experiences, including ChatGPT Search, Google AI features, Perplexity, Gemini and Microsoft Copilot.",
  },
  {
    question: "How long does AI SEO take to deliver results?",
    answer:
      "Results vary depending on your website's existing authority, content quality, technical accessibility and industry competition. AI-generated mentions and citations can fluctuate, making continuous monitoring and optimisation important.",
  },
  {
    question: "Why choose Digital Paaji for AI SEO services in Brampton?",
    answer:
      "Digital Paaji combines technical SEO, GEO, AEO, entity optimisation, local SEO and authority-building strategies to help businesses adapt to evolving search technologies and strengthen their long-term digital presence.",
  },
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
      inLanguage: "en-CA",
      isPartOf: {
        "@id": "https://digitalpaaji.com/#website",
      },
      about: {
        "@id": `${PAGE_URL}#service`,
      },
      breadcrumb: {
        "@id": `${PAGE_URL}#breadcrumb`,
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://digitalpaaji.com/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "AI SEO Services in Brampton",
          item: PAGE_URL,
        },
      ],
    },
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "AI SEO Services in Brampton",
      serviceType:
        "AI Search Engine Optimization, GEO and AEO Services",
      description: PAGE_DESCRIPTION,
      url: PAGE_URL,
      provider: {
        "@id": "https://digitalpaaji.com/#business",
      },
      areaServed: [
        {
          "@type": "City",
          name: "Brampton",
        },
        {
          "@type": "AdministrativeArea",
          name: "Peel Region",
        },
        {
          "@type": "Place",
          name: "Greater Toronto Area",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${PAGE_URL}#faq`,
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ],
};

function SectionHeading({
  tag,
  title,
  description,
  center = false,
}) {
  return (
    <div className={`max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] text-blue-700">
        <span className="h-2 w-2 rounded-full bg-blue-600" />
        {tag}
      </span>

      <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-[42px]">
        {title}
      </h2>

      {description && (
        <p className="mt-5 text-base leading-8 text-slate-600 sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}

export default function AISEOBramptonPage() {
  return (
    <main className="overflow-hidden bg-white text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />

      {/* HERO */}
      <section className="relative overflow-hidden bg-slate-950">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(37,99,235,0.30),_transparent_55%)]" />
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-600/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-2 lg:px-8">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-sm font-semibold text-blue-300">
              <FiMapPin />
              AI SEO Services · Brampton, Canada
            </div>

            <h1 className="mt-7 text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[58px]">
              AI SEO Services in Brampton
            </h1>

            <h2 className="mt-5 text-xl font-bold text-blue-100 sm:text-2xl">
              Beyond Traditional Search. Be Discoverable in the AI Era.
            </h2>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
              Digital Paaji provides advanced AI SEO services in
              Brampton to help businesses strengthen their visibility
              across traditional search engines and emerging
              AI-powered discovery platforms. Our strategies combine
              Search Engine Optimization (SEO), Generative Engine
              Optimization (GEO), Answer Engine Optimization (AEO)
              and entity-based optimisation to position your business
              as a credible and discoverable online resource.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/contact/"
                className="inline-flex items-center gap-3 rounded-xl bg-blue-600 px-7 py-4 font-bold text-white shadow-lg shadow-blue-900/30 transition hover:-translate-y-1 hover:bg-blue-700"
              >
                Get Your Free AI SEO Consultation
                <FiArrowUpRight />
              </Link>

              <Link
                href="#services"
                className="inline-flex items-center gap-3 rounded-xl border border-white/20 px-7 py-4 font-bold text-white transition hover:bg-white/10"
              >
                Explore Our Services
                <FiArrowRight />
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-4 text-sm text-slate-300">
              {[
                "GEO & AEO Strategies",
                "Entity Optimisation",
                "AI Search Visibility",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <FiCheckCircle className="text-green-400" />
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-blue-600/30 to-purple-600/30 blur-2xl" />

            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.07] p-5 shadow-2xl backdrop-blur-xl sm:p-7">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div>
                  <p className="text-sm font-semibold text-white">
                    AI Search Visibility
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    SEO, GEO, AEO and entity optimisation
                  </p>
                </div>

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/20 text-xl text-blue-300">
                  <FiGlobe />
                </div>
              </div>

              <div className="mt-6 rounded-2xl border border-white/10 bg-slate-900/70 p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-slate-400">
                      Digital Discoverability
                    </p>
                    <p className="mt-1 text-lg font-bold text-white">
                      Built for the AI Search Era
                    </p>
                  </div>

                  <span className="rounded-full bg-green-400/10 px-3 py-1 text-xs font-semibold text-green-300">
                    AI Ready
                  </span>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  {[
                    {
                      title: "GEO Strategy",
                      subtitle: "Generative search",
                      icon: FiZap,
                    },
                    {
                      title: "AEO Strategy",
                      subtitle: "Answer optimisation",
                      icon: FiMessageCircle,
                    },
                    {
                      title: "Entity SEO",
                      subtitle: "Brand recognition",
                      icon: FiDatabase,
                    },
                    {
                      title: "AI Content",
                      subtitle: "Topical authority",
                      icon: FiFileText,
                    },
                  ].map((item) => {
                    const Icon = item.icon;

                    return (
                      <div
                        key={item.title}
                        className="rounded-xl border border-white/10 bg-white/[0.05] p-4"
                      >
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/15 text-lg text-blue-300">
                          <Icon />
                        </div>

                        <p className="mt-4 text-sm font-bold text-white">
                          {item.title}
                        </p>

                        <p className="mt-1 text-xs leading-5 text-slate-400">
                          {item.subtitle}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-4 flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.05] p-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-500/15 text-green-300">
                  <FiCheckCircle />
                </div>

                <div>
                  <p className="text-sm font-bold text-white">
                    Stronger Digital Authority
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    Structured information and relevant content
                  </p>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-7 -left-5 hidden rounded-2xl border border-white/10 bg-white p-4 shadow-xl sm:block">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50 text-green-600">
                  <FiShield />
                </div>

                <div>
                  <p className="text-sm font-bold text-slate-900">
                    Ethical AI SEO
                  </p>
                  <p className="text-xs text-slate-500">
                    Sustainable optimisation practices
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <SectionHeading
              tag="AI Search Optimisation"
              title="Future-Proof Your Business With AI SEO Services in Brampton"
              description="The way customers discover businesses, compare services and make purchasing decisions is evolving."
            />

            <div className="mt-7 space-y-5 text-base leading-8 text-slate-600">
              <p>
                Alongside traditional Google searches, users are
                exploring AI-powered platforms such as ChatGPT,
                Google Gemini, Perplexity and Microsoft Copilot.
              </p>

              <p>
                Traditional SEO remains essential, but businesses
                also need to ensure their content is clear, credible,
                accessible and suitable for AI-powered information
                retrieval.
              </p>

              <p>
                At Digital Paaji, our AI SEO strategies focus on
                strengthening your digital authority, improving
                content accessibility and establishing meaningful
                connections between your brand, services, industry
                and target locations.
              </p>

              <p>
                Whether you operate a local business, an eCommerce
                store or an established enterprise, our AI SEO
                services in Brampton help prepare your digital
                presence for the next generation of search.
              </p>
            </div>

            <Link
              href="/contact/"
              className="mt-8 inline-flex items-center gap-3 rounded-xl bg-slate-950 px-6 py-4 font-bold text-white transition hover:bg-blue-700"
            >
              Discuss Your AI SEO Strategy
              <FiArrowRight />
            </Link>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-blue-100 to-purple-100 blur-xl" />

            <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-7 shadow-xl sm:p-9">
              <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-blue-50 blur-2xl" />

              <div className="relative">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-2xl text-blue-600">
                  <FiGlobe />
                </div>

                <h3 className="mt-6 text-2xl font-extrabold text-slate-900">
                  A Complete AI SEO Strategy
                </h3>

                <p className="mt-2 text-slate-500">
                  Essential elements of modern search optimisation
                </p>

                <div className="mt-8 space-y-4">
                  {[
                    {
                      label: "Generative Search",
                      value: "GEO Strategy",
                      icon: FiZap,
                    },
                    {
                      label: "Answer Discovery",
                      value: "AEO Strategy",
                      icon: FiMessageCircle,
                    },
                    {
                      label: "Brand Understanding",
                      value: "Entity SEO",
                      icon: FiDatabase,
                    },
                    {
                      label: "Digital Credibility",
                      value: "Brand Authority",
                      icon: FiAward,
                    },
                  ].map((item) => {
                    const Icon = item.icon;

                    return (
                      <div
                        key={item.label}
                        className="flex items-center justify-between gap-4 rounded-xl border border-slate-100 bg-slate-50 p-4"
                      >
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-blue-600 shadow-sm">
                            <Icon />
                          </div>

                          <span className="text-sm font-medium text-slate-600">
                            {item.label}
                          </span>
                        </div>

                        <span className="text-right text-sm font-bold text-slate-900">
                          {item.value}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RESULTS */}
      <section className="bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            center
            tag="Business Outcomes"
            title="Our Brampton AI SEO Strategies Drive Business Growth"
            description="Stronger brand authority. Greater discoverability. Smarter search visibility. Our AI-focused search optimisation strategies are designed to support measurable improvements across your digital presence."
          />

          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {outcomes.map((item) => (
              <div
                key={item}
                className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-600">
                  <FiCheckCircle />
                </span>

                <p className="font-semibold leading-7 text-slate-800">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="scroll-mt-20 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            center
            tag="Our Services"
            title="Brampton AI SEO Services"
            description="Advanced search optimisation for the next generation of digital discovery. We help businesses strengthen their online presence through GEO, AEO, entity SEO, technical optimisation and brand authority development."
          />

          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <article
                  key={service.number}
                  className="group rounded-2xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-extrabold tracking-widest text-blue-600">
                      {service.number}
                    </span>

                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl text-xl ${service.color}`}
                    >
                      <Icon />
                    </div>
                  </div>

                  <h3 className="mt-6 text-lg font-extrabold text-slate-900">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {service.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <SectionHeading
                tag="Why Digital Paaji"
                title="Why Choose Digital Paaji for AI SEO Services in Brampton?"
                description="Combining traditional SEO expertise with AI search innovation to strengthen your online discoverability and digital authority."
              />

              <p className="mt-6 leading-8 text-slate-600">
                From advanced entity optimisation to conversational
                keyword research and AI-focused content strategies,
                our approach is designed around your business
                requirements and evolving search behaviour.
              </p>

              <Link
                href="/contact/"
                className="mt-9 inline-flex items-center gap-3 rounded-xl bg-blue-600 px-7 py-4 font-bold text-white transition hover:bg-blue-700"
              >
                Start Your AI SEO Campaign
                <FiArrowRight />
              </Link>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              {reasons.map((reason) => {
                const Icon = reason.icon;

                return (
                  <div
                    key={reason.title}
                    className="rounded-2xl border border-slate-200 bg-white p-6"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-lg text-blue-600">
                      <Icon />
                    </div>

                    <h3 className="mt-5 font-extrabold text-slate-900">
                      {reason.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-600">
                      {reason.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            center
            tag="Our Process"
            title="Our AI SEO Process"
            description="A strategic roadmap to AI-powered search visibility. Our structured process focuses on research, optimisation, authority development and continuous improvement."
          />

          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {process.map((step) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.number}
                  className="rounded-2xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-extrabold tracking-widest text-blue-600">
                      {step.number}
                    </span>

                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-xl text-blue-600">
                      <Icon />
                    </div>
                  </div>

                  <h3 className="mt-6 text-lg font-extrabold text-slate-900">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* COMPARISON */}
      <section className="bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            center
            tag="SEO Comparison"
            title="Traditional SEO vs AI SEO"
            description="Understand how traditional search optimisation and AI search optimisation differ, and why combining both approaches matters for modern businesses."
          />

          <div className="mt-14 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="grid grid-cols-2 bg-slate-950 text-white">
              <div className="p-5 text-sm font-extrabold sm:p-7 sm:text-lg">
                Traditional SEO
              </div>

              <div className="border-l border-white/10 p-5 text-sm font-extrabold sm:p-7 sm:text-lg">
                AI SEO
              </div>
            </div>

            {comparison.map((item, index) => (
              <div
                key={index}
                className={`grid grid-cols-2 ${
                  index % 2 === 0 ? "bg-white" : "bg-slate-50"
                }`}
              >
                <div className="flex items-start gap-3 p-4 sm:p-7">
                  <FiSearch className="mt-1 hidden shrink-0 text-blue-600 sm:block" />

                  <p className="text-sm leading-7 text-slate-700 sm:text-base">
                    {item.traditional}
                  </p>
                </div>

                <div className="flex items-start gap-3 border-l border-slate-200 p-4 sm:p-7">
                  <FiZap className="mt-1 hidden shrink-0 text-blue-600 sm:block" />

                  <p className="text-sm leading-7 text-slate-700 sm:text-base">
                    {item.ai}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <p className="mx-auto mt-8 max-w-3xl text-center leading-8 text-slate-600">
            Digital Paaji combines both approaches to develop a
            comprehensive search marketing strategy that supports
            traditional organic visibility and emerging AI-powered
            discovery experiences.
          </p>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="bg-slate-950 py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <SectionHeading
              tag="Industries We Serve"
              title="AI SEO Services for Businesses Across Brampton"
              description="Digital Paaji provides customised AI search optimisation strategies for businesses across multiple industries."
            />

            <p className="mt-6 leading-8 text-slate-300">
              From Downtown Brampton and Bramalea to Castlemore,
              Mount Pleasant, Springdale and Heart Lake, we help
              businesses strengthen their digital presence across
              Brampton and the Greater Toronto Area.
            </p>

            <Link
              href="/contact/"
              className="mt-8 inline-flex items-center gap-3 rounded-xl bg-blue-600 px-7 py-4 font-bold text-white transition hover:bg-blue-700"
            >
              Get Your Free AI SEO Audit
              <FiArrowRight />
            </Link>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {industries.map((industry) => (
              <div
                key={industry}
                className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.05] p-4"
              >
                <FiCheckCircle className="shrink-0 text-blue-300" />

                <span className="text-sm font-medium text-white">
                  {industry}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section
        id="faq"
        className="scroll-mt-20 bg-slate-50 py-24"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            center
            tag="Frequently Asked Questions"
            title="Frequently Asked Questions About AI SEO Services in Brampton"
            description="Find answers to common questions about GEO, AEO, AI search optimisation, ChatGPT visibility and AI SEO services."
          />

          <div className="mt-14 space-y-4">
            {faqs.map((faq, index) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-slate-200 bg-white p-6 transition open:border-blue-200 open:shadow-lg"
                open={index === 0}
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-left">
                  <h3 className="text-base font-bold leading-7 text-slate-900 sm:text-lg">
                    {faq.question}
                  </h3>

                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600 transition group-open:rotate-180">
                    <FiChevronDown />
                  </span>
                </summary>

                <div className="mt-5 border-t border-slate-100 pt-5">
                  <p className="leading-8 text-slate-600">
                    {faq.answer}
                  </p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-slate-950 py-24">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(37,99,235,0.25),_transparent_55%)]" />

        <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-purple-600/10 blur-3xl" />

        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-blue-300">
            <FiMessageCircle />
            Let's Talk
          </span>

          <h2 className="mt-7 text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
            Make Your Business Discoverable in the AI Search Era
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
            Don't limit your business to traditional search engine
            visibility. Partner with Digital Paaji for advanced AI
            SEO services in Brampton and develop a future-ready
            digital strategy focused on organic visibility, brand
            authority and sustainable business growth.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact/"
              className="inline-flex items-center gap-3 rounded-xl bg-blue-600 px-8 py-4 font-bold text-white transition hover:bg-blue-700"
            >
              Get Your Free AI SEO Audit
              <FiArrowRight />
            </Link>

            <Link
              href="/contact/"
              className="inline-flex items-center gap-3 rounded-xl border border-white/20 px-8 py-4 font-bold text-white transition hover:bg-white/10"
            >
              Talk to Our AI SEO Experts
              <FiArrowUpRight />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
