import Link from "next/link";
import {
  FiArrowRight,
  FiBarChart2,
  FiCheckCircle,
  FiChevronDown,
  FiClipboard,
  FiCompass,
  FiGlobe,
  FiMapPin,
  FiSearch,
  FiSettings,
  FiTrendingUp,
  FiUsers,
} from "react-icons/fi";

export const metadata = {
  title: "SEO Company in Brampton | Digital Paaji SEO Experts",
  description:
    "Partner with Digital Paaji, an SEO company serving Brampton. Improve Google rankings, organic traffic and leads with customised SEO and AI search strategies.",
  keywords: [
    "SEO company in Brampton",
    "SEO agency in Brampton",
    "Brampton SEO company",
    "SEO experts in Brampton",
    "professional SEO company Brampton",
    "search engine optimization company Brampton",
  ],
  alternates: {
    canonical: "https://digitalpaaji.com/location/seo-company-in-brampton/",
  },
  openGraph: {
    title: "SEO Company in Brampton | Digital Paaji SEO Experts",
    description:
      "Improve Google rankings, organic traffic and leads with customised SEO and AI search strategies from Digital Paaji.",
    url: "https://digitalpaaji.com/location/seo-company-in-brampton/",
    siteName: "Digital Paaji",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SEO Company in Brampton | Digital Paaji SEO Experts",
    description:
      "Custom SEO, local search and AI search optimisation strategies for Brampton businesses.",
  },
};

const services = [
  {
    icon: FiClipboard,
    title: "SEO Audit & Competitor Analysis",
    description:
      "We conduct comprehensive website audits to identify technical issues, content gaps, keyword opportunities and competitive advantages. These insights help us prioritise activities that can deliver meaningful SEO improvements.",
  },
  {
    icon: FiSearch,
    title: "Strategic Keyword Research",
    description:
      "Our team identifies commercially relevant keywords based on search intent, competition and conversion potential. We develop structured keyword strategies to connect your website with the right audience.",
  },
  {
    icon: FiTrendingUp,
    title: "On-Page Search Engine Optimisation",
    description:
      "We optimise website content, metadata, heading structures, internal links and image attributes to improve topical relevance, search engine understanding and user experience.",
  },
  {
    icon: FiSettings,
    title: "Advanced Technical SEO",
    description:
      "Our technical SEO specialists address indexing issues, crawlability, website architecture, page speed, mobile usability, canonical tags and structured data to strengthen your website's technical foundation.",
  },
  {
    icon: FiMapPin,
    title: "Local SEO & Google Maps Marketing",
    description:
      "Improve your visibility among customers searching for businesses in Brampton. We develop location-specific SEO strategies supported by Google Business Profile optimisation, local citations and reputation management.",
  },
  {
    icon: FiGlobe,
    title: "Authority Building & Digital PR",
    description:
      "We focus on acquiring relevant, high-quality backlinks through strategic outreach, valuable content and reputable business directories to strengthen your website's credibility and organic search authority.",
  },
  {
    icon: FiUsers,
    title: "SEO Content Strategy",
    description:
      "We develop informative, original and search-intent-focused content, including landing pages, blogs, service pages and FAQs, to establish your business as a credible resource within your industry.",
  },
  {
    icon: FiBarChart2,
    title: "eCommerce Search Engine Optimisation",
    description:
      "Our eCommerce SEO strategies help online retailers improve product visibility, category rankings, website navigation and organic sales opportunities through targeted optimisation.",
  },
  {
    icon: FiCompass,
    title: "AI Search Optimisation – GEO & AEO",
    description:
      "Adapt to the changing search landscape with Generative Engine Optimisation and Answer Engine Optimisation. We improve content clarity, entity relevance and structured information to support brand discoverability across AI-powered search platforms.",
  },
];

