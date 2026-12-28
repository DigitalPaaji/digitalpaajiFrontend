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
  FiMessageCircle,
  FiFileText,
  FiCode,
  FiAward,
  FiPenTool,
  FiLayout,
  FiDatabase,
  FiTool,
  FiLock,
  FiEye,
  FiTablet,
} from "react-icons/fi";

const PAGE_URL =
  "https://digitalpaaji.com/location/website-development-in-brampton/";
const PAGE_TITLE = "Website Development in Brampton - Website Optimization";
const PAGE_DESCRIPTION =
  "Get professional website development in Brampton with Digital Paaji. We build responsive, SEO-friendly and high-performing websites designed for business growth.";

export const metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    "Website development in Brampton",
    "Web development company Brampton",
    "website design Brampton",
    "web development services Brampton",
    "website developers Brampton",
    "custom website development Brampton",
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
  "Improved website performance",
  "Mobile-friendly user experiences",
  "SEO-friendly website architecture",
  "Stronger brand credibility",
  "Increased conversion opportunities",
  "Scalable and secure functionality",
];

const services = [
  {
    number: "01",
    title: "Custom Website Development",
    description:
      "We develop customised websites that reflect your brand identity, business objectives and customer requirements. Our solutions combine intuitive navigation, modern layouts and scalable functionality.",
    icon: FiCode,
    color: "bg-blue-50 text-blue-600",
  },
  {
    number: "02",
    title: "WordPress Website Development",
    description:
      "Manage your online presence effortlessly with professional WordPress websites. We create flexible, responsive and SEO-friendly websites with user-friendly content management capabilities.",
    icon: FiLayers,
    color: "bg-purple-50 text-purple-600",
  },
  {
    number: "03",
    title: "eCommerce Website Development",
    description:
      "Launch your online store with powerful eCommerce solutions built on Shopify and WooCommerce. We focus on product discovery, secure payment integrations, streamlined checkout experiences and sales optimisation.",
    icon: FiShoppingBag,
    color: "bg-pink-50 text-pink-600",
  },
  {
    number: "04",
    title: "Responsive Website Design",
    description:
      "Deliver a consistent browsing experience across smartphones, tablets and desktops. Our responsive designs adapt to different screen sizes while maintaining functionality and visual quality.",
    icon: FiSmartphone,
    color: "bg-green-50 text-green-600",
  },
  {
    number: "05",
    title: "UI/UX Design",
    description:
      "We create intuitive user interfaces and engaging digital experiences through strategic layouts, accessible navigation, thoughtful typography and conversion-focused design principles.",
    icon: FiLayout,
    color: "bg-indigo-50 text-indigo-600",
  },
  {
    number: "06",
    title: "Website Redesign Services",
    description:
      "Transform outdated websites into modern, high-performing digital platforms. Our redesign services improve visual appeal, usability, mobile responsiveness and technical performance.",
    icon: FiRefreshCw,
    color: "bg-rose-50 text-rose-600",
  },
  {
    number: "07",
    title: "SEO-Friendly Website Development",
    description:
      "We integrate essential SEO elements during development, including clean URL structures, optimised heading hierarchies, structured data, internal linking and search-engine-friendly website architecture.",
    icon: FiSearch,
    color: "bg-cyan-50 text-cyan-600",
  },
  {
    number: "08",
    title: "Website Speed Optimisation",
    description:
      "Improve your website's loading performance through image optimisation, efficient coding, caching configurations and technical improvements that support a smoother browsing experience.",
    icon: FiZap,
    color: "bg-orange-50 text-orange-600",
  },
  {
    number: "09",
    title: "Website Maintenance & Support",
    description:
      "Keep your website functional and up to date with ongoing maintenance, security updates, technical troubleshooting and performance monitoring.",
    icon: FiTool,
    color: "bg-amber-50 text-amber-600",
  },
];

