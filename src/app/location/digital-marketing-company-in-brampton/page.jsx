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
  FiCode,
  FiAward,
  FiPenTool,
  FiCamera,
} from "react-icons/fi";

// SEO metadata
const PAGE_URL =
  "https://digitalpaaji.com/location/digital-marketing-company-in-brampton/";
const PAGE_TITLE =
  "Digital Marketing Company in Brampton - 5-Star Rated";
const PAGE_DESCRIPTION =
  "Grow your business with Digital Paaji, a digital marketing company in Brampton offering SEO, Google Ads, social media marketing and website development.";

export const metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    "Digital marketing company in Brampton",
    "Digital marketing services in Brampton",
    "online marketing company Brampton",
    "digital marketing experts Brampton",
    "internet marketing Brampton",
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

const outcomes = [
  "Increased brand awareness and online visibility",
  "Improved organic search rankings",
  "Higher-quality website traffic",
  "Stronger social media engagement",
  "Increased lead generation opportunities",
  "Improved marketing return on investment",
];

const services = [
  {
    number: "01",
    title: "Search Engine Optimization (SEO)",
    description:
      "Improve your organic visibility with customised SEO strategies. Our services include keyword research, on-page SEO, technical optimisation, content development and ethical link building to attract relevant website traffic.",
    icon: FiSearch,
    color: "bg-blue-50 text-blue-600",
  },
  {
    number: "02",
    title: "Pay-Per-Click Advertising (PPC)",
    description:
      "Reach potential customers through strategically managed Google Ads campaigns. We focus on keyword targeting, compelling advertisements, conversion tracking and campaign optimisation to maximise your advertising efficiency.",
    icon: FiTarget,
    color: "bg-purple-50 text-purple-600",
  },
  {
    number: "03",
    title: "Social Media Marketing",
    description:
      "Build meaningful relationships with your audience through Facebook, Instagram, LinkedIn and other relevant platforms. We create engaging content and audience-focused campaigns that strengthen your brand presence.",
    icon: FiUsers,
    color: "bg-pink-50 text-pink-600",
  },
  {
    number: "04",
    title: "Local SEO & Google Maps Optimisation",
    description:
      "Connect with customers actively searching for businesses in Brampton. We optimise your Google Business Profile, local citations and location-specific website content to improve local search visibility.",
    icon: FiMapPin,
    color: "bg-green-50 text-green-600",
  },
  {
    number: "05",
    title: "Website Design & Development",
    description:
      "Create a powerful first impression with professionally designed, mobile-responsive and SEO-friendly websites. Our websites combine modern design, user experience and conversion-focused functionality.",
    icon: FiMonitor,
    color: "bg-indigo-50 text-indigo-600",
  },
  {
    number: "06",
    title: "eCommerce Marketing",
    description:
      "Expand your online store's reach through strategic eCommerce SEO, paid advertising, product optimisation and remarketing campaigns tailored to Shopify and WooCommerce businesses.",
    icon: FiShoppingBag,
    color: "bg-rose-50 text-rose-600",
  },
  {
    number: "07",
    title: "Content Marketing",
    description:
      "Establish your brand as a trusted industry resource with engaging blogs, informative service pages, video content and educational resources that address your customers' needs.",
    icon: FiFileText,
    color: "bg-cyan-50 text-cyan-600",
  },
  {
    number: "08",
    title: "Graphic Design & Branding",
    description:
      "Build a distinctive and consistent brand identity through professional graphic design, logos, promotional creatives, advertising materials and social media visuals.",
    icon: FiPenTool,
    color: "bg-orange-50 text-orange-600",
  },
  {
    number: "09",
    title: "AI Search Optimisation (GEO & AEO)",
    description:
      "Strengthen your brand's discoverability across emerging AI-powered search experiences through entity optimisation, structured content, Generative Engine Optimisation and Answer Engine Optimisation.",
    icon: FiZap,
    color: "bg-amber-50 text-amber-600",
  },
];