const benefits = [
  {
    title: "Business-Focused SEO Strategies",
    description:
      "We develop customised campaigns based on your business objectives, customer behaviour and competitive environment rather than using standardised SEO packages.",
  },
  {
    title: "Experienced SEO Specialists",
    description:
      "Our team combines expertise in technical SEO, local search, content development, keyword research and website optimisation.",
  },
  {
    title: "Sustainable SEO Practices",
    description:
      "We prioritise ethical and search-engine-friendly techniques that support long-term organic growth without relying on risky ranking shortcuts.",
  },
  {
    title: "Advanced Competitive Research",
    description:
      "We continually evaluate competitor rankings, backlink profiles and content strategies to identify opportunities for strengthening your market position.",
  },
  {
    title: "Transparent SEO Reporting",
    description:
      "Our performance reports provide clear insights into keyword movements, organic traffic, search impressions, completed activities and upcoming optimisation priorities.",
  },
  {
    title: "Conversion-Oriented Optimisation",
    description:
      "We focus on attracting relevant visitors who are more likely to become customers, rather than simply increasing website traffic without a clear business purpose.",
  },
  {
    title: "Future-Ready SEO Solutions",
    description:
      "Our strategies incorporate traditional search engine optimisation alongside GEO, AEO and entity-based content optimisation to support visibility across evolving search experiences.",
  },
  {
    title: "Continuous Campaign Improvements",
    description:
      "SEO is an ongoing process. We regularly analyse performance data and refine your strategy to respond to market competition, customer behaviour and search engine developments.",
  },
];

const process = [
  {
    number: "01",
    title: "Website & Business Evaluation",
    description:
      "We understand your business goals, target audience, current website performance and existing digital marketing activities.",
  },
  {
    number: "02",
    title: "Market & Competitor Intelligence",
    description:
      "We analyse your industry, search competitors, keyword opportunities and existing market positioning.",
  },
  {
    number: "03",
    title: "Custom SEO Roadmap",
    description:
      "Our team develops a structured SEO plan covering technical improvements, content development, local visibility and authority building.",
  },
  {
    number: "04",
    title: "Strategic Implementation",
    description:
      "We implement prioritised SEO activities to improve website accessibility, content relevance and organic search performance.",
  },
  {
    number: "05",
    title: "Measurement & Analytics",
    description:
      "We monitor campaign performance through keyword rankings, organic traffic, search impressions, engagement and conversion data.",
  },
  {
    number: "06",
    title: "Ongoing Growth Optimisation",
    description:
      "We continuously identify new opportunities and adjust your SEO strategy to support sustainable business growth.",
  },
];

const industries = [
  "Real estate and property management",
  "Immigration and consulting services",
  "Automotive and car detailing",
  "Healthcare and dental practices",
  "Retail and eCommerce businesses",
  "Restaurants and hospitality",
  "Construction and home renovation",
  "Logistics and transportation",
  "Education and training institutes",
  "Professional service businesses",
];

const faqs = [
  {
    question: "What does an SEO company in Brampton do?",
    answer:
      "An SEO company helps businesses improve their organic search visibility through keyword research, technical optimisation, content development, link building and local SEO strategies. The primary objective is to attract qualified traffic and generate business opportunities.",
  },
  {
    question: "How do I choose the right SEO company in Brampton?",
    answer:
      "Look for an SEO company that offers transparent reporting, customised strategies, ethical optimisation practices, relevant industry experience and measurable performance tracking.",
  },
  {
    question: "How much does hiring an SEO company in Brampton cost?",
    answer:
      "SEO costs depend on industry competition, website size, current search performance and campaign objectives. Digital Paaji provides customised SEO proposals based on your business requirements.",
  },
  {
    question: "How long does an SEO company take to improve rankings?",
    answer:
      "Initial improvements may appear within three to six months, while competitive keywords may require longer. Results depend on website authority, competition, technical performance and campaign consistency.",
  },
  {
    question: "Can Digital Paaji improve my Google Maps rankings?",
    answer:
      "Our local SEO strategies include Google Business Profile optimisation, relevant local content, citation management and reputation-building activities to support improved Google Maps visibility.",
  },
  {
    question: "Does Digital Paaji provide monthly SEO reports?",
    answer:
      "Yes, our reporting includes keyword ranking performance, organic traffic, search visibility, completed optimisation activities and recommendations for further improvements.",
  },
  {
    question: "Do you provide SEO for businesses with multiple locations?",
    answer:
      "Yes, we develop multi-location SEO strategies using location-specific landing pages, relevant local keywords, business listings and structured website architecture.",
  },
  {
    question: "Can SEO reduce my dependency on paid advertising?",
    answer:
      "A successful long-term SEO strategy can generate consistent organic traffic and business enquiries, potentially reducing your reliance on paid advertising while complementing existing advertising campaigns.",
  },
  {
    question: "Does Digital Paaji provide AI search optimisation?",
    answer:
      "Yes, our SEO approach incorporates GEO, AEO, structured data and entity-focused content strategies to support discoverability across traditional and AI-powered search experiences.",
  },
  {
    question: "Why choose Digital Paaji as your SEO company in Brampton?",
    answer:
      "Digital Paaji combines strategic research, technical expertise, local SEO, content marketing and continuous performance analysis to deliver customised SEO campaigns focused on sustainable business growth.",
  },
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "SEO Company in Brampton",
    url: "https://digitalpaaji.com/location/seo-company-in-brampton/",
    description:
      "SEO services for Brampton businesses, including technical SEO, local SEO, content strategy and AI search optimisation.",
    isPartOf: {
      "@type": "WebSite",
      name: "Digital Paaji",
      url: "https://digitalpaaji.com/",
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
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
        name: "Locations",
        item: "https://digitalpaaji.com/location/",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "SEO Company in Brampton",
        item: "https://digitalpaaji.com/location/seo-company-in-brampton/",
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "SEO Services in Brampton",
    serviceType: "Search Engine Optimisation",
    description:
      "Custom SEO services for businesses in Brampton, including technical SEO, local SEO, keyword research, content strategy and AI search optimisation.",
    provider: {
      "@type": "Organization",
      name: "Digital Paaji",
      url: "https://digitalpaaji.com/",
    },
    areaServed: {
      "@type": "City",
      name: "Brampton",
      containedInPlace: {
        "@type": "AdministrativeArea",
        name: "Ontario, Canada",
      },
    },
    url: "https://digitalpaaji.com/location/seo-company-in-brampton/",
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  },
];