const reasons = [
  {
    title: "Custom-Built Websites",
    description:
      "We develop websites around your unique business requirements rather than relying solely on generic templates. Every design element serves a clear purpose.",
    icon: FiLayers,
  },
  {
    title: "Experienced Development Team",
    description:
      "Our team combines expertise in website development, UI/UX design, SEO and digital marketing to deliver comprehensive website solutions.",
    icon: FiUsers,
  },
  {
    title: "Mobile-First Development",
    description:
      "We prioritise mobile usability throughout the development process, ensuring your website delivers a seamless experience across different devices.",
    icon: FiSmartphone,
  },
  {
    title: "Conversion-Focused Design",
    description:
      "Our websites incorporate strategic calls to action, intuitive navigation and optimised enquiry forms to help convert visitors into potential customers.",
    icon: FiTarget,
  },
  {
    title: "SEO-Ready Architecture",
    description:
      "We build websites with search visibility in mind, incorporating technical SEO foundations that support future organic marketing efforts.",
    icon: FiSearch,
  },
  {
    title: "AI-Ready Website Development",
    description:
      "We incorporate structured data, clear content hierarchies and entity-focused architecture to support discoverability across traditional search engines and emerging AI-powered search platforms.",
    icon: FiZap,
  },
  {
    title: "Secure & Scalable Solutions",
    description:
      "Our development approach prioritises security, reliable functionality and scalability, allowing your website to evolve alongside your business.",
    icon: FiShield,
  },
  {
    title: "Transparent Communication",
    description:
      "We maintain clear communication throughout the development process, providing progress updates and opportunities for feedback at key project stages.",
    icon: FiMessageCircle,
  },
];

const process = [
  {
    number: "01",
    title: "Business Discovery & Consultation",
    description:
      "We understand your business objectives, target audience, brand identity and technical requirements to establish a clear project direction.",
    icon: FiUsers,
  },
  {
    number: "02",
    title: "Research & Strategic Planning",
    description:
      "Our team analyses your industry, competitors and customer expectations to develop an effective website structure.",
    icon: FiSearch,
  },
  {
    number: "03",
    title: "UI/UX Design",
    description:
      "We create visually appealing, user-friendly layouts that align with your brand identity and enhance the overall browsing experience.",
    icon: FiLayout,
  },
  {
    number: "04",
    title: "Website Development",
    description:
      "Our developers transform approved designs into fully functional, responsive websites using suitable technologies and coding practices.",
    icon: FiCode,
  },
  {
    number: "05",
    title: "Testing & Quality Assurance",
    description:
      "We test website responsiveness, functionality, browser compatibility, loading performance and key user interactions before launch.",
    icon: FiCheckCircle,
  },
  {
    number: "06",
    title: "Website Launch & Ongoing Support",
    description:
      "Once the website is approved, we prepare it for deployment and provide ongoing support based on your selected service plan.",
    icon: FiTrendingUp,
  },
];

const industries = [
  "Real estate agencies",
  "Immigration consultants",
  "Automotive businesses",
  "Healthcare and dental clinics",
  "Restaurants and hospitality businesses",
  "Retail and eCommerce stores",
  "Construction and renovation companies",
  "Education and training institutes",
  "Logistics and transportation companies",
  "Professional service providers",
];

