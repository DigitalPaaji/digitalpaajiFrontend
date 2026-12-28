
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
  FiRefreshCw,
  FiMapPin,
  FiGlobe,
  FiBarChart2,
  FiLayers,
  FiChevronDown,
  FiMessageCircle,
  FiFileText,
  FiAward,
  FiEye,
  FiMousePointer,
  FiDollarSign,
  FiFacebook,
  FiInstagram,
  FiLinkedin,
  FiCode,
  FiZap,
} from "react-icons/fi";

// =====================================
// SEO METADATA
// =====================================

const PAGE_URL =
  "https://digitalpaaji.com/location/ppc-services-in-brampton/";

const PAGE_TITLE =
  "PPC Services in Brampton | Digital Paaji PPC Experts";

const PAGE_DESCRIPTION =
  "Drive qualified leads and increase sales with PPC services in Brampton. Digital Paaji offers targeted paid advertising, campaign management and ROI optimisation.";

export const metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    "PPC services in Brampton",
    "PPC agency Brampton",
    "PPC management services Brampton",
    "paid advertising Brampton",
    "PPC company Brampton",
    "pay-per-click advertising Brampton",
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

// =====================================
// RESULTS
// =====================================

const outcomes = [
  "Increased qualified leads and enquiries",
  "Improved advertising conversion rates",
  "Reduced unnecessary advertising expenditure",
  "Better cost per acquisition (CPA)",
  "Improved return on ad spend (ROAS)",
  "Increased online sales opportunities",
  "Stronger visibility among target audiences",
];

// =====================================
// PPC SERVICES
// =====================================

const services = [
  {
    number: "01",
    title: "Google Ads Management",
    description:
      "Reach customers actively searching for your products and services through strategically managed Google Search, Display, Shopping and Performance Max campaigns.",
    icon: FiSearch,
    color: "bg-blue-50 text-blue-600",
  },
  {
    number: "02",
    title: "Microsoft Ads Management",
    description:
      "Expand your advertising reach through Microsoft Advertising campaigns, targeting relevant audiences across Bing and supported search partner networks.",
    icon: FiMonitor,
    color: "bg-purple-50 text-purple-600",
  },
  {
    number: "03",
    title: "Social Media Advertising",
    description:
      "Connect with potential customers through targeted paid advertising on Facebook, Instagram and LinkedIn. We develop audience-focused campaigns designed around brand awareness, lead generation and sales objectives.",
    icon: FiUsers,
    color: "bg-pink-50 text-pink-600",
  },
  {
    number: "04",
    title: "eCommerce PPC Management",
    description:
      "Increase product visibility and online sales opportunities through targeted Shopping campaigns, product feed optimisation, catalogue advertising and remarketing strategies.",
    icon: FiShoppingBag,
    color: "bg-green-50 text-green-600",
  },
  {
    number: "05",
    title: "Local PPC Advertising",
    description:
      "Reach potential customers within Brampton and surrounding service areas through geographically targeted advertisements, location-specific messaging and relevant commercial keywords.",
    icon: FiMapPin,
    color: "bg-orange-50 text-orange-600",
  },
  {
    number: "06",
    title: "Remarketing & Retargeting",
    description:
      "Reconnect with eligible audiences who have previously visited your website or interacted with your brand through strategically managed remarketing campaigns.",
    icon: FiRefreshCw,
    color: "bg-indigo-50 text-indigo-600",
  },
  {
    number: "07",
    title: "PPC Audits & Campaign Optimisation",
    description:
      "Identify weaknesses in existing advertising campaigns through comprehensive audits covering budget allocation, targeting, keyword performance, bidding strategies and conversion measurement.",
    icon: FiSettings,
    color: "bg-amber-50 text-amber-600",
  },
  {
    number: "08",
    title: "Landing Page Optimisation",
    description:
      "Improve your advertising conversion potential through relevant landing page content, compelling calls to action, streamlined enquiry forms and mobile-friendly user experiences.",
    icon: FiMousePointer,
    color: "bg-cyan-50 text-cyan-600",
  },
  {
    number: "09",
    title: "Conversion Tracking & Analytics",
    description:
      "Measure meaningful customer actions, including phone calls, form submissions, purchases and bookings, to understand campaign performance and make informed optimisation decisions.",
    icon: FiBarChart2,
    color: "bg-rose-50 text-rose-600",
  },
];

// =====================================
// WHY CHOOSE US
// =====================================