const reasons = [
  {
    title: "Customised Marketing Solutions",
    description:
      "We understand that every business has unique requirements. Our marketing strategies are tailored to your industry, objectives, target audience and available budget.",
    icon: FiLayers,
  },
  {
    title: "Experienced Marketing Professionals",
    description:
      "Our multidisciplinary team combines expertise in SEO, paid advertising, content creation, graphic design and website development to deliver integrated marketing solutions.",
    icon: FiUsers,
  },
  {
    title: "Data-Driven Decision Making",
    description:
      "We use performance analytics, competitor research and customer behaviour insights to identify growth opportunities and continuously improve campaign effectiveness.",
    icon: FiBarChart2,
  },
  {
    title: "Transparent Communication",
    description:
      "Stay informed about your marketing progress through regular updates, performance reports and clear communication about campaign activities and priorities.",
    icon: FiMessageCircle,
  },
  {
    title: "Revenue-Focused Strategies",
    description:
      "We focus on meaningful business outcomes rather than vanity metrics. Our marketing campaigns are designed to attract relevant audiences and create more conversion opportunities.",
    icon: FiTrendingUp,
  },
  {
    title: "Integrated Digital Marketing Approach",
    description:
      "By combining SEO, paid advertising, social media and website optimisation, we create a consistent digital strategy that supports your business across multiple customer touchpoints.",
    icon: FiGlobe,
  },
  {
    title: "AI-Ready Marketing Solutions",
    description:
      "Our strategies incorporate emerging AI search trends and innovative marketing technologies to help your business remain competitive in an evolving digital environment.",
    icon: FiZap,
  },
  {
    title: "Long-Term Business Partnerships",
    description:
      "We believe in building lasting relationships through consistent performance, collaborative planning and continuous marketing improvements.",
    icon: FiAward,
  },
];

const process = [
  {
    number: "01",
    title: "Business Discovery",
    description:
      "We understand your business model, target audience, marketing objectives and existing digital presence.",
    icon: FiUsers,
  },
  {
    number: "02",
    title: "Market & Competitor Research",
    description:
      "We analyse industry trends, competitor strategies and customer behaviour to identify valuable marketing opportunities.",
    icon: FiSearch,
  },
  {
    number: "03",
    title: "Customised Strategy Development",
    description:
      "Our team develops a comprehensive marketing roadmap aligned with your business objectives and budget.",
    icon: FiTarget,
  },
  {
    number: "04",
    title: "Campaign Implementation",
    description:
      "We execute your marketing strategy across relevant channels, including SEO, Google Ads, social media and content marketing.",
    icon: FiSettings,
  },
  {
    number: "05",
    title: "Performance Tracking",
    description:
      "We monitor website traffic, keyword rankings, advertising performance, audience engagement and lead generation.",
    icon: FiBarChart2,
  },
  {
    number: "06",
    title: "Continuous Improvement",
    description:
      "We refine campaigns using performance insights to improve marketing efficiency and support long-term business growth.",
    icon: FiRefreshCw,
  },
];

const industries = [
  "Real estate agencies",
  "Immigration consultants",
  "Automotive businesses",
  "Healthcare and dental clinics",
  "Restaurants and hospitality businesses",
  "Retail and eCommerce stores",
  "Construction companies",
  "Home improvement businesses",
  "Education and training institutes",
  "Professional service providers",
];

