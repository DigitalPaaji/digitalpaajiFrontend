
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
  FiEye,
  FiPlayCircle,
  FiMousePointer,
  FiDollarSign,
} from "react-icons/fi";

// =====================================
// SEO METADATA
// =====================================

const PAGE_URL =
  "https://digitalpaaji.com/location/google-ads-agency-in-brampton/";

const PAGE_TITLE =
  "Google Ads Agency in Brampton | PPC Experts – Digital Paaji";

const PAGE_DESCRIPTION =
  "Grow your business with Digital Paaji, a Google Ads agency serving Brampton. Get targeted PPC campaigns, qualified leads and conversion-focused advertising.";

export const metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    "Google Ads agency in Brampton",
    "Google Ads services in Brampton",
    "PPC agency Brampton",
    "PPC management Brampton",
    "Google Ads experts Brampton",
    "Google advertising company Brampton",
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
// PAGE CONTENT
// =====================================

const outcomes = [
  "Increased qualified lead generation",
  "Improved conversion rates",
  "Reduced unnecessary advertising expenditure",
  "Better audience targeting",
  "Improved return on ad spend (ROAS)",
  "Increased online sales opportunities",
  "Greater visibility for high-intent searches",
];

const services = [
  {
    number: "01",
    title: "Google Search Ads",
    description:
      "Connect with potential customers actively searching for your products or services on Google. We develop keyword-focused Search campaigns with compelling ad copy, relevant landing pages and strategic bidding.",
    icon: FiSearch,
    color: "bg-blue-50 text-blue-600",
  },
  {
    number: "02",
    title: "Google Display Ads",
    description:
      "Increase brand awareness and reach relevant audiences through visually engaging advertisements across suitable websites, applications and Google's advertising network.",
    icon: FiMonitor,
    color: "bg-purple-50 text-purple-600",
  },
  {
    number: "03",
    title: "Google Shopping Ads",
    description:
      "Showcase your products to customers searching for similar items online. Our Shopping campaign strategies focus on product feed optimisation, campaign segmentation and advertising performance.",
    icon: FiShoppingBag,
    color: "bg-pink-50 text-pink-600",
  },
  {
    number: "04",
    title: "Performance Max Campaigns",
    description:
      "Expand your advertising reach across Google's available channels through Performance Max campaigns supported by quality creative assets, audience signals, conversion tracking and continuous optimisation.",
    icon: FiTrendingUp,
    color: "bg-green-50 text-green-600",
  },
  {
    number: "05",
    title: "YouTube Advertising",
    description:
      "Reach potential customers through targeted video advertising campaigns. We develop audience-focused YouTube advertising strategies to strengthen brand awareness and generate customer engagement.",
    icon: FiPlayCircle,
    color: "bg-red-50 text-red-600",
  },
  {
    number: "06",
    title: "Remarketing Campaigns",
    description:
      "Reconnect with eligible website visitors who have previously interacted with your business. Our remarketing strategies aim to encourage returning visits, enquiries and purchasing decisions.",
    icon: FiRefreshCw,
    color: "bg-indigo-50 text-indigo-600",
  },
  {
    number: "07",
    title: "Local Google Ads Campaigns",
    description:
      "Reach customers within Brampton and your preferred service areas through geographically targeted campaigns, relevant local search terms and location-focused advertising strategies.",
    icon: FiMapPin,
    color: "bg-orange-50 text-orange-600",
  },
  {
    number: "08",
    title: "Conversion Tracking & Analytics",
    description:
      "Understand which advertising activities generate valuable business outcomes. We configure relevant conversion tracking for calls, form submissions, purchases and other measurable customer actions.",
    icon: FiBarChart2,
    color: "bg-cyan-50 text-cyan-600",
  },
  {
    number: "09",
    title: "Google Ads Audit & Optimisation",
    description:
      "Identify opportunities to improve existing campaign performance through detailed analysis of search terms, bidding strategies, negative keywords, landing pages, conversion tracking and budget allocation.",
    icon: FiSettings,
    color: "bg-amber-50 text-amber-600",
  },
];

