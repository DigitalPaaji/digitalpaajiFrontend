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
  FiShoppingBag,
  FiSettings,
  FiSmartphone,
  FiRefreshCw,
  FiShield,
  FiZap,
  FiMapPin,
  FiGlobe,
  FiBarChart2,
  FiLayers,
  FiChevronDown,
  FiHeadphones,
  FiMessageCircle,
  FiFileText,
  FiLink,
  FiMap,
  FiCode,
  FiAward,
} from "react-icons/fi";

// =====================================
// SEO METADATA
// =====================================

const PAGE_URL =
  "https://digitalpaaji.com/location/seo-services-in-brampton/";

const PAGE_TITLE = "SEO Services in Brampton - Digital Paaji SEO Agency";

const PAGE_DESCRIPTION =
  "Grow your business with SEO services in Brampton. Digital Paaji offers local SEO, technical SEO, Google Maps optimisation and AI search strategies.";

export const metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    "SEO services in Brampton",
    "SEO agency Brampton",
    "SEO company Brampton",
    "local SEO Brampton",
    "Brampton SEO experts",
    "search engine optimization Brampton",
  ],
  alternates: { canonical: PAGE_URL },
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

// =====================================
// PAGE CONTENT
// =====================================

const outcomes = [
  "Improved organic keyword rankings",
  "Increased website traffic",
  "Stronger Google Maps visibility",
  "More qualified business enquiries",
  "Improved website performance",
  "Sustainable organic search growth",
];

const services = [
  {
    number: "01",
    title: "Keyword Research & Strategy",
    description:
      "We identify relevant, high-intent keywords based on search demand, competition and customer behaviour. Our keyword mapping strategy connects the right search terms with the most relevant website pages to attract potential customers.",
    icon: FiSearch,
    color: "bg-blue-50 text-blue-600",
  },
  {
    number: "02",
    title: "On-Page SEO",
    description:
      "We optimise website content, title tags, meta descriptions, headings, image alt attributes, internal links and URL structures to improve search relevance and provide a better user experience.",
    icon: FiFileText,
    color: "bg-purple-50 text-purple-600",
  },
  {
    number: "03",
    title: "Technical SEO",
    description:
      "Our technical SEO services address website speed, mobile responsiveness, crawlability, indexing, broken links, canonical tags, XML sitemaps, structured data and Core Web Vitals.",
    icon: FiCode,
    color: "bg-indigo-50 text-indigo-600",
  },
  {
    number: "04",
    title: "Local SEO",
    description:
      "Reach customers searching for businesses in Brampton and surrounding areas. Our local SEO strategies include location-specific content, business citations, local keyword targeting and reputation management.",
    icon: FiMapPin,
    color: "bg-pink-50 text-pink-600",
  },
  {
    number: "05",
    title: "Google Business Profile Optimisation",
    description:
      "We optimise your Google Business Profile through relevant business categories, service descriptions, photographs, regular updates and review management strategies to strengthen your Google Maps visibility.",
    icon: FiMap,
    color: "bg-green-50 text-green-600",
  },
  {
    number: "06",
    title: "Off-Page SEO & Link Building",
    description:
      "Build your website's authority through relevant backlinks, business listings, content outreach and ethical link-building strategies that support long-term organic search performance.",
    icon: FiLink,
    color: "bg-orange-50 text-orange-600",
  },
  {
    number: "07",
    title: "SEO Content Writing",
    description:
      "We create informative, search-optimised content that addresses customer questions and search intent. Our content strategies include service pages, location pages, blogs, product descriptions and FAQs.",
    icon: FiFileText,
    color: "bg-cyan-50 text-cyan-600",
  },
  {
    number: "08",
    title: "eCommerce SEO",
    description:
      "Our eCommerce SEO services help Shopify and WooCommerce businesses optimise product pages, category pages, site architecture and internal linking to attract relevant shoppers and increase organic sales opportunities.",
    icon: FiShoppingBag,
    color: "bg-rose-50 text-rose-600",
  },
  {
    number: "09",
    title: "AI Search Optimisation – GEO & AEO",
    description:
      "Prepare your business for the evolving search landscape with Generative Engine Optimisation (GEO) and Answer Engine Optimisation (AEO). We focus on clear, authoritative content and structured information to improve discoverability across traditional and AI-powered search experiences.",
    icon: FiZap,
    color: "bg-amber-50 text-amber-600",
  },
];