const reasons = [
  {
    title: "Customised PPC Strategies",
    description:
      "We develop advertising campaigns based on your business objectives, target audience, industry competition and budget rather than relying on generic campaign structures.",
    icon: FiTarget,
  },
  {
    title: "Advanced Keyword Research",
    description:
      "Our team identifies high-intent commercial keywords that connect your advertisements with potential customers actively searching for relevant products and services.",
    icon: FiSearch,
  },
  {
    title: "Intelligent Budget Allocation",
    description:
      "We continuously evaluate campaign performance to identify opportunities for allocating your advertising budget more efficiently.",
    icon: FiDollarSign,
  },
  {
    title: "Conversion-Focused Advertising",
    description:
      "Our advertising strategies prioritise meaningful customer actions, including qualified enquiries, appointments, purchases and phone calls.",
    icon: FiMousePointer,
  },
  {
    title: "Precise Audience Targeting",
    description:
      "We use relevant audience segments, demographic insights, geographic targeting and customer behaviour data to improve advertising relevance.",
    icon: FiUsers,
  },
  {
    title: "Continuous A/B Testing",
    description:
      "We test advertising copy, creative assets, landing pages and campaign configurations to identify opportunities for performance improvements.",
    icon: FiRefreshCw,
  },
  {
    title: "Transparent Performance Reporting",
    description:
      "Stay informed through comprehensive PPC reports covering advertising expenditure, clicks, conversions, cost per acquisition and campaign optimisation activities.",
    icon: FiFileText,
  },
  {
    title: "Integrated Digital Marketing Expertise",
    description:
      "Our PPC specialists work alongside SEO, website development and creative design teams to deliver a coordinated customer acquisition strategy.",
    icon: FiGlobe,
  },
];

// =====================================
// PPC PROCESS
// =====================================

const process = [
  {
    number: "01",
    title: "Business Discovery & Consultation",
    description:
      "We understand your business objectives, products, services, target audience and advertising budget.",
    icon: FiUsers,
  },
  {
    number: "02",
    title: "Market & Competitor Analysis",
    description:
      "Our team evaluates industry competition, advertising opportunities, customer search behaviour and competitor positioning.",
    icon: FiSearch,
  },
  {
    number: "03",
    title: "PPC Strategy Development",
    description:
      "We develop a customised advertising roadmap covering campaign structures, target keywords, audience segments, bidding strategies and conversion objectives.",
    icon: FiTarget,
  },
  {
    number: "04",
    title: "Campaign Creation & Launch",
    description:
      "We create compelling advertisements, configure conversion tracking, review landing pages and launch campaigns across selected advertising platforms.",
    icon: FiMousePointer,
  },
  {
    number: "05",
    title: "Performance Monitoring",
    description:
      "We monitor advertising expenditure, click-through rates, conversion performance, search terms and audience engagement to identify optimisation opportunities.",
    icon: FiBarChart2,
  },
  {
    number: "06",
    title: "Continuous Optimisation & Scaling",
    description:
      "We refine bidding strategies, eliminate irrelevant traffic, test advertising variations and scale effective campaigns where performance supports additional investment.",
    icon: FiTrendingUp,
  },
];

// =====================================
// INDUSTRIES
// =====================================

const industries = [
  "Real estate and property management",
  "Immigration consultants",
  "Automotive and car detailing businesses",
  "Dental and healthcare clinics",
  "Home improvement contractors",
  "Construction and renovation companies",
  "Retail and eCommerce stores",
  "Restaurants and hospitality businesses",
  "Logistics and transportation companies",
  "Education and professional service providers",
];

// =====================================
// FAQ
// =====================================

const faqs = [
  {
    question: "What are PPC services in Brampton?",
    answer:
      "PPC services involve creating, managing and optimising paid digital advertising campaigns to attract relevant website traffic, generate qualified leads and increase sales opportunities across search engines and social media platforms.",
  },
  {
    question: "How much do PPC services cost in Brampton?",
    answer:
      "PPC management costs depend on your advertising budget, industry competition, campaign complexity and marketing objectives. Digital Paaji provides customised proposals, with advertising expenditure generally separate from management fees.",
  },
  {
    question: "What is the difference between PPC and SEO?",
    answer:
      "PPC focuses on paid advertising placements that can generate traffic shortly after campaign launch, while SEO focuses on improving unpaid organic search visibility over time. Combining both strategies can support short-term customer acquisition and long-term business growth.",
  },
  {
    question: "Which PPC advertising platforms do you manage?",
    answer:
      "Our PPC services include Google Ads, Microsoft Ads, Facebook Ads, Instagram Ads, LinkedIn Ads and other relevant advertising platforms based on your business objectives.",
  },
  {
    question: "How quickly can PPC campaigns generate results?",
    answer:
      "PPC campaigns can start attracting traffic shortly after approval and launch. Conversion performance depends on factors such as budget, targeting, competition, landing page quality and campaign optimisation.",
  },
  {
    question: "Can PPC advertising help small businesses in Brampton?",
    answer:
      "Yes, PPC advertising allows small businesses to reach specific audiences, control advertising budgets and target potential customers within their preferred geographic service areas.",
  },
  {
    question: "How do you measure PPC campaign success?",
    answer:
      "We track relevant performance metrics, including click-through rate, cost per click, conversion rate, cost per acquisition, qualified leads and return on ad spend.",
  },
  {
    question: "Can you optimise my existing PPC campaigns?",
    answer:
      "Yes, we conduct detailed PPC audits to identify ineffective keywords, unnecessary advertising costs, tracking issues and opportunities to improve campaign performance.",
  },
  {
    question: "Do you provide PPC services for eCommerce websites?",
    answer:
      "Yes, we develop paid advertising campaigns for eCommerce businesses, including Shopify and WooCommerce stores, through Shopping Ads, Performance Max, catalogue advertising and remarketing strategies.",
  },
  {
    question:
      "Why choose Digital Paaji for PPC services in Brampton?",
    answer:
      "Digital Paaji combines advanced keyword research, strategic audience targeting, conversion tracking, continuous campaign optimisation and transparent reporting to deliver customised paid advertising solutions focused on measurable business growth.",
  },
];