const reasons = [
  {
    title: "Customised PPC Strategies",
    description:
      "Every business has different advertising requirements. We develop customised campaigns aligned with your target audience, industry, budget and business objectives.",
    icon: FiTarget,
  },
  {
    title: "High-Intent Keyword Targeting",
    description:
      "We prioritise commercially relevant search terms that reflect genuine customer interest in your products or services.",
    icon: FiSearch,
  },
  {
    title: "Strategic Budget Management",
    description:
      "Our team continuously evaluates campaign expenditure and performance to identify opportunities to reduce unnecessary spending and allocate advertising budgets more effectively.",
    icon: FiDollarSign,
  },
  {
    title: "Conversion-Focused Ad Copy",
    description:
      "We create compelling advertisements supported by relevant messaging, clear calls to action and meaningful value propositions.",
    icon: FiFileText,
  },
  {
    title: "Advanced Audience Targeting",
    description:
      "Our campaigns incorporate appropriate geographic targeting, audience segmentation, customer behaviour insights and remarketing strategies.",
    icon: FiUsers,
  },
  {
    title: "Data-Driven Campaign Optimisation",
    description:
      "We analyse metrics such as cost per click, conversion rate, cost per acquisition and return on ad spend to inform campaign improvements.",
    icon: FiBarChart2,
  },
  {
    title: "Transparent Performance Reporting",
    description:
      "Stay informed through detailed campaign reports covering advertising expenditure, clicks, conversions, lead generation and ongoing optimisation activities.",
    icon: FiEye,
  },
  {
    title: "Integrated SEO & PPC Expertise",
    description:
      "We combine Google Ads management with SEO, landing page optimisation and digital marketing expertise to support a comprehensive customer acquisition strategy.",
    icon: FiGlobe,
  },
];

const process = [
  {
    number: "01",
    title: "Business Discovery & Consultation",
    description:
      "We understand your business objectives, target audience, service areas, advertising budget and customer acquisition requirements.",
    icon: FiUsers,
  },
  {
    number: "02",
    title: "Keyword & Competitor Research",
    description:
      "Our team identifies commercially relevant keywords, competitor advertising strategies and opportunities to improve your market visibility.",
    icon: FiSearch,
  },
  {
    number: "03",
    title: "Campaign Strategy & Development",
    description:
      "We develop structured campaigns with relevant ad groups, targeted keywords, compelling ad copy, appropriate bidding strategies and advertising assets.",
    icon: FiLayers,
  },
  {
    number: "04",
    title: "Conversion Tracking & Campaign Launch",
    description:
      "We configure relevant performance measurement tools, review campaign settings and launch your advertising campaigns.",
    icon: FiMousePointer,
  },
  {
    number: "05",
    title: "Continuous Performance Monitoring",
    description:
      "We monitor search terms, advertising costs, conversions, audience behaviour and campaign performance to identify optimisation opportunities.",
    icon: FiBarChart2,
  },
  {
    number: "06",
    title: "Optimisation & Growth",
    description:
      "We refine bidding strategies, update negative keywords, test advertisements and adjust budget allocation based on measurable campaign performance.",
    icon: FiTrendingUp,
  },
];

const industries = [
  "Real estate and property management",
  "Immigration consultants",
  "Automotive and car detailing businesses",
  "Healthcare and dental clinics",
  "Home improvement contractors",
  "Painting and renovation companies",
  "Retail and eCommerce businesses",
  "Restaurants and hospitality",
  "Logistics and transportation companies",
  "Education and professional service providers",
];

