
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
  FiGlobe,
  FiMonitor,
  FiShare2,
  FiBarChart2,
  FiMessageCircle,
  FiStar,
  FiAward,
  FiZap,
  FiMapPin,
  FiChevronDown,
  FiCheck,
} from "react-icons/fi";
 
const PAGE_URL = "https://digitalpaaji.com/location/brampton-digital-marketing-agency/";
 
const PAGE_TITLE = "Brampton Digital Marketing Agency - Get Free Quote | Top Rated";

const PAGE_DESCRIPTION = "Digital Paaji is a leading brampton digital marketing agency, offering expert SEO, social media, branding, and web design services to help your business grow.";

export const  metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,

  keywords: [
    "Brampton digital marketing agency",
    "Digital marketing services in Brampton",
    "SEO company Brampton",
    "Brampton SEO services",
    "Google Ads Brampton",
    "Social media marketing Brampton",
    "Web development Brampton",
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

// ===============================
// STRUCTURED DATA / JSON-LD
// ===============================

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
        "@id": "https://digitalpaaji.com/#business",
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
          name: "Brampton Digital Marketing Agency",
          item: PAGE_URL,
        },
      ],
    },

    {
      "@type": "ProfessionalService",
      "@id": "https://digitalpaaji.com/#business",
      name: "Digital Paaji",
      url: "https://digitalpaaji.com/",
      logo: "https://digitalpaaji.com/Images/logo2.webp",
      telephone: "+91 86996 40752",
      email: "hello@digitalpaaji.com",
      priceRange: "$$",

      address: {
        "@type": "PostalAddress",
        addressLocality: "Brampton",
        addressRegion: "ON",
        addressCountry: "CA",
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
      ],

      makesOffer: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Search Engine Optimization (SEO)",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Google Ads Management",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Social Media Marketing",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Web Development",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "AI SEO",
          },
        },
      ],

      sameAs: [
        "https://share.google/j1msqCRajRIe54HZZ",
        "https://www.facebook.com/digital.paajii/",
        "https://in.linkedin.com/company/digital-paaji2",
      ],
    },

    {
      "@type": "FAQPage",
      "@id": `${PAGE_URL}#faq`,

      mainEntity: [
        {
          "@type": "Question",
          name: "What does a digital marketing agency in Brampton do?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "A digital marketing agency in Brampton helps local businesses get more customers online. At Digital Paaji this includes SEO, Google Ads, social media marketing, web development and AI SEO, all planned around your business goals.",
          },
        },
        {
          "@type": "Question",
          name: "How much does digital marketing cost in Brampton?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The cost depends on your goals, the services you need and how competitive your industry is. Digital Paaji gives a clear quote after a free consultation, so you know what you are paying for before you start.",
          },
        },
        {
          "@type": "Question",
          name: "How long does SEO take to work for a Brampton business?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Most businesses start to see early improvements in a few months, with stronger results over 6 to 12 months. Timing depends on your website, your competition and how consistently the work is done.",
          },
        },
        {
          "@type": "Question",
          name: "Do you offer Google Ads management in Brampton?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Digital Paaji sets up, manages and improves Google Ads campaigns for Brampton businesses, including keyword research, ad writing, budget control and monthly reporting.",
          },
        },
        {
          "@type": "Question",
          name: "Which businesses do you work with in Brampton?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We work with local service businesses, shops, restaurants, clinics, trades and other small and medium businesses in Brampton and the surrounding Peel Region.",
          },
        },
        {
          "@type": "Question",
          name: "How do I get started with Digital Paaji?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Contact us for a free consultation. We review your website and goals, suggest a plan, and share a clear quote before any work begins.",
          },
        },
      ],
    },
  ],
};

// ===============================
// SERVICES
// ===============================