const primaryButton =
  "inline-flex items-center justify-center gap-2 rounded-full bg-[#1f4d3f] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#1f4d3f]/15 transition hover:-translate-y-0.5 hover:bg-[#173b30]";
const secondaryButton =
  "inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-7 py-3.5 text-sm font-semibold text-slate-800 transition hover:border-[#1f4d3f] hover:text-[#1f4d3f]";

export default function SeoCompanyBramptonPage() {
  return (
    <main className="overflow-hidden bg-white text-slate-800">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <section className="relative isolate bg-[#f3f7f4]">
        <div className="absolute -right-24 -top-28 -z-10 h-96 w-96 rounded-full bg-[#e9c46a]/25 blur-3xl" />
        <div className="absolute -bottom-32 -left-20 -z-10 h-80 w-80 rounded-full bg-[#1f4d3f]/10 blur-3xl" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1.15fr_.85fr] lg:px-10 lg:py-28">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#1f4d3f]/15 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#1f4d3f]">
              <span className="h-2 w-2 rounded-full bg-[#e9c46a]" />
              Digital Paaji SEO Experts
            </div>
            <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              SEO Company in <span className="text-[#1f4d3f]">Brampton</span>
            </h1>
            <p className="mt-5 text-xl font-semibold text-slate-700">
              Higher Visibility. Better Traffic. Sustainable Growth.
            </p>
            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600">
              Digital Paaji is a growth-focused SEO company serving Brampton,
              helping businesses improve their search engine visibility,
              attract qualified customers and generate more organic enquiries.
              We combine technical expertise, strategic content development,
              local SEO and advanced AI search optimisation to build a
              sustainable online presence for your business.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/contact/" className={primaryButton}>
                Get Your Free SEO Proposal <FiArrowRight />
              </Link>
              <Link href="/contact/" className={secondaryButton}>
                Talk to Our Team
              </Link>
            </div>
            <div className="mt-9 flex flex-wrap gap-x-7 gap-y-3 text-sm text-slate-600">
              <span className="inline-flex items-center gap-2">
                <FiCheckCircle className="text-[#1f4d3f]" /> Custom SEO plans
              </span>
              <span className="inline-flex items-center gap-2">
                <FiCheckCircle className="text-[#1f4d3f]" /> Local search focus
              </span>
              <span className="inline-flex items-center gap-2">
                <FiCheckCircle className="text-[#1f4d3f]" /> AI search strategy
              </span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-lg">
            <div className="rounded-[2rem] border border-white bg-white p-5 shadow-2xl shadow-slate-900/10 sm:p-7">
              <div className="flex items-center justify-between border-b border-slate-100 pb-5">
                <div>
                  <p className="text-sm font-semibold text-slate-500">
                    Organic growth strategy
                  </p>
                  <p className="mt-1 text-xl font-bold text-slate-950">
                    Search visibility
                  </p>
                </div>
                <div className="rounded-2xl bg-[#eaf2ed] p-3 text-2xl text-[#1f4d3f]">
                  <FiTrendingUp />
                </div>
              </div>
              <div className="space-y-4 py-6">
                {[
                  ["Technical SEO", "Strong website foundation", "w-[92%]"],
                  ["Local SEO", "Reach nearby customers", "w-[84%]"],
                  ["Content strategy", "Match search intent", "w-[88%]"],
                ].map(([label, detail, width]) => (
                  <div key={label}>
                    <div className="mb-2 flex items-center justify-between gap-3">
                      <span className="font-semibold text-slate-800">
                        {label}
                      </span>
                      <FiCheckCircle className="text-[#1f4d3f]" />
                    </div>
                    <p className="mb-2 text-sm text-slate-500">{detail}</p>
                    <div className="h-2 rounded-full bg-slate-100">
                      <div
                        className={`h-2 rounded-full bg-[#1f4d3f] ${width}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="rounded-2xl bg-[#f7f8f6] p-5">
                <p className="text-sm font-medium text-slate-500">
                  The objective
                </p>
                <p className="mt-1 text-lg font-bold text-slate-900">
                  More relevant visitors. More opportunities.
                </p>
              </div>
            </div>
            <div className="absolute -bottom-6 -left-6 hidden rounded-2xl bg-[#e9c46a] px-5 py-4 shadow-lg sm:block">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#3f351a]">
                Strategy first
              </p>
              <p className="mt-1 text-lg font-bold text-[#263b2e]">
                Built for growth
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#1f4d3f]">
              Search strategy that works
            </p>
            <h2 className="mt-4 text-3xl font-bold leading-tight text-slate-950 sm:text-4xl">
              Strengthen Your Online Presence With an Expert SEO Company in
              Brampton
            </h2>
          </div>
          <div className="space-y-5 text-base leading-8 text-slate-600">
            <p>
              In an increasingly competitive digital marketplace, appearing in
              front of potential customers at the right moment can make a
              significant difference to your business growth.
            </p>
            <p>
              At Digital Paaji, we develop comprehensive SEO strategies that
              connect businesses with people actively searching for their
              products and services. Our approach combines in-depth market
              research, competitor analysis, technical improvements and
              search-intent-focused content.
            </p>
            <p>
              Whether you run a local service business, an eCommerce store or
              an established organisation, our SEO specialists develop
              customised campaigns aligned with your business objectives.
            </p>
            <p>
              As an SEO company serving Brampton, we focus on building long-term
              search authority, attracting relevant organic traffic and
              reducing dependence on paid advertising over time.
            </p>
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="bg-[#1f4d3f] py-20 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#e9c46a]">
              Our Brampton SEO Clients Get Results
            </p>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              Building Search Visibility That Supports Real Business Growth
            </h2>
            <p className="mt-5 leading-8 text-white/75">
              Our performance-focused SEO strategies are designed to deliver
              measurable improvements across your digital presence.
            </p>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              "Improved organic keyword rankings",
              "Increased qualified website traffic",
              "Enhanced Google Maps visibility",
              "Stronger website authority",
              "Increased organic lead generation",
              "Sustainable search engine performance",
            ].map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 rounded-2xl border border-white/15 bg-white/[0.07] p-5"
              >
                <FiCheckCircle className="mt-1 shrink-0 text-[#e9c46a]" />
                <span className="font-medium leading-7">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-slate-50 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#1f4d3f]">
              Brampton SEO Solutions
            </p>
            <h2 className="mt-4 text-3xl font-bold text-slate-950 sm:text-4xl">
              Advanced Search Engine Optimisation for Competitive Businesses
            </h2>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <article
                  key={service.title}
                  className="group rounded-3xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-[#1f4d3f]/30 hover:shadow-xl hover:shadow-slate-900/5"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#eaf2ed] text-xl text-[#1f4d3f] transition group-hover:bg-[#1f4d3f] group-hover:text-white">
                      <Icon />
                    </div>
                    <span className="text-sm font-bold text-slate-300">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-6 text-xl font-bold text-slate-950">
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

      {/* Why choose us */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#1f4d3f]">
              Your SEO growth partner
            </p>
            <h2 className="mt-4 text-3xl font-bold leading-tight text-slate-950 sm:text-4xl">
              Why Choose Digital Paaji as Your SEO Company in Brampton?
            </h2>
            <p className="mt-5 leading-8 text-slate-600">
              A Strategic SEO Partner Committed to Your Growth. We bring
              research, technical optimisation and continuous campaign
              evaluation together in one coordinated SEO approach.
            </p>
            <Link href="/contact/" className={`${primaryButton} mt-8`}>
              Discuss Your SEO Goals <FiArrowRight />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {benefits.map((benefit, index) => (
              <article
                key={benefit.title}
                className="rounded-2xl border border-slate-200 p-6"
              >
                <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-xl bg-[#eaf2ed] text-sm font-bold text-[#1f4d3f]">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <h3 className="text-lg font-bold text-slate-950">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  {benefit.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Methodology */}
      <section className="bg-[#f3f7f4] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#1f4d3f]">
              Our SEO Methodology
            </p>
            <h2 className="mt-4 text-3xl font-bold text-slate-950 sm:text-4xl">
              A Comprehensive Approach to Organic Business Growth
            </h2>
          </div>
          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {process.map((step) => (
              <article
                key={step.number}
                className="relative rounded-3xl border border-[#1f4d3f]/10 bg-white p-7"
              >
                <span className="text-4xl font-extrabold tracking-tight text-[#1f4d3f]/20">
                  {step.number}
                </span>
                <h3 className="mt-4 text-xl font-bold text-slate-950">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Industries and areas */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#1f4d3f]">
              Industries we support
            </p>
            <h2 className="mt-4 text-3xl font-bold text-slate-950 sm:text-4xl">
              SEO Solutions for Businesses Across Brampton
            </h2>
            <p className="mt-5 leading-8 text-slate-600">
              Digital Paaji provides customised search engine optimisation
              solutions for businesses across a wide range of industries.
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {industries.map((industry) => (
                <div
                  key={industry}
                  className="flex items-start gap-3 rounded-xl bg-slate-50 p-4 text-sm font-medium text-slate-700"
                >
                  <FiCheckCircle className="mt-0.5 shrink-0 text-[#1f4d3f]" />
                  {industry}
                </div>
              ))}
            </div>
          </div>
          <div className="h-fit rounded-3xl bg-[#1f4d3f] p-8 text-white sm:p-10">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-2xl text-[#e9c46a]">
              <FiMapPin />
            </div>
            <h3 className="mt-6 text-2xl font-bold">
              Local SEO across Brampton and the GTA
            </h3>
            <p className="mt-4 leading-8 text-white/75">
              From Downtown Brampton and Bramalea to Castlemore, Springdale,
              Mount Pleasant and Heart Lake, our targeted SEO strategies help
              businesses reach potential customers throughout Brampton and the
              Greater Toronto Area.
            </p>
            <Link
              href="/contact/"
              className="mt-8 inline-flex items-center gap-2 font-semibold text-[#e9c46a] transition hover:gap-3"
            >
              Plan your local SEO campaign <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-slate-50 py-20 lg:py-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <div className="mb-10 text-center">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#1f4d3f]">
              Frequently Asked Questions
            </p>
            <h2 className="mt-4 text-3xl font-bold text-slate-950 sm:text-4xl">
              SEO Company in Brampton – FAQs
            </h2>
          </div>
          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"
                open={index === 0}
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-semibold text-slate-900 marker:content-none">
                  <span>
                    {index + 1}. {faq.question}
                  </span>
                  <FiChevronDown className="shrink-0 text-[#1f4d3f] transition group-open:rotate-180" />
                </summary>
                <p className="mt-4 pr-8 text-sm leading-7 text-slate-600">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-5 py-20 sm:px-8 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-[#1f4d3f] px-7 py-14 text-center text-white sm:px-12 lg:py-20">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#e9c46a]">
            Start growing organically
          </p>
          <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
            Take Your Business to the Next Level With SEO
          </h2>
          <p className="mx-auto mt-6 max-w-3xl leading-8 text-white/75">
            Partner with Digital Paaji, a results-focused SEO company serving
            Brampton. Let our specialists develop a customised search
            optimisation strategy that strengthens your online visibility,
            attracts qualified customers and supports long-term business
            growth.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link
              href="/contact/"
              className="inline-flex items-center gap-2 rounded-full bg-[#e9c46a] px-7 py-3.5 text-sm font-bold text-[#263b2e] transition hover:-translate-y-0.5 hover:bg-[#f2d486]"
            >
              Request Your Free SEO Consultation <FiArrowRight />
            </Link>
            <Link
              href="/contact/"
              className="inline-flex items-center gap-2 rounded-full border border-white/40 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