const faqs = [
  {
    question: "What does a Google Ads agency in Brampton do?",
    answer:
      "A Google Ads agency develops, manages and optimises paid advertising campaigns to help businesses reach relevant audiences, generate qualified leads and increase online sales opportunities.",
  },
  {
    question: "How much do Google Ads services cost in Brampton?",
    answer:
      "Google Ads management costs depend on your advertising budget, industry competition, campaign complexity and business objectives. Digital Paaji provides customised management proposals based on your requirements. Advertising expenditure is generally separate from management fees.",
  },
  {
    question: "How quickly can Google Ads generate leads?",
    answer:
      "Google Ads can begin attracting relevant traffic shortly after campaigns are approved and launched. Lead generation depends on keyword competition, budget, targeting, landing page quality and campaign optimisation.",
  },
  {
    question: "Can Google Ads help my local business in Brampton?",
    answer:
      "Yes, geographically targeted Google Ads campaigns can help local businesses reach customers searching for relevant products and services within Brampton and surrounding service areas.",
  },
  {
    question: "Does Digital Paaji manage existing Google Ads campaigns?",
    answer:
      "Yes, we offer Google Ads audits and ongoing campaign management to identify wasted advertising expenditure, improve targeting and strengthen conversion performance.",
  },
  {
    question: "How do you reduce wasted Google Ads expenditure?",
    answer:
      "We use relevant negative keywords, search term analysis, geographic targeting, bidding adjustments and conversion data to identify and reduce unnecessary advertising costs.",
  },
  {
    question: "Do you offer Google Ads for eCommerce businesses?",
    answer:
      "Yes, we develop Google Shopping, Search, Performance Max and remarketing campaigns tailored to eCommerce businesses, including Shopify and WooCommerce stores.",
  },
  {
    question: "What is the difference between SEO and Google Ads?",
    answer:
      "SEO focuses on improving unpaid organic search visibility over time, while Google Ads allows businesses to compete for paid advertising placements. Combining both strategies can support immediate visibility and sustainable organic growth.",
  },
  {
    question: "Will I receive Google Ads performance reports?",
    answer:
      "Yes, our reporting covers relevant performance metrics, including advertising expenditure, clicks, impressions, conversions, cost per conversion and completed optimisation activities.",
  },
  {
    question:
      "Why choose Digital Paaji as your Google Ads agency in Brampton?",
    answer:
      "Digital Paaji combines strategic keyword research, precise audience targeting, conversion tracking, landing page optimisation and continuous campaign management to deliver advertising solutions focused on measurable business outcomes.",
  },
];

// =====================================
// STRUCTURED DATA / JSON-LD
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
          name: "Google Ads Agency in Brampton",
          item: PAGE_URL,
        },
      ],
    },
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "Google Ads Services in Brampton",
      serviceType: "Google Ads Management and PPC Advertising",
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