const faqs = [
  {
    question: "How much does website development cost in Brampton?",
    answer:
      "Website development costs depend on the number of pages, design complexity, required functionality, platform and third-party integrations. Digital Paaji provides customised quotations based on your specific business requirements.",
  },
  {
    question: "How long does it take to develop a website?",
    answer:
      "A standard business website typically takes a few weeks to complete. More complex eCommerce platforms and custom websites may require additional development time, depending on their features and requirements.",
  },
  {
    question: "Does Digital Paaji offer custom website development in Brampton?",
    answer:
      "Yes, we provide custom website development services tailored to your brand identity, business objectives, technical requirements and target audience.",
  },
  {
    question: "Will my website be mobile-friendly?",
    answer:
      "Yes, our websites are developed using responsive design principles to ensure consistent functionality and visual quality across smartphones, tablets and desktop computers.",
  },
  {
    question: "Do you develop SEO-friendly websites?",
    answer:
      "Yes, we incorporate essential technical SEO foundations, optimised website architecture, heading structures, metadata capabilities and performance improvements during development.",
  },
  {
    question: "Can you redesign my existing website?",
    answer:
      "Yes, our website redesign services focus on improving outdated layouts, user experience, website performance, mobile responsiveness and modern functionality.",
  },
  {
    question: "Which website development platforms do you work with?",
    answer:
      "We work with WordPress, Shopify, WooCommerce and custom web development technologies, depending on your project's functionality and business requirements.",
  },
  {
    question: "Will I be able to update my website myself?",
    answer:
      "Yes, websites built with content management systems such as WordPress and Shopify allow you to manage content, images, products and other supported features without extensive technical knowledge.",
  },
  {
    question: "Do you provide website maintenance services in Brampton?",
    answer:
      "Yes, we offer ongoing website maintenance and support services, including technical troubleshooting, software updates, security improvements and performance monitoring.",
  },
  {
    question: "Why choose Digital Paaji for website development in Brampton?",
    answer:
      "Digital Paaji combines modern website design, technical development, SEO expertise and conversion-focused strategies to build websites that support business growth beyond their initial launch.",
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
          name: "Website Development in Brampton",
          item: PAGE_URL,
        },
      ],
    },
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "Website Development Services in Brampton",
      serviceType: "Website Design and Development",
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