const faqs = [
  {
    question: "What does a digital marketing company in Brampton do?",
    answer:
      "A digital marketing company helps businesses increase their online visibility, attract potential customers and improve conversion opportunities through SEO, paid advertising, social media marketing, website development and content marketing.",
  },
  {
    question: "How much does digital marketing cost in Brampton?",
    answer:
      "Digital marketing costs depend on your business objectives, industry competition, advertising budget and the services required. Digital Paaji offers customised marketing proposals based on your specific requirements.",
  },
  {
    question: "Why should I hire a digital marketing company in Brampton?",
    answer:
      "Working with a professional digital marketing company helps you access specialised expertise, implement effective marketing strategies, monitor performance and focus on operating your business while your digital presence is professionally managed.",
  },
  {
    question: "Does Digital Paaji offer SEO services in Brampton?",
    answer:
      "Yes, we provide comprehensive SEO services, including local SEO, technical SEO, on-page optimisation, content marketing, keyword research and ethical link building.",
  },
  {
    question: "Can you manage Google Ads campaigns for Brampton businesses?",
    answer:
      "Yes, we develop and manage Google Ads campaigns focused on relevant audience targeting, conversion opportunities, budget efficiency and continuous performance optimisation.",
  },
  {
    question: "Do you provide digital marketing services for small businesses?",
    answer:
      "Yes, our marketing solutions are suitable for startups, small businesses, medium-sized companies and established enterprises. We customise strategies according to your objectives and budget.",
  },
  {
    question: "How long does digital marketing take to show results?",
    answer:
      "Paid advertising can start attracting traffic shortly after campaign launch, while SEO and organic marketing typically require several months to build momentum. Results depend on competition, budget and strategy.",
  },
  {
    question: "Do you offer social media marketing services in Brampton?",
    answer:
      "Yes, we offer social media management, creative content development, paid social advertising and audience engagement strategies across relevant social media platforms.",
  },
  {
    question: "Can Digital Paaji help my business appear in AI search results?",
    answer:
      "Our AI search optimisation strategies focus on improving content clarity, structured information, brand authority and entity relevance to support discoverability across AI-powered search platforms.",
  },
  {
    question: "What makes Digital Paaji different from other digital marketing companies?",
    answer:
      "Digital Paaji combines strategic planning, creative expertise, technical knowledge and data-driven optimisation. Our integrated approach focuses on sustainable growth, transparent communication and measurable business outcomes.",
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
          name: "Digital Marketing Company in Brampton",
          item: PAGE_URL,
        },
      ],
    },
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "Digital Marketing Services in Brampton",
      serviceType: "Digital Marketing",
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