const reasons = [
  {
    title: "Customised SEO Strategies",
    description:
      "Every business has different goals, audiences and challenges. We develop tailored SEO campaigns rather than relying on generic optimisation packages.",
    icon: FiLayers,
  },
  {
    title: "Data-Driven Approach",
    description:
      "We analyse keyword rankings, organic traffic, search impressions, click-through rates and conversions to identify opportunities and continuously refine your SEO strategy.",
    icon: FiBarChart2,
  },
  {
    title: "Ethical SEO Practices",
    description:
      "We prioritise sustainable, search-engine-friendly optimisation techniques instead of shortcuts that could negatively impact your website's long-term performance.",
    icon: FiShield,
  },
  {
    title: "Advanced Local SEO Expertise",
    description:
      "Our location-focused strategies are designed to connect your business with customers actively searching for products and services in Brampton.",
    icon: FiMapPin,
  },
  {
    title: "AI-Ready SEO Strategies",
    description:
      "We combine conventional SEO with entity optimisation, structured content, GEO and AEO to help your brand adapt to changing search behaviours.",
    icon: FiZap,
  },
  {
    title: "Transparent Performance Reporting",
    description:
      "Understand how your SEO campaign is progressing through clear reports covering completed activities, keyword performance, organic traffic and future optimisation priorities.",
    icon: FiBarChart2,
  },
  {
    title: "Dedicated SEO Support",
    description:
      "Our team works closely with your business to identify challenges, implement improvements and continuously refine your search marketing strategy.",
    icon: FiHeadphones,
  },
  {
    title: "Conversion-Focused Optimisation",
    description:
      "We look beyond rankings by improving website navigation, content relevance and conversion opportunities to help turn organic visitors into potential customers.",
    icon: FiTarget,
  },
];

const process = [
  {
    number: "01",
    title: "Comprehensive SEO Audit",
    description:
      "We evaluate your website's technical health, existing rankings, content quality, backlink profile and organic search performance.",
    icon: FiSearch,
  },
  {
    number: "02",
    title: "Competitor & Keyword Analysis",
    description:
      "We identify competitor strengths, content gaps and valuable keyword opportunities within your target market.",
    icon: FiBarChart2,
  },
  {
    number: "03",
    title: "Strategy Development",
    description:
      "We prepare a customised SEO roadmap aligned with your business objectives, target audience and available resources.",
    icon: FiTarget,
  },
  {
    number: "04",
    title: "SEO Implementation",
    description:
      "Our team implements technical improvements, on-page optimisation, content development, local SEO and relevant link-building activities.",
    icon: FiSettings,
  },
  {
    number: "05",
    title: "Performance Monitoring",
    description:
      "We track keyword movements, organic traffic, search visibility and conversion performance to understand campaign effectiveness.",
    icon: FiTrendingUp,
  },
  {
    number: "06",
    title: "Continuous Optimisation",
    description:
      "We regularly refine your SEO strategy based on performance data, changing competition and evolving search engine requirements.",
    icon: FiRefreshCw,
  },
];

const industries = [
  "Automotive businesses",
  "Real estate agencies",
  "Immigration consultants",
  "Healthcare and dental clinics",
  "Home improvement contractors",
  "Restaurants and hospitality businesses",
  "Retail and eCommerce stores",
  "Professional service providers",
  "Education and training institutes",
  "Construction and renovation companies",
];