export default function WebsiteDevelopmentBramptonPage() {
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
              Website Development · Brampton, Canada
            </div>
            <h1 className="mt-7 text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[58px]">
              Website Development in Brampton
            </h1>
            <h2 className="mt-5 text-xl font-bold text-blue-100 sm:text-2xl">
              Build a Powerful Digital Presence That Converts
            </h2>
            <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
              Digital Paaji offers professional website development in
              Brampton, combining modern design, advanced functionality and
              SEO-friendly architecture. We build fast, responsive and
              scalable websites tailored to your business objectives, helping
              you attract customers, establish credibility and generate more
              online enquiries.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/contact/"
                className="inline-flex items-center gap-3 rounded-xl bg-blue-600 px-7 py-4 font-bold text-white shadow-lg shadow-blue-900/30 transition hover:-translate-y-1 hover:bg-blue-700"
              >
                Get Your Free Website Quote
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
                "Responsive Design",
                "SEO-Friendly Development",
                "Performance Optimisation",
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
                    Website Experience
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    Design, technology and performance
                  </p>
                </div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/20 text-xl text-blue-300">
                  <FiMonitor />
                </div>
              </div>
              <div className="mt-6 rounded-2xl border border-white/10 bg-slate-900/70 p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-slate-400">Digital Platform</p>
                    <p className="mt-1 text-lg font-bold text-white">
                      Built Around Your Business
                    </p>
                  </div>
                  <span className="rounded-full bg-green-400/10 px-3 py-1 text-xs font-semibold text-green-300">
                    Responsive
                  </span>
                </div>
                <div className="mt-6 grid grid-cols-2 gap-3">
                  {[
                    { title: "UI/UX Design", subtitle: "User-first layouts", icon: FiLayout },
                    { title: "Development", subtitle: "Reliable functionality", icon: FiCode },
                    { title: "SEO Structure", subtitle: "Search-ready foundation", icon: FiSearch },
                    { title: "Performance", subtitle: "Optimised experience", icon: FiZap },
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
                    Built for Business Growth
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    Clear structure and useful functionality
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
                    Secure & Scalable
                  </p>
                  <p className="text-xs text-slate-500">
                    Ready to evolve with your business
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
              tag="Build Your Website"
              title="Transform Your Business With Professional Website Development in Brampton"
              description="Your website is more than an online representation of your business. It is a powerful digital asset that influences customer trust, brand perception and purchasing decisions."
            />
            <div className="mt-7 space-y-5 text-base leading-8 text-slate-600">
              <p>
                At Digital Paaji, we develop customised websites that combine
                visually engaging interfaces with seamless functionality. Our
                development approach prioritises website performance, mobile
                responsiveness, search engine visibility and conversion
                opportunities.
              </p>
              <p>
                Whether you need a corporate website, an eCommerce platform, a
                service-based website or a complete website redesign, our web
                development services in Brampton are tailored to your specific
                business requirements.
              </p>
              <p>
                From initial planning to deployment, we focus on creating
                reliable digital experiences that support long-term business
                growth.
              </p>
            </div>
            <Link
              href="/contact/"
              className="mt-8 inline-flex items-center gap-3 rounded-xl bg-slate-950 px-6 py-4 font-bold text-white transition hover:bg-blue-700"
            >
              Discuss Your Website Project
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
                  A Complete Website Solution
                </h3>
                <p className="mt-2 text-slate-500">
                  Essential elements of a modern business website
                </p>
                <div className="mt-8 space-y-4">
                  {[
                    { label: "Visual Experience", value: "Modern UI/UX", icon: FiEye },
                    { label: "Device Compatibility", value: "Responsive Design", icon: FiTablet },
                    { label: "Search Foundation", value: "SEO-Friendly Structure", icon: FiSearch },
                    { label: "Business Function", value: "Lead Generation", icon: FiTrendingUp },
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
            title="Our Brampton Website Development Clients Get Results"
            description="Exceptional design. Seamless functionality. Better performance. Our website development strategies focus on building digital platforms that deliver meaningful value to businesses and their customers."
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
            title="Brampton Website Development Services"
            description="Comprehensive web development solutions for modern businesses. We create digital platforms that combine design, functionality, performance and usability."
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
                title="Why Choose Digital Paaji for Website Development in Brampton?"
                description="Your trusted partner for digital innovation. We combine thoughtful design, technical development and search-focused foundations to create websites that work for your business."
              />
              <p className="mt-6 leading-8 text-slate-600">
                From custom-built functionality to mobile-first experiences
                and ongoing support, our website development approach is
                designed around your business requirements and customer needs.
              </p>
              <Link
                href="/contact/"
                className="mt-9 inline-flex items-center gap-3 rounded-xl bg-blue-600 px-7 py-4 font-bold text-white transition hover:bg-blue-700"
              >
                Start Your Website Project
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
            title="Our Website Development Process"
            description="From concept to a high-performing website. Our structured process keeps your project organised through planning, design, development, testing and launch."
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
              title="Website Development Services for Businesses Across Brampton"
              description="Digital Paaji provides customised website solutions for businesses targeting customers throughout Brampton and the Greater Toronto Area."
            />
            <p className="mt-6 leading-8 text-slate-300">
              Whether your business operates in Downtown Brampton, Bramalea,
              Mount Pleasant, Springdale, Castlemore or Heart Lake, we create
              websites that align with your market, audience and business
              objectives.
            </p>
            <Link
              href="/contact/"
              className="mt-8 inline-flex items-center gap-3 rounded-xl bg-blue-600 px-7 py-4 font-bold text-white transition hover:bg-blue-700"
            >
              Get Your Free Website Quote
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
            title="Frequently Asked Questions About Website Development in Brampton"
            description="Find answers to common questions about website development costs, timelines, platforms, responsive design and ongoing support."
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
            Ready to Build a Website That Grows Your Business?
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
            Partner with Digital Paaji for professional website development in
            Brampton. From concept to launch, we create modern, responsive and
            SEO-friendly websites that strengthen your digital presence and
            support your business objectives.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact/"
              className="inline-flex items-center gap-3 rounded-xl bg-blue-600 px-8 py-4 font-bold text-white transition hover:bg-blue-700"
            >
              Get Your Free Website Development Consultation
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
    </main>
  );
}