export default function DigitalMarketingBramptonPage() {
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
              Digital Marketing · Brampton, Canada
            </div>
            <h1 className="mt-7 text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[58px]">
              Digital Marketing Company in Brampton{" "}
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                - Top Rated
              </span>
            </h1>
            <h2 className="mt-5 text-xl font-bold text-blue-100 sm:text-2xl">
              Smart Digital Strategies. Measurable Business Growth.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
              Digital Paaji is a results-driven digital marketing company
              serving businesses in Brampton, helping them strengthen their
              online presence, reach their ideal customers and generate
              qualified leads. From SEO and Google Ads to social media
              marketing and website development, we create integrated digital
              strategies focused on sustainable business growth.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/contact/"
                className="inline-flex items-center gap-3 rounded-xl bg-blue-600 px-7 py-4 font-bold text-white shadow-lg shadow-blue-900/30 transition hover:-translate-y-1 hover:bg-blue-700"
              >
                Get Your Free Proposal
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
                "SEO & Google Ads",
                "Social Media Marketing",
                "Website Development",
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
                    Integrated Digital Growth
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
                    <p className="text-xs text-slate-400">Marketing Strategy</p>
                    <p className="mt-1 text-lg font-bold text-white">
                      Built for Business Growth
                    </p>
                  </div>
                  <span className="rounded-full bg-green-400/10 px-3 py-1 text-xs font-semibold text-green-300">
                    Multi-channel
                  </span>
                </div>
                <div className="mt-6 grid grid-cols-2 gap-3">
                  {[
                    { title: "SEO", subtitle: "Organic visibility", icon: FiSearch },
                    { title: "Google Ads", subtitle: "Paid campaigns", icon: FiTarget },
                    { title: "Social Media", subtitle: "Audience engagement", icon: FiUsers },
                    { title: "Web Development", subtitle: "Conversion-ready websites", icon: FiMonitor },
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
                    Measurable Marketing
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    Strategy, execution and optimisation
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
                    Data-Driven Strategy
                  </p>
                  <p className="text-xs text-slate-500">
                    Focused on business outcomes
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
              title="Accelerate Your Business Growth With Digital Marketing Services in Brampton"
              description="In today's competitive digital marketplace, businesses need more than an attractive website or an active social media presence. They need a comprehensive marketing strategy that connects them with the right audience at the right time."
            />
            <div className="mt-7 space-y-5 text-base leading-8 text-slate-600">
              <p>
                Digital Paaji helps businesses in Brampton establish a strong
                digital presence through customised marketing campaigns,
                creative content and data-driven advertising strategies.
              </p>
              <p>
                Whether you are a startup, local service provider, established
                company or eCommerce business, we develop marketing solutions
                aligned with your business objectives, industry and customer
                behaviour.
              </p>
              <p>
                As a digital marketing company serving Brampton, our focus is
                on turning online visibility into meaningful engagement,
                qualified enquiries and revenue opportunities.
              </p>
            </div>
            <Link
              href="/contact/"
              className="mt-8 inline-flex items-center gap-3 rounded-xl bg-slate-950 px-6 py-4 font-bold text-white transition hover:bg-blue-700"
            >
              Discuss Your Marketing Strategy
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
                  Our Brampton Marketing Focus
                </h3>
                <p className="mt-2 text-slate-500">
                  Connect with customers across key digital channels
                </p>
                <div className="mt-8 space-y-4">
                  {[
                    { label: "Organic Visibility", value: "Search Engines", icon: FiSearch },
                    { label: "Paid Reach", value: "Google Ads", icon: FiTarget },
                    { label: "Audience Engagement", value: "Social Platforms", icon: FiUsers },
                    { label: "Business Objective", value: "Qualified Leads", icon: FiTrendingUp },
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
            title="Our Brampton Digital Marketing Clients Get Results"
            description="Transforming digital opportunities into business growth. Our integrated digital marketing strategies focus on delivering measurable improvements across multiple online channels."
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
                <p className="font-semibold leading-7 text-slate-800">{item}</p>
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
            title="Brampton Digital Marketing Services"
            description="Comprehensive digital solutions for your business. We bring essential marketing channels together under a strategy aligned with your goals."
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
                    <div className={`flex h-12 w-12 items-center justify-center rounded-xl text-xl ${service.color}`}>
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
                title="Why Choose Digital Paaji as Your Digital Marketing Company in Brampton?"
                description="Your growth is our priority. We bring strategy, creative execution and performance measurement together to support your business goals."
              />
              <p className="mt-6 leading-8 text-slate-600">
                Our multidisciplinary team works across SEO, paid advertising,
                social media, content, design and website development. We
                coordinate these channels to create a consistent digital
                experience for your customers.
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
            tag="Our Process"
            title="Our Digital Marketing Process"
            description="A structured approach to online success, from understanding your business to measuring performance and continuously improving campaigns."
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
              title="Digital Marketing Services for Businesses Across Brampton"
              description="Digital Paaji provides industry-specific digital marketing solutions for businesses targeting customers in Brampton and the Greater Toronto Area."
            />
            <p className="mt-6 leading-8 text-slate-300">
              Whether your business serves Downtown Brampton, Bramalea,
              Springdale, Castlemore, Heart Lake or Mount Pleasant, we develop
              targeted marketing strategies to help you connect with your ideal
              customers.
            </p>
            <Link
              href="/contact/"
              className="mt-8 inline-flex items-center gap-3 rounded-xl bg-blue-600 px-7 py-4 font-bold text-white transition hover:bg-blue-700"
            >
              Get Your Free Proposal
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
            title="Frequently Asked Questions About Digital Marketing in Brampton"
            description="Answers to common questions about digital marketing services, pricing, campaign timelines and business growth."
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
            Ready to Transform Your Digital Presence?
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
            Partner with Digital Paaji, a growth-focused digital marketing
            company serving Brampton. Let us develop a customised marketing
            strategy that strengthens your brand, attracts qualified customers
            and supports your long-term business objectives.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact/"
              className="inline-flex items-center gap-3 rounded-xl bg-blue-600 px-8 py-4 font-bold text-white transition hover:bg-blue-700"
            >
              Get Your Free Digital Marketing Consultation
              <FiArrowRight />
            </Link>
            <Link
              href="/contact/"
              className="inline-flex items-center gap-3 rounded-xl border border-white/20 px-8 py-4 font-bold text-white transition hover:bg-white/10"
            >
              Contact Us
              <FiArrowUpRight />
            </Link>
          </div>
        </div>
      </section>

      {/* RELATED PAGES */}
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