export default function GoogleAdsAgencyBramptonPage() {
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
              Google Ads Agency · Brampton, Canada
            </div>

            <h1 className="mt-7 text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[58px]">
              Google Ads Agency in Brampton
            </h1>

            <h2 className="mt-5 text-xl font-bold text-blue-100 sm:text-2xl">
              Reach the Right Customers. Generate Quality Leads. Maximise
              Your ROI.
            </h2>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
              Digital Paaji is a performance-driven Google Ads agency
              serving Brampton, helping businesses connect with potential
              customers through strategically managed paid advertising
              campaigns. From Google Search Ads and Shopping Ads to
              Performance Max and remarketing campaigns, we develop
              customised advertising strategies focused on qualified
              traffic, conversions and measurable business growth.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/contact/"
                className="inline-flex items-center gap-3 rounded-xl bg-blue-600 px-7 py-4 font-bold text-white shadow-lg shadow-blue-900/30 transition hover:-translate-y-1 hover:bg-blue-700"
              >
                Get Your Free Google Ads Consultation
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
                "Targeted PPC Campaigns",
                "Conversion Tracking",
                "Performance Optimisation",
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
                    Google Ads Campaigns
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    Strategy, targeting and optimisation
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
                      Performance-Focused PPC
                    </p>
                  </div>

                  <span className="rounded-full bg-green-400/10 px-3 py-1 text-xs font-semibold text-green-300">
                    Optimised
                  </span>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  {[
                    {
                      title: "Search Ads",
                      subtitle: "High-intent searches",
                      icon: FiSearch,
                    },
                    {
                      title: "Shopping Ads",
                      subtitle: "Product visibility",
                      icon: FiShoppingBag,
                    },
                    {
                      title: "Remarketing",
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
                    Measurable Campaign Performance
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    Track clicks, leads and conversions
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
              title="Accelerate Your Business Growth With Google Ads Services in Brampton"
              description="In Brampton's competitive business environment, reaching potential customers at the moment they are searching for your products or services can create significant growth opportunities."
            />

            <div className="mt-7 space-y-5 text-base leading-8 text-slate-600">
              <p>
                At Digital Paaji, we develop targeted Google Ads campaigns
                based on your business objectives, customer search behaviour,
                industry competition and advertising budget.
              </p>

              <p>
                Our approach goes beyond generating impressions and clicks.
                We focus on commercial-intent keywords, relevant audience
                targeting, compelling ad creatives and conversion-focused
                landing pages to help you make the most of your advertising
                investment.
              </p>

              <p>
                Whether you operate a local service business, an eCommerce
                store or an established enterprise, our Google Ads services
                in Brampton are designed to support your customer acquisition
                and revenue objectives.
              </p>
            </div>

            <Link
              href="/contact/"
              className="mt-8 inline-flex items-center gap-3 rounded-xl bg-slate-950 px-6 py-4 font-bold text-white transition hover:bg-blue-700"
            >
              Discuss Your Advertising Goals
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
                  Important elements of effective campaign management
                </p>

                <div className="mt-8 space-y-4">
                  {[
                    {
                      label: "Keyword Strategy",
                      value: "High-Intent Targeting",
                      icon: FiSearch,
                    },
                    {
                      label: "Campaign Management",
                      value: "Strategic Bidding",
                      icon: FiTarget,
                    },
                    {
                      label: "Performance Measurement",
                      value: "Conversion Tracking",
                      icon: FiBarChart2,
                    },
                    {
                      label: "Campaign Improvement",
                      value: "Ongoing Optimisation",
                      icon: FiTrendingUp,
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
            title="Our Brampton Google Ads Clients Get Results"
            description="Smarter advertising. Better conversions. Measurable growth. Our Google Ads management strategies focus on improving advertising performance through continuous monitoring and strategic optimisation."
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
            title="Brampton Google Ads Management Services"
            description="Comprehensive PPC advertising solutions for your business. We develop targeted campaigns designed to connect your business with relevant audiences and measurable customer actions."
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
                title="Why Choose Digital Paaji as Your Google Ads Agency in Brampton?"
                description="Performance marketing built around your business objectives. We combine PPC strategy, audience insights and conversion measurement to manage campaigns with a clear focus on business outcomes."
              />

              <p className="mt-6 leading-8 text-slate-600">
                From keyword selection and campaign setup to ongoing
                optimisation and transparent reporting, our Google Ads
                management approach is built around your advertising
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
            title="Our Google Ads Management Process"
            description="A strategic approach to paid advertising success. Our structured process takes your campaigns from initial research and planning through launch, monitoring and continuous improvement."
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
              title="Google Ads Services for Businesses Across Brampton"
              description="Digital Paaji provides customised Google Ads management services for businesses across multiple industries."
            />

            <p className="mt-6 leading-8 text-slate-300">
              Whether your business serves Downtown Brampton, Bramalea,
              Springdale, Castlemore, Mount Pleasant or Heart Lake, we
              develop geographically targeted advertising campaigns to
              help you reach relevant customers across Brampton and the
              Greater Toronto Area.
            </p>

            <Link
              href="/contact/"
              className="mt-8 inline-flex items-center gap-3 rounded-xl bg-blue-600 px-7 py-4 font-bold text-white transition hover:bg-blue-700"
            >
              Get Your Free Google Ads Consultation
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
            title="Frequently Asked Questions About Google Ads Services in Brampton"
            description="Find answers to common questions about PPC campaign management, advertising costs, lead generation, optimisation and reporting."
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
            Turn Your Advertising Budget Into Business Opportunities
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
            Partner with Digital Paaji, a performance-focused Google Ads
            agency serving Brampton. Let our PPC specialists develop a
            customised advertising strategy that reaches your ideal
            customers, generates qualified enquiries and supports
            sustainable business growth.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact/"
              className="inline-flex items-center gap-3 rounded-xl bg-blue-600 px-8 py-4 font-bold text-white transition hover:bg-blue-700"
            >
              Get Your Free Google Ads Audit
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