const services = [
  {
    title: "Search Engine Optimization",
    short: "SEO",
    description:
      "Improve your Google rankings, increase organic traffic and reach customers actively searching for your services.",
    href: "/search-engine-optimization/",
    icon: FiSearch,
    color: "bg-blue-50 text-blue-600",
  },
  {
    title: "Website Design & Development",
    short: "Web Development",
    description:
      "Get a professional, responsive and conversion-focused website that builds trust and turns visitors into customers.",
    href: "/web-development/",
    icon: FiMonitor,
    color: "bg-purple-50 text-purple-600",
  },
  {
    title: "Social Media Marketing",
    short: "Social Media",
    description:
      "Build brand awareness, engage your audience and generate more enquiries through strategic social media campaigns.",
    href: "/social-media-marketing/",
    icon: FiShare2,
    color: "bg-pink-50 text-pink-600",
  },
  {
    title: "Google Ads & PPC",
    short: "Paid Advertising",
    description:
      "Reach your target audience through targeted advertising campaigns designed to generate qualified leads.",
    href: "/google-ads/",
    icon: FiTarget,
    color: "bg-orange-50 text-orange-600",
  },
  {
    title: "Content Marketing",
    short: "Content",
    description:
      "Create valuable content that attracts potential customers, strengthens brand authority and supports SEO growth.",
    href: "/content-marketing/",
    icon: FiGlobe,
    color: "bg-green-50 text-green-600",
  },
  {
    title: "AI SEO & GEO",
    short: "AI SEO",
    description:
      "Improve your brand discoverability across AI-powered search platforms and generative search experiences.",
    href: "/ai-seo/",
    icon: FiZap,
    color: "bg-indigo-50 text-indigo-600",
  },
  {
    title: "Conversion Rate Optimization",
    short: "CRO",
    description:
      "Improve landing pages, user experience and conversion journeys to turn more website visitors into customers.",
    href: "/conversion-rate-optimization/",
    icon: FiTrendingUp,
    color: "bg-cyan-50 text-cyan-600",
  },
  {
    title: "Local SEO",
    short: "Local Search",
    description:
      "Improve your visibility in Google Maps and local search results to connect with nearby customers.",
    href: "/local-seo/",
    icon: FiMapPin,
    color: "bg-rose-50 text-rose-600",
  },
];

// ===============================
// BENEFITS
// ===============================

const benefits = [
  {
    number: "01",
    title: "Increased Online Visibility",
    description:
      "Help more potential customers discover your business through search engines and digital platforms.",
    icon: FiTrendingUp,
  },
  {
    number: "02",
    title: "Quality Lead Generation",
    description:
      "Connect with relevant audiences who are actively interested in your products and services.",
    icon: FiUsers,
  },
  {
    number: "03",
    title: "Higher ROI",
    description:
      "Make informed marketing decisions using campaign tracking, performance data and continuous optimization.",
    icon: FiBarChart2,
  },
];

// ===============================
// TESTIMONIALS
// ===============================

const testimonials = [
  {
    quote:
      "Digital Paaji helped our Brampton business improve its Google rankings and attract more qualified leads through SEO and digital marketing.",
    name: "Harpreet S.",
    location: "Brampton, ON",
  },
  {
    quote:
      "Their Google Ads and social media marketing strategies helped us reach more customers and increase enquiries within our budget.",
    name: "Maninder K.",
    location: "Brampton, ON",
  },
  {
    quote:
      "Professional, responsive and results-driven. Digital Paaji helped strengthen our online presence and generate consistent business enquiries.",
    name: "Gurjit B.",
    location: "Brampton, ON",
  },
];

// ===============================
// FAQ
// ===============================

