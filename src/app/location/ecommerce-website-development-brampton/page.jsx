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
  FiCreditCard,
  FiSettings,
  FiSmartphone,
  FiTruck,
  FiRefreshCw,
  FiShield,
  FiZap,
  FiMapPin,
  FiCheck,
  FiGlobe,
  FiBarChart2,
  FiPackage,
  FiLayers,
  FiChevronDown,
  FiHeadphones,
  FiMessageCircle,
} from "react-icons/fi";

// =====================================
// SEO METADATA 

// =====================================

const PAGE_URL =
  "https://digitalpaaji.com/location/ecommerce-website-development-brampton";

const PAGE_TITLE =
  "Ecommerce Website Development in Brampton | Digital Paaji";

const PAGE_DESCRIPTION =
  "Get professional ecommerce website development in Brampton with Digital Paaji. Build SEO-friendly Shopify and WooCommerce stores designed to increase online sales.";

export const metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,

  keywords: [
    "Ecommerce Website Development in Brampton",
    "Ecommerce website design in Brampton",
    "Ecommerce development company in Brampton",
    "Shopify website development in Brampton",
    "WooCommerce development in Brampton",
    "Ecommerce web design agency in Brampton",
    "Custom ecommerce website development",
    "Online store development in Brampton",
    "Ecommerce website developers in Brampton",
    "Ecommerce development services in Brampton",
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



const faqs = [
  {
    question:
      "How much does ecommerce website development cost in Brampton?",
    answer:
      "The cost of ecommerce website development in Brampton depends on the platform, number of products, design complexity, payment integrations and custom functionality. Digital Paaji provides customised quotations based on your business requirements and project scope.",
  },
  {
    question: "How long does it take to develop an ecommerce website?",
    answer:
      "A standard ecommerce website may take approximately three to six weeks to develop, while larger stores with custom functionality and complex integrations may require additional time. The final timeline depends on the project requirements and availability of product information.",
  },
  {
    question:
      "Which platform is best for ecommerce website development?",
    answer:
      "Shopify and WooCommerce are popular ecommerce platforms. Shopify is suitable for businesses looking for a managed ecommerce solution, while WooCommerce offers greater control over WordPress-based customisation. The right platform depends on your budget, business model and technical requirements.",
  },
  {
    question:
      "Does Digital Paaji provide Shopify website development in Brampton?",
    answer:
      "Yes, Digital Paaji offers Shopify website development services in Brampton, including store setup, theme customisation, product configuration, collection management, payment integration and ecommerce SEO.",
  },
  {
    question: "Will my ecommerce website be mobile-friendly?",
    answer:
      "Yes, we develop responsive ecommerce websites that adapt to smartphones, tablets and desktop devices. Customers can browse products, add items to their shopping carts and complete purchases comfortably across different screen sizes.",
  },
  {
    question: "Can you help my ecommerce website rank on Google?",
    answer:
      "Yes, we provide ecommerce SEO services covering keyword research, product optimisation, category page content, technical SEO, internal linking and structured data. These improvements help search engines understand your online store and improve its potential to appear in relevant searches.",
  },
  {
    question: "Can you redesign my existing ecommerce website?",
    answer:
      "Yes, we can redesign your existing ecommerce website to improve its appearance, loading speed, navigation, mobile responsiveness and checkout experience. We also plan URL redirects and content migration to minimise disruption to existing search visibility.",
  },
  {
    question:
      "Can you integrate online payments and shipping options?",
    answer:
      "Yes, we can integrate payment solutions such as Stripe, PayPal and Shopify Payments, depending on your platform and account eligibility. We can also configure shipping rates, delivery zones, local delivery and in-store pickup options.",
  },
  {
    question: "Can I manage my ecommerce website after development?",
    answer:
      "Yes, you can manage products, update prices, upload images, monitor inventory, process orders and create promotional offers through your ecommerce dashboard. We can also provide training to help you manage everyday store operations independently.",
  },
  {
    question:
      "Why should I choose Digital Paaji as my ecommerce development company in Brampton?",
    answer:
      "Digital Paaji combines ecommerce development, website design, SEO and digital marketing expertise. We focus on creating online stores that are easy to manage, convenient for customers and equipped to support your business as it grows.",
  },
];

// =====================================
// SERVICES
// =====================================

const services = [
  {
    number: "01",
    title: "Shopify Website Development",
    description:
      "We provide Shopify website development in Brampton for businesses looking to launch and manage professional online stores. Our services include theme customisation, product uploads, collection setup, payment integration and checkout configuration.",
    icon: FiShoppingBag,
    color: "bg-blue-50 text-blue-600",
  },
  {
    number: "02",
    title: "WooCommerce Website Development",
    description:
      "Build a flexible online store with our WooCommerce development services in Brampton. We create customised WordPress ecommerce websites with product management, shipping options, payment gateways and essential business integrations.",
    icon: FiPackage,
    color: "bg-purple-50 text-purple-600",
  },
  {
    number: "03",
    title: "Custom Ecommerce Website Development",
    description:
      "Our custom ecommerce development solutions are designed for businesses with specific requirements. From advanced product configurations to wholesale ordering systems, we develop features that complement your business operations.",
    icon: FiLayers,
    color: "bg-indigo-50 text-indigo-600",
  },
  {
    number: "04",
    title: "Ecommerce Website Design & UI/UX",
    description:
      "We create visually appealing ecommerce website designs that reflect your brand identity. Our designs focus on intuitive navigation, attractive product presentation, mobile usability and smooth shopping experiences.",
    icon: FiMonitor,
    color: "bg-pink-50 text-pink-600",
  },
  {
    number: "05",
    title: "Ecommerce SEO Services",
    description:
      "Improve your online store's visibility through ecommerce SEO. We optimise product pages, category pages, metadata, internal linking, structured data and technical performance to help customers discover your products organically.",
    icon: FiSearch,
    color: "bg-green-50 text-green-600",
  },
  {
    number: "06",
    title: "Payment Gateway & Shipping Integration",
    description:
      "We integrate suitable payment gateways, shipping methods, delivery zones and local pickup options. Customers can choose convenient purchasing and delivery methods based on how your business fulfils orders.",
    icon: FiCreditCard,
    color: "bg-orange-50 text-orange-600",
  },
  {
    number: "07",
    title: "Ecommerce Website Redesign & Migration",
    description:
      "Upgrade your existing online store with a modern design, improved navigation and better functionality. Our migration services cover product transfers, customer data planning, URL redirects and SEO preservation.",
    icon: FiRefreshCw,
    color: "bg-cyan-50 text-cyan-600",
  },
  {
    number: "08",
    title: "Ecommerce Maintenance & Support",
    description:
      "Keep your ecommerce website running smoothly with ongoing maintenance, software updates, performance improvements, troubleshooting and technical support.",
    icon: FiSettings,
    color: "bg-rose-50 text-rose-600",
  },
];

// =====================================
// BENEFITS
// =====================================

const benefits = [
  {
    number: "01",
    title: "Increased Product Visibility",
    description:
      "Help potential customers discover your products through search-engine-friendly website architecture, optimised product pages and well-organised categories.",
    icon: FiTrendingUp,
  },
  {
    number: "02",
    title: "Better Shopping Experience",
    description:
      "Make it easier for customers to browse products, compare options, select variations and complete purchases across smartphones, tablets and desktops.",
    icon: FiSmartphone,
  },
  {
    number: "03",
    title: "Higher Conversion Potential",
    description:
      "Reduce unnecessary purchasing barriers with clear calls to action, transparent product information, simplified checkout and convenient payment options.",
    icon: FiTarget,
  },
];

// =====================================
// WHY CHOOSE US
// =====================================

const reasons = [
  {
    title: "Customised Ecommerce Solutions",
    description:
      "Every online store is developed around your business model, product catalogue, brand identity and customer requirements.",
    icon: FiLayers,
  },
  {
    title: "SEO-Friendly Website Architecture",
    description:
      "We incorporate SEO considerations during development, including clean URLs, organised product categories, crawlable navigation and relevant structured data.",
    icon: FiSearch,
  },
  {
    title: "Mobile-First Website Design",
    description:
      "Our responsive ecommerce websites provide customers with a comfortable browsing and purchasing experience across different devices and screen sizes.",
    icon: FiSmartphone,
  },
  {
    title: "Fast & Reliable Performance",
    description:
      "We optimise website assets, product images and technical performance to improve loading speed and reduce purchasing interruptions.",
    icon: FiZap,
  },
  {
    title: "Conversion-Focused Development",
    description:
      "We design product pages, shopping carts and checkout experiences that help customers make informed purchasing decisions and complete orders easily.",
    icon: FiBarChart2,
  },
  {
    title: "Ongoing Technical Support",
    description:
      "From product updates to technical improvements and new feature integrations, we provide support as your ecommerce business evolves.",
    icon: FiHeadphones,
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
          name: "Ecommerce Website Development in Brampton",
          item: PAGE_URL,
        },
      ],
    },
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "Ecommerce Website Development in Brampton",
      serviceType: "Ecommerce Website Development",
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
          "@type": "City",
          name: "Mississauga",
        },
        {
          "@type": "City",
          name: "Toronto",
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
// CONSULTATION SECTION
// =====================================

function ConsultationSection() {
  const growthItems = [
    {
      title: "Product Visibility",
      subtitle: "Ecommerce SEO & Product Optimisation",
      icon: FiSearch,
    },
    {
      title: "Customer Experience",
      subtitle: "Responsive Design & Easy Navigation",
      icon: FiUsers,
    },
    {
      title: "Online Sales",
      subtitle: "Checkout & Conversion Optimisation",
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
            Ready to Start Selling Online in Brampton?
          </h2>

          <p className="mt-4 leading-7 text-slate-300">
            Get a customised ecommerce website designed around your products,
            target audience and budget. From product discovery to checkout, we
            make online shopping easier for your customers.
          </p>

          <Link
            href="/contact/"
            className="mt-7 inline-flex items-center gap-3 rounded-xl bg-blue-600 px-6 py-3.5 font-bold text-white transition hover:bg-blue-700"
          >
            Get Free Consultation
            <FiArrowRight />
          </Link>
        </div>

        <div className="relative flex min-h-[300px] items-center justify-center overflow-hidden bg-gradient-to-br from-blue-700 via-indigo-700 to-purple-800 p-8">
          <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full border-[35px] border-white/10" />
          <div className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-white/10 blur-2xl" />

          <div className="relative w-full max-w-sm rounded-2xl border border-white/20 bg-white/10 p-6 shadow-xl backdrop-blur-xl">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-white">
                Ecommerce Growth Strategy
              </span>
              <FiTrendingUp className="text-2xl text-green-300" />
            </div>

            <div className="mt-7 space-y-5">
              {growthItems.map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.title} className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white">
                      <Icon />
                    </div>

                    <div>
                      <p className="font-bold text-white">{item.title}</p>
                      <p className="text-xs text-blue-100">
                        {item.subtitle}
                      </p>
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

export default function EcommerceWebsiteDevelopmentPage() {
  return (
    <main className="overflow-hidden bg-white text-slate-900">
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />

      {/* =====================================
          HERO SECTION
      ===================================== */}

      <section className="relative overflow-hidden bg-slate-950">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(37,99,235,0.30),_transparent_55%)]" />
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-600/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-2 lg:px-8">
          {/* Hero Content */}

          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-sm font-semibold text-blue-300">
              <FiMapPin />
              Ecommerce Development · Brampton, Canada
            </div>

            <h1 className="mt-7 text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[58px]">
              Ecommerce Website Development in Brampton That{" "}
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Drives Online Sales
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
              Turn your business into a powerful online store with Digital
              Paaji. We provide professional ecommerce website development in
              Brampton, creating fast, secure and mobile-friendly shopping
              experiences that help businesses attract customers, increase
              conversions and grow their online revenue.
            </p>

            <p className="mt-4 max-w-xl text-base leading-8 text-slate-400">
              Whether you're launching your first online store or upgrading an
              existing ecommerce website, we deliver customised solutions
              built around your products, customers and business goals.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/contact/"
                className="inline-flex items-center gap-3 rounded-xl bg-blue-600 px-7 py-4 font-bold text-white shadow-lg shadow-blue-900/30 transition hover:-translate-y-1 hover:bg-blue-700"
              >
                Get Free Proposal
                <FiArrowUpRight />
              </Link>

              <Link
                href="#services"
                className="inline-flex items-center gap-3 rounded-xl border border-white/20 px-7 py-4 font-bold text-white transition hover:bg-white/10"
              >
                Explore Services
                <FiArrowRight />
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-4 text-sm text-slate-300">
              {[
                "SEO-Friendly Development",
                "Conversion-Focused Design",
                "Mobile-Responsive Websites",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <FiCheckCircle className="text-green-400" />
                  {item}
                </div>
              ))}
            </div>
          </div>

          {/* Hero Graphic */}

          <div className="relative">
            <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-blue-600/30 to-purple-600/30 blur-2xl" />

            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.07] p-5 shadow-2xl backdrop-blur-xl sm:p-7">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div>
                  <p className="text-sm font-semibold text-white">
                    Ecommerce Growth
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    Your online selling strategy
                  </p>
                </div>

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/20 text-xl text-blue-300">
                  <FiShoppingBag />
                </div>
              </div>

              <div className="mt-6 rounded-2xl border border-white/10 bg-slate-900/70 p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-slate-400">Online Store</p>
                    <p className="mt-1 text-lg font-bold text-white">
                      Built for Growth
                    </p>
                  </div>

                  <span className="rounded-full bg-green-400/10 px-3 py-1 text-xs font-semibold text-green-300">
                    Ecommerce
                  </span>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  {[
                    {
                      title: "UI/UX Design",
                      subtitle: "Seamless shopping experience",
                      icon: FiMonitor,
                    },
                    {
                      title: "Development",
                      subtitle: "Powerful online stores",
                      icon: FiSettings,
                    },
                    {
                      title: "Ecommerce SEO",
                      subtitle: "Organic product visibility",
                      icon: FiSearch,
                    },
                    {
                      title: "Conversions",
                      subtitle: "Increased sales opportunities",
                      icon: FiTrendingUp,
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
                    Complete Ecommerce Solution
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    Design, development and optimisation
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
                    Secure Store
                  </p>
                  <p className="text-xs text-slate-500">
                    Customer-focused experience
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================
          CONSULTATION BANNER
      ===================================== */}

      <ConsultationSection />

      {/* =====================================
          ABOUT BRAMPTON
      ===================================== */}

      <section className="py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <SectionHeading
              tag="Ecommerce Development in Brampton"
              title="Helping Brampton Businesses Build Successful Online Stores"
              description="Brampton's diverse business community offers exciting opportunities for retailers, wholesalers, manufacturers and emerging brands looking to expand their sales online."
            />

            <div className="mt-7 space-y-5 text-base leading-8 text-slate-600">
              <p>
                From independent clothing stores and grocery businesses to
                furniture suppliers and beauty brands, ecommerce allows local
                businesses to reach customers beyond their physical locations.
              </p>

              <p>
                With customers increasingly searching, comparing and
                purchasing products online, businesses need websites that
                make every stage of the shopping experience convenient. Clear
                product information, intuitive navigation, fast-loading pages
                and reliable checkout options all influence purchasing
                decisions.
              </p>

              <p>
                Digital Paaji provides customised{" "}
                <strong className="text-slate-900">
                  ecommerce website development in Brampton
                </strong>{" "}
                to help businesses establish a professional online presence
                and simplify their selling process. Our approach combines
                creative website design, technical development, ecommerce SEO
                and conversion optimisation.
              </p>

              <p>
                Whether your business serves customers in Brampton,
                Mississauga, Toronto or across Canada, we develop online stores
                that support your current operations and future expansion.
              </p>

              <p>
                From managing product variations and inventory to offering
                local pickup, shipping and online payments, we build ecommerce
                websites around the way your business operates.
              </p>
            </div>

            <Link
              href="/contact/"
              className="mt-8 inline-flex items-center gap-3 rounded-xl bg-slate-950 px-6 py-4 font-bold text-white transition hover:bg-blue-700"
            >
              Discuss Your Ecommerce Project
              <FiArrowRight />
            </Link>
          </div>

          {/* Brampton Information Card */}

          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-blue-100 to-purple-100 blur-xl" />

            <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-7 shadow-xl sm:p-9">
              <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-blue-50 blur-2xl" />

              <div className="relative">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-2xl text-blue-600">
                  <FiGlobe />
                </div>

                <h3 className="mt-6 text-2xl font-extrabold text-slate-900">
                  Brampton Ecommerce Opportunities
                </h3>

                <p className="mt-2 text-slate-500">
                  A growing market for online businesses
                </p>

                <div className="mt-8 space-y-4">
                  {[
                    {
                      label: "Local Market",
                      value: "Brampton & Peel Region",
                      icon: FiMapPin,
                    },
                    {
                      label: "Customer Reach",
                      value: "Greater Toronto Area",
                      icon: FiUsers,
                    },
                    {
                      label: "Sales Expansion",
                      value: "Across Canada",
                      icon: FiTrendingUp,
                    },
                    {
                      label: "Online Availability",
                      value: "24/7 Shopping",
                      icon: FiShoppingBag,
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

      {/* =====================================
          BENEFITS
      ===================================== */}

      <section className="bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            center
            tag="Our Benefits"
            title="Our Brampton Ecommerce Website Development Helps Businesses Sell More"
            description="A well-developed ecommerce website makes it easier for customers to discover products, explore your catalogue and complete purchases."
          />

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;

              return (
                <div
                  key={benefit.number}
                  className="group rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-extrabold tracking-widest text-blue-600">
                      {benefit.number}
                    </span>

                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-xl text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                      <Icon />
                    </div>
                  </div>

                  <h3 className="mt-7 text-xl font-extrabold text-slate-900">
                    {benefit.title}
                  </h3>

                  <p className="mt-4 leading-7 text-slate-600">
                    {benefit.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================
          SERVICES
      ===================================== */}

      <section id="services" className="scroll-mt-20 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
            <SectionHeading
              tag="Our Expertise"
              title="Explore Our Ecommerce Website Development Services in Brampton"
              description="From launching a new online store to upgrading an existing ecommerce platform, we provide development services designed around your business requirements."
            />

            <Link
              href="/contact/"
              className="inline-flex shrink-0 items-center gap-3 self-start rounded-xl border border-slate-200 px-6 py-3.5 font-bold text-slate-900 transition hover:border-blue-600 hover:text-blue-600 lg:self-end"
            >
              Discuss Your Project
              <FiArrowUpRight />
            </Link>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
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

          <div className="mt-12 text-center">
            <Link
              href="/contact/"
              className="inline-flex items-center gap-3 rounded-xl bg-blue-600 px-8 py-4 font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"
            >
              Find the Right Ecommerce Solution
              <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* =====================================
          CLIENT EXPERIENCES
          No fabricated reviews or ratings
      ===================================== */}

      <section className="bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <SectionHeading
                tag="Client Experiences"
                title="What Our Clients Say About Our Ecommerce Website Development"
                description="Discover how businesses describe their experience working with Digital Paaji to launch online stores, improve website functionality and deliver better shopping experiences."
              />

              <Link
                href="/work/"
                className="mt-8 inline-flex items-center gap-3 rounded-xl bg-slate-950 px-6 py-4 font-bold text-white transition hover:bg-blue-700"
              >
                Explore Our Work
                <FiArrowRight />
              </Link>
            </div>

            <div className="relative overflow-hidden rounded-3xl bg-slate-950 p-8 sm:p-10">
              <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-blue-600/20 blur-3xl" />

              <div className="relative">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/15 text-2xl text-blue-300">
                  <FiMessageCircle />
                </div>

                <h3 className="mt-7 text-2xl font-extrabold text-white">
                  Real Experiences. Verified Feedback.
                </h3>

                <p className="mt-4 leading-8 text-slate-300">
                  We believe customer feedback should reflect genuine
                  experiences. Explore our work or contact our team to discuss
                  your ecommerce website requirements.
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    href="/work/"
                    className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
                  >
                    View Our Work
                    <FiArrowUpRight />
                  </Link>

                  <Link
                    href="/contact/"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10"
                  >
                    Contact Us
                    <FiArrowRight />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================
          WHY CHOOSE DIGITAL PAAJI
      ===================================== */}

      <section className="py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <SectionHeading
              tag="Why Digital Paaji"
              title="Why Choose Digital Paaji for Ecommerce Website Development in Brampton?"
              description="Choosing the right ecommerce development company in Brampton can make a significant difference to your online business."
            />

            <p className="mt-6 leading-8 text-slate-600">
              At Digital Paaji, we combine website development, digital
              marketing and customer experience expertise to create ecommerce
              websites that support long-term business growth.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              We take the time to understand your products, competitors,
              customer preferences and operational requirements before
              recommending a platform and development strategy.
            </p>

            <div className="mt-9 space-y-5">
              {reasons.map((reason) => {
                const Icon = reason.icon;

                return (
                  <div key={reason.title} className="flex gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-lg text-blue-600">
                      <Icon />
                    </div>

                    <div>
                      <h3 className="font-extrabold text-slate-900">
                        {reason.title}
                      </h3>

                      <p className="mt-2 text-sm leading-7 text-slate-600">
                        {reason.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <Link
              href="/contact/"
              className="mt-9 inline-flex items-center gap-3 rounded-xl bg-blue-600 px-7 py-4 font-bold text-white transition hover:bg-blue-700"
            >
              Work With Us
              <FiArrowRight />
            </Link>
          </div>

          {/* Right Graphic */}

          <div className="relative">
            <div className="absolute -inset-5 rounded-3xl bg-gradient-to-br from-blue-100 to-purple-100 blur-2xl" />

            <div className="relative overflow-hidden rounded-3xl bg-slate-950 p-7 shadow-2xl sm:p-9">
              <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-blue-600/20 blur-3xl" />

              <div className="relative">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-300">
                  Our Development Approach
                </span>

                <h3 className="mt-4 text-2xl font-extrabold text-white sm:text-3xl">
                  A Smarter Approach to Ecommerce Development
                </h3>

                <p className="mt-4 leading-7 text-slate-400">
                  A structured process focused on your business requirements
                  and customer experience.
                </p>

                <div className="mt-9 space-y-4">
                  {[
                    {
                      title: "Business & Competitor Analysis",
                      icon: FiBarChart2,
                    },
                    {
                      title: "Customer-Focused Design",
                      icon: FiUsers,
                    },
                    {
                      title: "Secure Website Development",
                      icon: FiShield,
                    },
                    {
                      title: "Performance Optimisation",
                      icon: FiZap,
                    },
                    {
                      title: "Continuous Improvement",
                      icon: FiRefreshCw,
                    },
                  ].map((item, index) => {
                    const Icon = item.icon;

                    return (
                      <div
                        key={item.title}
                        className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.05] p-4"
                      >
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 text-lg text-blue-300">
                          <Icon />
                        </div>

                        <div className="flex-1">
                          <p className="font-semibold text-white">
                            {item.title}
                          </p>
                        </div>

                        <span className="text-xs font-bold text-slate-500">
                          0{index + 1}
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

      {/* =====================================
          FAQ
      ===================================== */}

      <section id="faq" className="scroll-mt-20 bg-slate-50 py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            center
            tag="Frequently Asked Questions"
            title="Frequently Asked Questions About Ecommerce Website Development in Brampton"
            description="Find answers to common questions about ecommerce website design, development, platforms, pricing and online store management."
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

      {/* =====================================
          FINAL CTA
      ===================================== */}

      <section className="relative overflow-hidden bg-slate-950 py-24">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(37,99,235,0.25),_transparent_55%)]" />
        <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-purple-600/10 blur-3xl" />

        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-blue-300">
            <FiMessageCircle />
            Let's Talk
          </span>

          <h2 className="mt-7 text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
            Still Have Questions?
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
            Connect with Digital Paaji to discuss your ecommerce website
            development requirements and discover the right platform, features
            and strategy for your online business.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact/"
              className="inline-flex items-center gap-3 rounded-xl bg-blue-600 px-8 py-4 font-bold text-white transition hover:bg-blue-700"
            >
              Contact Our Team
              <FiArrowRight />
            </Link>

            <Link
              href="/web-development/"
              className="inline-flex items-center gap-3 rounded-xl border border-white/20 px-8 py-4 font-bold text-white transition hover:bg-white/10"
            >
              Website Development Services
              <FiArrowUpRight />
            </Link>
          </div>
        </div>
      </section>

      {/* =====================================
          INTERNAL LINKS
      ===================================== */}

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