const faqs = [
  {
    question: "What are SEO services in Brampton?",
    answer:
      "SEO services in Brampton involve improving your website's visibility across search engines through keyword research, content optimisation, technical SEO, link building and local search strategies. The objective is to attract relevant organic traffic and generate business enquiries.",
  },
  {
    question: "How much do SEO services cost in Brampton?",
    answer:
      "SEO pricing depends on website size, industry competition, existing website performance, target locations and business objectives. Digital Paaji provides customised SEO proposals based on your requirements.",
  },
  {
    question: "How long does SEO take to deliver results?",
    answer:
      "Initial improvements may become visible within a few months, while competitive keyword rankings and consistent organic growth often require six months or longer. Results vary depending on competition, website authority and optimisation quality.",
  },
  {
    question: "Does Digital Paaji provide local SEO services in Brampton?",
    answer:
      "Yes, we offer local SEO services that include Google Business Profile optimisation, local keyword targeting, citation management, location-based content and online reputation strategies.",
  },
  {
    question: "Can SEO help my business rank higher on Google Maps?",
    answer:
      "A well-executed local SEO strategy can improve your business's relevance and prominence in Google Maps results. Rankings also depend on searcher proximity, competition and other factors.",
  },
  {
    question: "Do you provide SEO services for Shopify and WordPress websites?",
    answer:
      "Yes, our SEO services support WordPress, Shopify, WooCommerce and custom-built websites. We tailor our optimisation approach to each platform's structure and technical requirements.",
  },
  {
    question: "What is included in your monthly SEO services?",
    answer:
      "Depending on your package, monthly services may include keyword tracking, on-page optimisation, technical improvements, content development, backlink building, competitor analysis and performance reporting.",
  },
  {
    question: "Do you offer AI search optimisation in Brampton?",
    answer:
      "Our SEO strategies incorporate AEO and GEO principles, including structured information, entity-focused content and clear answers to customer questions to support visibility in AI-powered search experiences.",
  },
  {
    question: "Can you guarantee first-page Google rankings?",
    answer:
      "No reputable SEO agency can guarantee a specific Google ranking. Digital Paaji focuses on ethical SEO techniques, measurable performance improvements and continuous optimisation to strengthen your website's visibility.",
  },
  {
    question: "Why should I choose Digital Paaji as my Brampton SEO agency?",
    answer:
      "Digital Paaji combines technical expertise, local SEO, content marketing, ethical link building and data-driven strategies to develop customised campaigns focused on sustainable business growth.",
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
      isPartOf: { "@id": "https://digitalpaaji.com/#website" },
      about: { "@id": `${PAGE_URL}#service` },
      breadcrumb: { "@id": `${PAGE_URL}#breadcrumb` },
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
          name: "SEO Services in Brampton",
          item: PAGE_URL,
        },
      ],
    },
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "SEO Services in Brampton",
      serviceType: "Search Engine Optimization",
      description: PAGE_DESCRIPTION,
      url: PAGE_URL,
      provider: { "@id": "https://digitalpaaji.com/#business" },
      areaServed: [
        { "@type": "City", name: "Brampton" },
        { "@type": "AdministrativeArea", name: "Peel Region" },
        { "@type": "Place", name: "Greater Toronto Area" },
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

// =====================================
// REUSABLE COMPONENTS
// =====================================

function SectionHeading({ tag, title, description, center = false }) {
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

function ConsultationSection() {
  const focusAreas = [
    {
      title: "Search Visibility",
      subtitle: "Keyword Research & Technical SEO",
      icon: FiSearch,
    },
    {
      title: "Local Discovery",
      subtitle: "Local SEO & Google Maps",
      icon: FiMapPin,
    },
    {
      title: "Organic Growth",
      subtitle: "Content Strategy & Conversion",
      icon: FiTrendingUp,
    },
  ];

  return (
    <section className="relative z-10 mx-auto -mt-8 max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="grid overflow-hidden rounded-3xl bg-slate-950 shadow-2xl md:grid-cols-2">
        <div className="p-7 sm:p-10 lg:p-12">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#cc5f4d]">
            Let's Work Together
          </span>
          <h2 className="mt-4 text-2xl font-extrabold leading-tight text-white sm:text-3xl">
            Ready to Grow Your Business in Brampton?
          </h2>
          <p className="mt-4 leading-7 text-slate-300">
            Strengthen your search visibility and reach potential customers
            with an SEO strategy built around your business, audience and
            objectives.
          </p>
          <Link
            href="/contact/"
            className="mt-7 inline-flex items-center gap-3 rounded-xl bg-blue-600 px-6 py-3.5 font-bold text-white transition hover:bg-blue-700"
          >
            Get Your Free SEO Quote
            <FiArrowRight />
          </Link>
        </div>

        <div className="relative flex min-h-[300px] items-center justify-center overflow-hidden bg-gradient-to-br from-blue-700 via-indigo-700 to-purple-800 p-8">
          <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full border-[35px] border-white/10" />
          <div className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
          <div className="relative w-full max-w-sm rounded-2xl border border-white/20 bg-white/10 p-6 shadow-xl backdrop-blur-xl">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-white">
                SEO Growth Strategy
              </span>
              <FiTrendingUp className="text-2xl text-green-300" />
            </div>
            <div className="mt-7 space-y-5">
              {focusAreas.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white">
                      <Icon />
                    </div>
                    <div>
                      <p className="font-bold text-white">{item.title}</p>
                      <p className="text-xs text-blue-100">{item.subtitle}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// =====================================
// MAIN PAGE
// =====================================

export default function SEOServiceBramptonPage() {
  return (
    <main className="overflow-hidden bg-white text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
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
              SEO Services · Brampton, Canada
            </div>
            <h1 className="mt-7 text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[58px]">
              SEO Services in Brampton –{" "}
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Top Rated
              </span>
            </h1>
            <h2 className="mt-5 text-xl font-bold text-blue-100 sm:text-2xl">
              Turn Online Visibility Into Sustainable Business Growth
            </h2>
            <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
              Digital Paaji provides results-driven SEO services in Brampton
              designed to improve search engine rankings, attract qualified
              organic traffic and generate meaningful business enquiries. Our
              customised SEO strategies combine advanced keyword research,
              technical optimisation, high-quality content, local SEO and AI
              search optimisation to strengthen your digital presence.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/contact/"
                className="inline-flex items-center gap-3 rounded-xl bg-blue-600 px-7 py-4 font-bold text-white shadow-lg shadow-blue-900/30 transition hover:-translate-y-1 hover:bg-blue-700"
              >
                Get Your Free SEO Quote
                <FiArrowUpRight />
              </Link>
              <Link
                href="#services"
                className="inline-flex items-center gap-3 rounded-xl border border-white/20 px-7 py-4 font-bold text-white transition hover:bg-white/10"
              >
                Explore SEO Services
                <FiArrowRight />
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-4 text-sm text-slate-300">
              {[
                "Local & Technical SEO",
                "Google Maps Optimisation",
                "AI Search Strategies",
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
                    Organic Search Growth
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    A strategy built around your business
                  </p>
                </div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/20 text-xl text-blue-300">
                  <FiTrendingUp />
                </div>
              </div>
              <div className="mt-6 rounded-2xl border border-white/10 bg-slate-900/70 p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-slate-400">SEO Strategy</p>
                    <p className="mt-1 text-lg font-bold text-white">
                      Built for Sustainable Growth
                    </p>
                  </div>
                  <span className="rounded-full bg-green-400/10 px-3 py-1 text-xs font-semibold text-green-300">
                    Organic SEO
                  </span>
                </div>
                <div className="mt-6 grid grid-cols-2 gap-3">
                  {[
                    {
                      title: "Keyword Strategy",
                      subtitle: "Relevant search terms",
                      icon: FiSearch,
                    },
                    {
                      title: "Technical SEO",
                      subtitle: "Healthy website structure",
                      icon: FiSettings,
                    },
                    {
                      title: "Local SEO",
                      subtitle: "Nearby customer discovery",
                      icon: FiMapPin,
                    },
                    {
                      title: "Content Strategy",
                      subtitle: "Useful search-led content",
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
                    Complete SEO Strategy
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    Research, optimisation and monitoring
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
                    Ethical SEO
                  </p>
                  <p className="text-xs text-slate-500">
                    Focused on long-term performance
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ConsultationSection />

      {/* INTRODUCTION */}
      <section className="py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <SectionHeading
              tag="Grow Your Business"
              title="Grow Your Business With Professional SEO Services in Brampton"
              description="Brampton's competitive business environment presents significant opportunities for businesses looking to expand their digital presence. However, having a website alone is not enough. Your business needs to be visible when potential customers actively search for your products or services."
            />
            <div className="mt-7 space-y-5 text-base leading-8 text-slate-600">
              <p>
                At Digital Paaji, we develop customised search engine
                optimization strategies based on your business objectives,
                target audience, industry competition and customer search
                behaviour.
              </p>
              <p>
                Whether you operate a local business, an eCommerce store or an
                established enterprise, our SEO services in Brampton help
                improve your visibility across Google Search, Google Maps and
                emerging AI-powered search platforms.
              </p>
              <p>
                Our approach prioritises relevant traffic, qualified leads and
                sustainable organic growth rather than simply chasing keyword
                rankings.
              </p>
            </div>
            <Link
              href="/contact/"
              className="mt-8 inline-flex items-center gap-3 rounded-xl bg-slate-950 px-6 py-4 font-bold text-white transition hover:bg-blue-700"
            >
              Discuss Your SEO Strategy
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
                  Our Brampton SEO Focus
                </h3>
                <p className="mt-2 text-slate-500">
                  Improve how potential customers find your business
                </p>
                <div className="mt-8 space-y-4">
                  {[
                    {
                      label: "Search Visibility",
                      value: "Google Search",
                      icon: FiSearch,
                    },
                    {
                      label: "Local Discovery",
                      value: "Google Maps",
                      icon: FiMapPin,
                    },
                    {
                      label: "Search Experience",
                      value: "AI Search Platforms",
                      icon: FiZap,
                    },
                    {
                      label: "Business Objective",
                      value: "Qualified Enquiries",
                      icon: FiTarget,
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

      {/* OUTCOMES */}
      <section className="bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            center
            tag="Our Brampton SEO Clients Get Results"
            title="Better Visibility. Qualified Traffic. Meaningful Growth."
            description="Our SEO strategies are focused on delivering measurable improvements that contribute to your business objectives."
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {outcomes.map((item, index) => (
              <div
                key={item}
                className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-xl text-blue-600">
                  <FiCheckCircle />
                </div>
                <div>
                  <span className="text-xs font-extrabold tracking-widest text-blue-600">
                    0{index + 1}
                  </span>
                  <h3 className="mt-1 font-bold text-slate-900">{item}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="scroll-mt-20 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
            <SectionHeading
              tag="Brampton SEO Services"
              title="Comprehensive SEO Solutions Designed Around Your Business"
              description="Explore our search engine optimisation services, from keyword research and technical improvements to local search and AI search optimisation."
            />
            <Link
              href="/contact/"
              className="inline-flex shrink-0 items-center gap-3 self-start rounded-xl border border-slate-200 px-6 py-3.5 font-bold text-slate-900 transition hover:border-blue-600 hover:text-blue-600 lg:self-end"
            >
              Discuss Your Project
              <FiArrowUpRight />
            </Link>
          </div>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.number}
                  className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold tracking-widest text-slate-400">
                      {service.number}
                    </span>
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl text-xl ${service.color}`}
                    >
                      <Icon />
                    </div>
                  </div>
                  <h3 className="mt-6 text-lg font-extrabold leading-snug text-slate-900">
                    {service.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-7 text-slate-600">
                    {service.description}
                  </p>
                  <Link
                    href="/contact/"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-blue-600 transition group-hover:gap-3"
                  >
                    Explore Service
                    <FiArrowRight />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-14 lg:grid-cols-2">
            <div>
              <SectionHeading
                tag="Why Choose Digital Paaji"
                title="Your Strategic Partner for Long-Term Organic Growth"
                description="We combine technical SEO, local search, content marketing and data-led optimisation to build a search strategy around your business."
              />
              <p className="mt-6 leading-8 text-slate-600">
                Choosing an SEO agency means choosing a team that understands
                your market, your customers and your business objectives. Our
                work is focused on sustainable optimisation and measurable
                campaign progress.
              </p>
              <Link
                href="/contact/"
                className="mt-9 inline-flex items-center gap-3 rounded-xl bg-blue-600 px-7 py-4 font-bold text-white transition hover:bg-blue-700"
              >
                Work With Us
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
            tag="Our SEO Process"
            title="A Strategic Roadmap to Organic Search Success"
            description="A structured SEO process helps us understand your website, identify opportunities, implement improvements and measure campaign performance."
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

      {/* INDUSTRIES */}
      <section className="bg-slate-950 py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <SectionHeading
              tag="Industries We Serve"
              title="SEO Services for Businesses Across Brampton"
              description="Digital Paaji offers industry-specific SEO strategies for businesses targeting customers across Brampton and the Greater Toronto Area."
            />
            <p className="mt-6 leading-8 text-slate-300">
              From Downtown Brampton and Bramalea to Mount Pleasant,
              Springdale, Castlemore and Heart Lake, we help businesses develop
              location-focused strategies that connect them with relevant local
              customers.
            </p>
            <Link
              href="/contact/"
              className="mt-8 inline-flex items-center gap-3 rounded-xl bg-blue-600 px-7 py-4 font-bold text-white transition hover:bg-blue-700"
            >
              Request Your SEO Consultation
              <FiArrowRight />
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {industries.map((industry, index) => (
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
      <section id="faq" className="scroll-mt-20 bg-slate-50 py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            center
            tag="Frequently Asked Questions"
            title="Frequently Asked Questions About SEO Services in Brampton"
            description="Find answers to common questions about SEO pricing, local search, campaign timelines and optimisation services."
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
                  <p className="leading-8 text-slate-600">{faq.answer}</p>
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
            Ready to Grow Your Business With SEO?
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
            Partner with Digital Paaji to strengthen your search visibility,
            reach more potential customers and build a sustainable digital
            presence. Let our SEO team develop a customised strategy aligned
            with your business goals in Brampton.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact/"
              className="inline-flex items-center gap-3 rounded-xl bg-blue-600 px-8 py-4 font-bold text-white transition hover:bg-blue-700"
            >
              Request Your Free SEO Consultation
              <FiArrowRight />
            </Link>
            <Link
              href="/contact/"
              className="inline-flex items-center gap-3 rounded-xl border border-white/20 px-8 py-4 font-bold text-white transition hover:bg-white/10"
            >
              Get in Touch
              <FiArrowUpRight />
            </Link>
          </div>
        </div>
      </section>

      {/* INTERNAL LINKS */}
      <section className="border-t border-slate-200 bg-white py-10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-8 gap-y-4 px-4 text-sm sm:px-6 lg:px-8">
          <Link
            href="/location/brampton-digital-marketing-agency/"
            className="font-medium text-slate-600 transition hover:text-blue-600"
          >
            Brampton Digital Marketing Agency
          </Link>
          <Link
            href="/web-development/"
            className="font-medium text-slate-600 transition hover:text-blue-600"
          >
            Website Development Services
          </Link>
          <Link
            href="/digital-marketing/"
            className="font-medium text-slate-600 transition hover:text-blue-600"
          >
            Digital Marketing Services
          </Link>
          <Link
            href="/work/"
            className="font-medium text-slate-600 transition hover:text-blue-600"
          >
            Explore Our Work
          </Link>
          <Link
            href="/contact/"
            className="font-medium text-slate-600 transition hover:text-blue-600"
          >
            Get a Free Consultation
          </Link>
        </div>
      </section>
    </main>
  );
}