// =====================================
// STRUCTURED DATA
// =====================================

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
          name: "PPC Services in Brampton",
          item: PAGE_URL,
        },
      ],
    },
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "PPC Services in Brampton",
      serviceType: "Pay-Per-Click Advertising and PPC Management",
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

// =====================================
// REUSABLE SECTION HEADING
// =====================================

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

// =====================================
// MAIN PAGE COMPONENT
// =====================================

export default function PPCServicesBramptonPage() {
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
              PPC Advertising Agency · Brampton, Canada
            </div>

            <h1 className="mt-7 text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[58px]">
              PPC Services in Brampton
            </h1>

            <h2 className="mt-5 text-xl font-bold text-blue-100 sm:text-2xl">
              Target Smarter. Convert Better. Grow Faster.
            </h2>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
              Digital Paaji provides performance-driven PPC services in
              Brampton to help businesses reach their ideal customers,
              generate qualified leads and maximise advertising efficiency.
              Our customised pay-per-click strategies combine Google Ads,
              Microsoft Ads, paid social advertising, advanced audience
              targeting and conversion tracking to support measurable
              business growth.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/contact/"
                className="inline-flex items-center gap-3 rounded-xl bg-blue-600 px-7 py-4 font-bold text-white shadow-lg shadow-blue-900/30 transition hover:-translate-y-1 hover:bg-blue-700"
              >
                Get Your Free PPC Consultation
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
                "Targeted Paid Advertising",
                "Campaign Management",
                "ROI Optimisation",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <FiCheckCircle className="text-green-400" />
                  {item}
                </div>
              ))}
            </div>
          </div>

          {/* HERO VISUAL */}
          <div className="relative">
            <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-blue-600/30 to-purple-600/30 blur-2xl" />

            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.07] p-5 shadow-2xl backdrop-blur-xl sm:p-7">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div>
                  <p className="text-sm font-semibold text-white">
                    PPC Campaign Dashboard
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    Multi-platform advertising strategy
                  </p>
                </div>

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/20 text-xl text-blue-300">
                  <FiTarget />
                </div>
              </div>

              <div className="mt-6 rounded-2xl border border-white/10 bg-slate-900/70 p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-slate-400">
                      Advertising Strategy
                    </p>
                    <p className="mt-1 text-lg font-bold text-white">
                      Performance-Driven PPC
                    </p>
                  </div>

                  <span className="rounded-full bg-green-400/10 px-3 py-1 text-xs font-semibold text-green-300">
                    Optimisation
                  </span>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  {[
                    {
                      title: "Search Ads",
                      subtitle: "Commercial search intent",
                      icon: FiSearch,
                    },
                    {
                      title: "Social Ads",
                      subtitle: "Audience engagement",
                      icon: FiUsers,
                    },
                    {
                      title: "Retargeting",
                      subtitle: "Reconnect with visitors",
                      icon: FiRefreshCw,
                    },
                    {
                      title: "Analytics",
                      subtitle: "Measure conversions",
                      icon: FiBarChart2,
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
                  <FiTrendingUp />
                </div>

                <div>
                  <p className="text-sm font-bold text-white">
                    Measurable Advertising Performance
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    Track leads, conversions and campaign costs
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
              tag="Grow Your Business"
              title="Grow Your Business With Professional PPC Services in Brampton"
              description="In today's competitive digital marketplace, businesses need advertising strategies that deliver meaningful results rather than simply generating clicks and impressions."
            />

            <div className="mt-7 space-y-5 text-base leading-8 text-slate-600">
              <p>
                At Digital Paaji, we develop targeted PPC campaigns based
                on customer behaviour, commercial search intent, industry
                competition and business objectives. Our approach prioritises
                reaching potential customers at the right stage of their
                purchasing journey.
              </p>

              <p>
                Whether you are a local service provider, an eCommerce
                retailer or an established enterprise, our PPC management
                services in Brampton are tailored to your advertising goals
                and budget.
              </p>

              <p>
                Through continuous campaign monitoring, strategic bidding
                and conversion-focused optimisation, we help businesses
                improve advertising efficiency and create sustainable
                growth opportunities.
              </p>
            </div>

            <Link
              href="/contact/"
              className="mt-8 inline-flex items-center gap-3 rounded-xl bg-slate-950 px-6 py-4 font-bold text-white transition hover:bg-blue-700"
            >
              Discuss Your PPC Goals
              <FiArrowRight />
            </Link>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-blue-100 to-purple-100 blur-xl" />

            <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-7 shadow-xl sm:p-9">
              <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-blue-50 blur-2xl" />

              <div className="relative">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-2xl text-blue-600">
                  <FiBarChart2 />
                </div>

                <h3 className="mt-6 text-2xl font-extrabold text-slate-900">
                  A Complete PPC Advertising Strategy
                </h3>

                <p className="mt-2 text-slate-500">
                  Key elements of effective paid advertising management
                </p>

                <div className="mt-8 space-y-4">
                  {[
                    {
                      label: "Keyword Research",
                      value: "Commercial Intent",
                      icon: FiSearch,
                    },
                    {
                      label: "Campaign Management",
                      value: "Strategic Bidding",
                      icon: FiTarget,
                    },
                    {
                      label: "Audience Strategy",
                      value: "Relevant Targeting",
                      icon: FiUsers,
                    },
                    {
                      label: "Performance Measurement",
                      value: "Conversion Tracking",
                      icon: FiBarChart2,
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
            title="Our Brampton PPC Clients Get Results"
            description="Strategic advertising. Qualified leads. Measurable performance. Our PPC management strategies are designed to support meaningful business outcomes through ongoing monitoring and optimisation."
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
            tag="Our PPC Services"
            title="Brampton PPC Management Services"
            description="Comprehensive paid advertising solutions for your business. We manage search, social, eCommerce and local advertising campaigns with a focus on relevant traffic and measurable customer actions."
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
                title="Why Choose Digital Paaji for PPC Services in Brampton?"
                description="A performance-focused approach to paid advertising. We combine campaign strategy, audience insights and conversion measurement to manage advertising around your business objectives."
              />

              <p className="mt-6 leading-8 text-slate-600">
                From advanced keyword research and audience targeting to
                ongoing optimisation and transparent reporting, our PPC
                management approach is designed around your advertising
                requirements and customer acquisition goals.
              </p>

              <Link
                href="/contact/"
                className="mt-9 inline-flex items-center gap-3 rounded-xl bg-blue-600 px-7 py-4 font-bold text-white transition hover:bg-blue-700"
              >
                Talk to Our PPC Experts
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
            title="Our PPC Management Process"
            description="A strategic roadmap to paid advertising success. We take your campaigns from business discovery and market research through campaign launch, performance monitoring and continuous optimisation."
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
              title="PPC Services for Businesses Across Brampton"
              description="Digital Paaji provides customised paid advertising solutions for businesses across a wide range of industries."
            />

            <p className="mt-6 leading-8 text-slate-300">
              From Downtown Brampton and Bramalea to Castlemore, Springdale,
              Mount Pleasant and Heart Lake, our targeted PPC campaigns help
              businesses connect with potential customers throughout
              Brampton and the Greater Toronto Area.
            </p>

            <Link
              href="/contact/"
              className="mt-8 inline-flex items-center gap-3 rounded-xl bg-blue-600 px-7 py-4 font-bold text-white transition hover:bg-blue-700"
            >
              Get Your Free PPC Consultation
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
      <section id="faq" className="scroll-mt-20 bg-slate-50 py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            center
            tag="Frequently Asked Questions"
            title="Frequently Asked Questions About PPC Services in Brampton"
            description="Find answers to common questions about PPC management, advertising costs, platforms, campaign optimisation and performance measurement."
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
            Let's Grow Your Business
          </span>

          <h2 className="mt-7 text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
            Maximise Your Advertising Potential With Digital Paaji
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
            Turn your advertising investment into meaningful business
            opportunities with professional PPC services in Brampton. Our
            specialists develop customised paid advertising strategies
            designed to reach the right customers, improve conversion
            opportunities and support sustainable business growth.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact/"
              className="inline-flex items-center gap-3 rounded-xl bg-blue-600 px-8 py-4 font-bold text-white transition hover:bg-blue-700"
            >
              Get Your Free PPC Audit
              <FiArrowRight />
            </Link>

            <Link
              href="/contact/"
              className="inline-flex items-center gap-3 rounded-xl border border-white/20 px-8 py-4 font-bold text-white transition hover:bg-white/10"
            >
              Talk to Our PPC Experts
              <FiArrowUpRight />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