const faqs = [
  {
    question:
      "Why should I choose Digital Paaji as my Brampton digital marketing agency?",
    answer:
      "Digital Paaji combines local market insights, data-driven strategies and creative marketing to help businesses improve online visibility, generate qualified leads and increase revenue. We develop personalised strategies based on your business goals, industry and budget.",
  },
  {
    question:
      "What digital marketing services in Brampton does Digital Paaji offer?",
    answer:
      "Our digital marketing services in Brampton include search engine optimization (SEO), Google Ads, social media marketing, website development, content marketing, local SEO, AI SEO and conversion rate optimization (CRO).",
  },
  {
    question: "How much do digital marketing services cost in Brampton?",
    answer:
      "The cost depends on your business objectives, industry competition, marketing channels and campaign requirements. Digital Paaji offers customised digital marketing packages based on your budget and growth goals.",
  },
  {
    question: "How long does digital marketing take to show results?",
    answer:
      "Paid advertising campaigns can start generating traffic and enquiries within days, while SEO typically takes three to six months to show meaningful improvements. Results vary depending on your industry, competition and existing online presence.",
  },
  {
    question: "Can Digital Paaji help my business rank higher on Google?",
    answer:
      "Yes, our SEO strategies include keyword research, technical SEO, on-page optimization, content creation and link building to improve your Google rankings and attract relevant organic traffic.",
  },
  {
    question: "Does Digital Paaji provide local SEO services in Brampton?",
    answer:
      "Yes, we help local businesses improve their visibility on Google Maps and local search results through Google Business Profile optimization, location-based keywords, local citations and targeted content strategies.",
  },
  {
    question:
      "How can digital marketing help my Brampton business generate more leads?",
    answer:
      "We combine SEO, targeted Google Ads, social media advertising and conversion-focused landing pages to reach potential customers who are actively searching for your products or services.",
  },
  {
    question:
      "Do you provide digital marketing services for small businesses in Brampton?",
    answer:
      "Yes, Digital Paaji works with startups, small businesses and established companies. Our marketing strategies are tailored to your available resources, target audience and business growth objectives.",
  },
  {
    question: "How does Digital Paaji measure digital marketing success?",
    answer:
      "We track key performance indicators such as website traffic, keyword rankings, conversion rates, qualified leads, cost per acquisition and return on ad spend (ROAS). These insights help us refine campaigns and improve performance.",
  },
  {
    question:
      "Does Digital Paaji offer AI SEO and Generative Engine Optimization (GEO)?",
    answer:
      "Yes, our Brampton digital marketing agency offers AI SEO and Generative Engine Optimization (GEO) services designed to improve brand discoverability across AI-powered search platforms such as ChatGPT, Google AI Overviews, Gemini and Perplexity.",
  },
];

// ===============================
// REUSABLE SECTION HEADING
// ===============================

function SectionHeading({
  tag,
  title,
  description,
  center = false,
}) {
  return (
    <div
      className={`max-w-3xl ${
        center ? "mx-auto text-center" : ""
      }`}
    >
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

// ===============================
// CONSULTATION SECTION
// ===============================

function ConsultationSection() {
  return (
    <section className="relative z-10 mx-auto -mt-8 max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="grid overflow-hidden rounded-3xl bg-slate-950 shadow-2xl md:grid-cols-2">
        <div className="p-7 sm:p-10 lg:p-12">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#cc5f4d]">
            Let's work together
          </span>

          <h2 className="mt-4 text-2xl font-extrabold leading-tight text-white sm:text-3xl">
            Ready to Grow Your Business in Brampton?
          </h2>

          <p className="mt-4 leading-7 text-slate-300">
            Get a customised digital marketing strategy designed around
            your business goals, target audience and budget.
          </p>

          <Link
            href="/contact/"
            className="mt-7 inline-flex items-center gap-3 rounded-xl bg-blue-600 px-6 py-3.5 font-bold text-white transition hover:bg-blue-700"
          >
            Get Free Consultation
            <FiArrowRight />
          </Link>
        </div>

        <div className="relative flex min-h-[250px] items-center justify-center overflow-hidden bg-gradient-to-br from-blue-700 via-indigo-700 to-purple-800 p-8">
          <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full border-[35px] border-white/10" />
          <div className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-white/10 blur-2xl" />

          <div className="relative w-full max-w-sm rounded-2xl border border-white/20 bg-white/10 p-6 shadow-xl backdrop-blur-xl">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-white">
                Growth Strategy
              </span>
              <FiTrendingUp className="text-2xl text-green-300" />
            </div>

            <div className="mt-7 space-y-5">
              {[
                ["Online Visibility", "SEO & Local Search"],
                ["Lead Generation", "Google Ads & Social Media"],
                ["Business Growth", "Conversion Optimization"],
              ].map(([title, subtitle]) => (
                <div key={title} className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white">
                    <FiCheck />
                  </div>
                  <div>
                    <p className="font-bold text-white">{title}</p>
                    <p className="text-xs text-blue-100">{subtitle}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ===============================
// MAIN PAGE
// ===============================

export default function BramptonDigitalMarketingPage() {
  return (
    <main className="overflow-hidden bg-white text-slate-900">

      {/* JSON-LD SCHEMA */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-slate-950">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(37,99,235,0.30),_transparent_55%)]" />
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-600/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-2 lg:px-8">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#cc5f4d]/30 bg-blue-500/10 px-4 py-2 text-sm font-semibold text-blue-300">
              <FiMapPin />
              Digital Marketing Agency · Brampton, Canada
            </div>

            <h1 className="mt-7 text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[58px]">
              Brampton Digital Marketing Agency That{" "}
              <span className="text-[#cc5f4d]">
                Drives Business Growth
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
              Digital Paaji is a results-driven digital marketing company
              in Brampton, helping businesses expand their online
              presence, attract qualified leads and increase revenue
              through cost-effective, data-driven digital marketing
              strategies.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact/"
                className="inline-flex items-center gap-3 rounded-xl bg-blue-600 px-7 py-4 font-bold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-1 hover:bg-blue-700"
              >
                Get Free Proposal
                <FiArrowRight />
              </Link>

              <Link
                href="#services"
                className="inline-flex items-center gap-3 rounded-xl border border-white/20 px-7 py-4 font-bold text-white transition hover:bg-white/10"
              >
                Explore Services
                <FiArrowUpRight />
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4 border-t border-white/10 pt-7 text-sm text-slate-300">
              <span className="flex items-center gap-2">
                <FiCheckCircle className="text-green-400" />
                Data-driven strategies
              </span>
              <span className="flex items-center gap-2">
                <FiCheckCircle className="text-green-400" />
                Business-focused marketing
              </span>
            </div>
          </div>

          {/* HERO VISUAL */}
          <div className="relative mx-auto w-full max-w-lg">
            <div className="absolute inset-0 rounded-[40px] bg-blue-500/20 blur-3xl" />

            <div className="relative rounded-[32px] border border-white/10 bg-white/5 p-5 shadow-2xl backdrop-blur-xl sm:p-7">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div>
                  <p className="text-sm font-bold text-white">
                    Digital Growth
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    Your business growth strategy
                  </p>
                </div>
                <div className="rounded-xl bg-blue-500/20 p-3 text-xl text-[#cc5f4d]">
                  <FiBarChart2 />
                </div>
              </div>

              <div className="mt-7 grid grid-cols-2 gap-4">
                <div className="rounded-2xl bg-blue-500/15 p-5">
                  <FiSearch className="text-2xl text-[#cc5f4d]" />
                  <h3 className="mt-4 font-bold text-white">SEO</h3>
                  <p className="mt-1 text-xs text-slate-300">
                    Organic visibility
                  </p>
                </div>

                <div className="rounded-2xl bg-purple-500/15 p-5">
                  <FiTarget className="text-2xl text-purple-400" />
                  <h3 className="mt-4 font-bold text-white">PPC Ads</h3>
                  <p className="mt-1 text-xs text-slate-300">
                    Targeted campaigns
                  </p>
                </div>

                <div className="rounded-2xl bg-pink-500/15 p-5">
                  <FiShare2 className="text-2xl text-pink-400" />
                  <h3 className="mt-4 font-bold text-white">Social Media</h3>
                  <p className="mt-1 text-xs text-slate-300">
                    Brand engagement
                  </p>
                </div>

                <div className="rounded-2xl bg-green-500/15 p-5">
                  <FiTrendingUp className="text-2xl text-green-400" />
                  <h3 className="mt-4 font-bold text-white">Growth</h3>
                  <p className="mt-1 text-xs text-slate-300">
                    Business performance
                  </p>
                </div>
              </div>

              <div className="mt-5 rounded-2xl border border-white/10 bg-slate-900/80 p-5">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-white">
                    Marketing Strategy
                  </span>
                  <span className="text-xs text-green-400">
                    Goal focused
                  </span>
                </div>

                <div className="mt-5 flex h-16 items-end gap-2">
                  {[30, 45, 38, 60, 50, 72, 85, 65, 95, 100].map(
                    (height, index) => (
                      <div
                        key={index}
                        className="flex-1 rounded-t-md bg-gradient-to-t from-blue-700 to-cyan-400"
                        style={{ height: `${height}%` }}
                      />
                    )
                  )}
                </div>
              </div>
            </div>

            <div className="absolute -bottom-6 -left-5 hidden items-center gap-3 rounded-2xl border border-white/10 bg-slate-800 p-4 shadow-xl sm:flex">
              <div className="rounded-xl bg-green-500/20 p-3 text-green-400">
                <FiCheckCircle />
              </div>
              <div>
                <p className="text-sm font-bold text-white">
                  Growth Focused
                </p>
                <p className="text-xs text-slate-400">
                  Measurable marketing
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONSULTATION */}
      <ConsultationSection />

      {/* INTRODUCTION */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <SectionHeading
              tag="Digital Marketing in Brampton"
              title="Helping Brampton Businesses Grow in a Competitive Digital World"
              description="Brampton is one of Canada's fastest-growing and most culturally diverse cities. From a small community of just 500 residents in 1853, the city grew to a population of 656,480 in 2021."
            />

            <p className="mt-6 leading-8 text-slate-600">
              Beyond its multicultural community, Brampton boasts a
              thriving business environment with more than 90,000
              businesses across various industries, including
              manufacturing, retail and wholesale trade.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              To succeed in an increasingly competitive marketplace,
              businesses need effective digital marketing services in
              Brampton that deliver measurable results.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              At Digital Paaji, we develop customised marketing
              strategies designed to strengthen your brand visibility,
              outperform competitors and turn potential customers into
              loyal clients.
            </p>

            <Link
              href="/contact/"
              className="mt-7 inline-flex items-center gap-2 font-bold text-blue-700 hover:gap-4"
            >
              Discuss Your Business Goals <FiArrowRight />
            </Link>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-[32px] bg-blue-100/70 blur-xl" />

            <div className="relative rounded-[28px] border border-slate-100 bg-gradient-to-br from-slate-50 to-blue-50 p-7 sm:p-10">
              <div className="rounded-2xl bg-white p-6 shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="rounded-xl bg-blue-100 p-4 text-2xl text-blue-700">
                    <FiGlobe />
                  </div>
                  <div>
                    <h3 className="text-xl font-extrabold">
                      Brampton Business Landscape
                    </h3>
                    <p className="mt-1 text-sm text-slate-500">
                      A growing local business market
                    </p>
                  </div>
                </div>

                <div className="mt-8 grid grid-cols-2 gap-4">
                  <div className="rounded-xl bg-slate-50 p-5">
                    <p className="text-3xl font-extrabold text-blue-700">
                      656K+
                    </p>
                    <p className="mt-2 text-sm text-slate-500">
                      Population (2021)
                    </p>
                  </div>

                  <div className="rounded-xl bg-slate-50 p-5">
                    <p className="text-3xl font-extrabold text-blue-700">
                      90K+
                    </p>
                    <p className="mt-2 text-sm text-slate-500">
                      Businesses
                    </p>
                  </div>
                </div>

                <div className="mt-5 rounded-xl bg-blue-700 p-5 text-white">
                  <p className="font-bold">
                    Stand Out in Brampton's Competitive Market
                  </p>
                  <p className="mt-2 text-sm leading-6 text-blue-100">
                    Build your digital presence with strategies
                    focused on visibility, customer acquisition and
                    business growth.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="bg-slate-50 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            tag="Business Growth"
            title="Our Brampton Digital Marketing Delivers Real Results"
            description="Our digital marketing approach focuses on outcomes that matter to your business. We combine the right channels, strategies and optimization to help you grow."
            center
          />

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {benefits.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.number}
                  className="group rounded-3xl border border-slate-200 bg-white p-8 transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-2xl text-blue-700 transition group-hover:bg-blue-600 group-hover:text-white">
                      <Icon />
                    </div>
                    <span className="text-4xl font-black text-slate-100">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="mt-7 text-xl font-extrabold">
                    {item.title}
                  </h3>

                  <p className="mt-4 leading-7 text-slate-600">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="scroll-mt-20 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            tag="Our Expertise"
            title="Explore Our Brampton Digital Marketing Services"
            description="Our comprehensive digital marketing services help Brampton businesses build a strong online presence, attract relevant audiences and improve conversions."
            center
          />

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <Link
                  href={service.href}
                  key={service.title}
                  className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl"
                >
                  <div className="flex items-center justify-between">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl text-2xl ${service.color}`}
                    >
                      <Icon />
                    </div>

                    <FiArrowUpRight className="text-xl text-slate-300 transition group-hover:text-blue-600" />
                  </div>

                  <h3 className="mt-6 text-lg font-extrabold text-slate-900">
                    {service.title}
                  </h3>

                  <p className="mt-3 flex-1 text-sm leading-7 text-slate-600">
                    {service.description}
                  </p>

                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-blue-700">
                    Explore Service <FiArrowRight />
                  </span>
                </Link>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/contact/"
              className="inline-flex items-center gap-3 rounded-xl bg-slate-950 px-8 py-4 font-bold text-white transition hover:bg-blue-700"
            >
              Find the Right Marketing Strategy
              <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              tag="Client Experiences"
              title="What Our Clients Say About Digital Marketing"
              description="Discover how businesses describe their experience working with Digital Paaji."
            />

            <div className="flex items-center gap-2 text-sm font-semibold text-amber-400">
              {[1, 2, 3, 4, 5].map((star) => (
                <FiStar key={star} className="fill-amber-400" />
              ))}
              <span className="ml-2 text-slate-400">
                Client feedback
              </span>
            </div>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {testimonials.map((item) => (
              <div
                key={item.name}
                className="rounded-3xl border border-slate-200 bg-white p-7 transition hover:shadow-lg"
              >
                <div className="flex gap-1 text-amber-400">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <FiStar key={star} className="fill-current" />
                  ))}
                </div>

                <div className="mt-7 text-4xl font-black text-[#cc5f4d]">
                  "
                </div>

                <p className="min-h-32 leading-8 text-slate-700">
                  {item.quote}
                </p>

                <div className="mt-8 border-t border-slate-100 pt-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 font-bold text-white">
                      {item.name.charAt(0)}
                    </div>

                    <div>
                      <p className="font-bold text-slate-900">
                        {item.name}
                      </p>
                      <p className="mt-1 flex items-center gap-1 text-xs text-slate-400">
                        <FiMapPin /> {item.location}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <SectionHeading
              tag="Why Digital Paaji"
              title="Why Choose Digital Paaji for Brampton Digital Marketing Services?"
              description="We combine data-driven strategies, creative marketing and industry expertise to help Brampton businesses increase online visibility, attract qualified leads and achieve measurable business growth."
            />

            <div className="mt-9 space-y-5">
              {[
                {
                  title: "Customised Marketing Strategies",
                  desc: "Campaigns designed around your business goals, industry and target audience.",
                },
                {
                  title: "Data-Driven Decisions",
                  desc: "Performance tracking and campaign optimization based on meaningful metrics.",
                },
                {
                  title: "Complete Digital Marketing Solutions",
                  desc: "SEO, PPC, social media, website development and AI SEO under one roof.",
                },
                {
                  title: "Focus on Business Growth",
                  desc: "Strategies focused on improving visibility, enquiries and conversions.",
                },
              ].map((item) => (
                <div key={item.title} className="flex gap-4">
                  <div className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-700">
                    <FiCheck />
                  </div>

                  <div>
                    <h3 className="font-extrabold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative rounded-[32px] bg-gradient-to-br from-blue-700 via-indigo-700 to-purple-800 p-8 text-white sm:p-12">
            <div className="absolute right-8 top-8 text-5xl text-white/10">
              <FiAward />
            </div>

            <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-200">
              Digital Paaji
            </span>

            <h3 className="mt-7 text-3xl font-extrabold leading-tight sm:text-4xl">
              A Smarter Approach to Digital Marketing
            </h3>

            <p className="mt-5 leading-8 text-blue-100">
              Your business deserves more than random marketing
              activities. Build a structured digital presence with
              strategies that support your long-term business goals.
            </p>

            <div className="mt-10 space-y-4">
              {[
                "Strategic planning",
                "Audience-focused campaigns",
                "Performance measurement",
                "Continuous optimization",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <FiCheckCircle className="shrink-0 text-green-300" />
                  <span className="font-semibold">{item}</span>
                </div>
              ))}
            </div>

            <Link
              href="/contact/"
              className="mt-10 inline-flex items-center gap-3 rounded-xl bg-white px-7 py-4 font-bold text-blue-800 transition hover:bg-blue-50"
            >
              Work With Us <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* FREE PROPOSAL CTA */}
      <section className="px-4 pb-20 sm:px-6 sm:pb-28 lg:px-8">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[32px] bg-blue-700 px-7 py-14 text-center sm:px-14 sm:py-20">
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full border-[40px] border-white/10" />
          <div className="absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-blue-500 blur-3xl" />

          <div className="relative mx-auto max-w-3xl">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 text-3xl text-white">
              <FiMessageCircle />
            </div>

            <h2 className="mt-7 text-3xl font-extrabold text-white sm:text-5xl">
              Get Your Free Digital Marketing Services Proposal
            </h2>

            <p className="mx-auto mt-6 max-w-2xl leading-8 text-blue-100">
              Tell us about your business, your marketing challenges
              and your goals. Our team can help you explore a
              customised digital marketing strategy.
            </p>

            <Link
              href="/contact/"
              className="mt-9 inline-flex items-center gap-3 rounded-xl bg-white px-8 py-4 font-extrabold text-blue-800 shadow-xl transition hover:-translate-y-1 hover:bg-blue-50"
            >
              Get Free Proposal <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-slate-50 py-20 sm:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            tag="Frequently Asked Questions"
            title="Frequently Asked Questions About Digital Marketing in Brampton"
            description="Find answers to common questions about digital marketing services, SEO, advertising and business growth in Brampton."
            center
          />

          <div className="mt-12 space-y-4">
            {faqs.map((faq, index) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-slate-200 bg-white p-5 transition open:border-blue-200 open:shadow-md sm:p-6"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-bold text-slate-900 [&::-webkit-details-marker]:hidden">
                  <span className="flex gap-3 leading-7">
                    <span className="text-blue-600">
                      {String(index + 1).padStart(2, "0")}.
                    </span>
                    {faq.question}
                  </span>

                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition group-open:rotate-180 group-open:bg-blue-100 group-open:text-blue-700">
                    <FiChevronDown />
                  </span>
                </summary>

                <div className="mt-5 border-t border-slate-100 pt-5 text-sm leading-8 text-slate-600">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>

          <div className="mt-12 rounded-2xl border border-blue-100 bg-blue-50 p-7 text-center">
            <h3 className="text-xl font-extrabold text-slate-900">
              Still Have Questions?
            </h3>

            <p className="mt-3 text-sm leading-7 text-slate-600">
              Contact Digital Paaji to discuss your digital marketing
              requirements.
            </p>

            <Link
              href="/contact/"
              className="mt-5 inline-flex items-center gap-2 font-bold text-blue-700 hover:underline"
            >
              Contact Our Team <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
