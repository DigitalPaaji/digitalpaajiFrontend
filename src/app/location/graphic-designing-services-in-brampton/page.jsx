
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
  FiEye,
  FiTablet,
  FiImage,
  FiBriefcase,
  FiPrinter,
} from "react-icons/fi";

const PAGE_URL =
  "https://digitalpaaji.com/location/graphic-designing-services-in-brampton/";

const PAGE_TITLE =
  "Graphic Designing Services in Brampton | Digital Paaji";

const PAGE_DESCRIPTION =
  "Elevate your brand with professional graphic designing services in Brampton. Get custom logos, branding, social media creatives and marketing designs.";

export const metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    "Graphic designing services in Brampton",
    "Graphic design services Brampton",
    "Graphic design company Brampton",
    "Graphic designers in Brampton",
    "Branding agency Brampton",
    "Logo design Brampton",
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
  "Stronger brand recognition",
  "Consistent visual communication",
  "Enhanced social media presence",
  "Professional marketing materials",
  "Improved audience engagement",
  "Greater brand credibility",
];

const services = [
  {
    number: "01",
    title: "Logo Design",
    description:
      "Create a distinctive visual identity with professionally designed logos that represent your business personality, values and vision. We develop versatile logo concepts suitable for digital and print applications.",
    icon: FiPenTool,
    color: "bg-blue-50 text-blue-600",
  },
  {
    number: "02",
    title: "Brand Identity Design",
    description:
      "Build a consistent and recognisable brand through carefully developed colour palettes, typography, visual elements, brand guidelines and corporate identity materials.",
    icon: FiLayers,
    color: "bg-purple-50 text-purple-600",
  },
  {
    number: "03",
    title: "Social Media Graphic Design",
    description:
      "Capture your audience's attention with professionally designed Instagram posts, Facebook creatives, social media banners, carousel posts, promotional graphics and reel covers.",
    icon: FiSmartphone,
    color: "bg-pink-50 text-pink-600",
  },
  {
    number: "04",
    title: "Marketing & Advertising Design",
    description:
      "Enhance your promotional campaigns with visually compelling digital advertisements, promotional banners, flyers and campaign creatives designed around your marketing objectives.",
    icon: FiTarget,
    color: "bg-green-50 text-green-600",
  },
  {
    number: "05",
    title: "Brochure & Catalogue Design",
    description:
      "Present your products and services professionally with customised brochures, product catalogues, company profiles and corporate presentations that communicate information clearly and effectively.",
    icon: FiFileText,
    color: "bg-indigo-50 text-indigo-600",
  },
  {
    number: "06",
    title: "Packaging & Label Design",
    description:
      "Make your products stand out with distinctive packaging designs and product labels that reflect your brand identity, communicate essential information and enhance shelf appeal.",
    icon: FiShoppingBag,
    color: "bg-rose-50 text-rose-600",
  },
  {
    number: "07",
    title: "Website Graphics & UI/UX Design",
    description:
      "Strengthen your website's visual experience with customised banners, icons, illustrations, landing page designs and intuitive user interfaces aligned with your brand.",
    icon: FiLayout,
    color: "bg-cyan-50 text-cyan-600",
  },
  {
    number: "08",
    title: "Print & Outdoor Advertising Design",
    description:
      "Promote your business with professionally designed signage, billboards, business cards, posters, standees, exhibition graphics and other print-ready marketing materials.",
    icon: FiPrinter,
    color: "bg-orange-50 text-orange-600",
  },
  {
    number: "09",
    title: "eCommerce Graphic Design",
    description:
      "Showcase your products with attractive product graphics, promotional website banners, marketplace listing images and digital sales creatives designed to support online shopping experiences.",
    icon: FiImage,
    color: "bg-amber-50 text-amber-600",
  },
];

const reasons = [
  {
    title: "Customised Design Solutions",
    description:
      "Every business has a unique identity. We develop original graphic design concepts tailored to your brand personality, industry, target audience and marketing requirements.",
    icon: FiPenTool,
  },
  {
    title: "Experienced Creative Professionals",
    description:
      "Our design team combines creative expertise, industry knowledge and professional design tools to deliver visually engaging and commercially relevant artwork.",
    icon: FiUsers,
  },
  {
    title: "Strategic Brand Communication",
    description:
      "We develop designs that communicate your brand's message effectively, ensuring that visual elements align with your business objectives.",
    icon: FiTarget,
  },
  {
    title: "High-Quality Design Deliverables",
    description:
      "Our designs are prepared in suitable high-resolution formats for digital marketing, social media, websites and professional printing.",
    icon: FiAward,
  },
  {
    title: "Cross-Platform Brand Consistency",
    description:
      "We maintain consistent visual identities across your website, social media platforms, advertisements, packaging and printed marketing materials.",
    icon: FiMonitor,
  },
  {
    title: "Marketing-Focused Design Approach",
    description:
      "Our creative strategies consider audience behaviour, visual hierarchy and customer engagement to support your broader marketing objectives.",
    icon: FiTrendingUp,
  },
  {
    title: "Collaborative Design Process",
    description:
      "We work closely with your business throughout the design process, incorporating feedback and refining concepts according to your requirements.",
    icon: FiMessageCircle,
  },
  {
    title: "Comprehensive Creative Support",
    description:
      "From individual promotional creatives to complete brand identity development, we provide flexible graphic design solutions that evolve alongside your business.",
    icon: FiLayers,
  },
];

const process = [
  {
    number: "01",
    title: "Brand Discovery & Consultation",
    description:
      "We understand your business objectives, brand identity, design preferences, target audience and project requirements.",
    icon: FiUsers,
  },
  {
    number: "02",
    title: "Research & Creative Direction",
    description:
      "Our team analyses industry trends, competitor visuals and audience expectations to establish an appropriate creative direction.",
    icon: FiSearch,
  },
  {
    number: "03",
    title: "Concept Development",
    description:
      "We develop original design concepts that combine strategic messaging, visual hierarchy, typography and compelling imagery.",
    icon: FiPenTool,
  },
  {
    number: "04",
    title: "Design & Execution",
    description:
      "Our designers transform selected concepts into professionally crafted visual assets aligned with your brand guidelines.",
    icon: FiImage,
  },
  {
    number: "05",
    title: "Feedback & Refinement",
    description:
      "We incorporate your feedback and refine the artwork to ensure the final design meets your expectations and project requirements.",
    icon: FiRefreshCw,
  },
  {
    number: "06",
    title: "Final Design Delivery",
    description:
      "We provide approved designs in the agreed file formats and resolutions, suitable for their intended digital or print applications.",
    icon: FiCheckCircle,
  },
];

const industries = [
  "Real estate and property management",
  "Immigration consultants",
  "Automotive businesses",
  "Restaurants and hospitality",
  "Retail and eCommerce stores",
  "Healthcare and dental clinics",
  "Beauty salons and skincare brands",
  "Construction and renovation companies",
  "Education and training institutes",
  "Corporate and professional service providers",
];

const faqs = [
  {
    question: "What are graphic designing services in Brampton?",
    answer:
      "Graphic designing services involve creating professional visual content for businesses, including logos, social media graphics, branding materials, brochures, packaging, advertisements and website graphics.",
  },
  {
    question: "How much do graphic design services cost in Brampton?",
    answer:
      "Graphic design pricing depends on project complexity, design requirements, number of deliverables and revision scope. Digital Paaji provides customised quotations based on your specific requirements.",
  },
  {
    question: "Does Digital Paaji provide custom logo design in Brampton?",
    answer:
      "Yes, we create customised logo designs that reflect your brand identity, target audience, business values and industry positioning.",
  },
  {
    question: "Do you offer social media graphic design services?",
    answer:
      "Yes, we design professional social media posts, promotional creatives, banners, carousels, reel covers and advertising graphics for Instagram, Facebook, LinkedIn and other platforms.",
  },
  {
    question: "Can you redesign my existing brand identity?",
    answer:
      "Yes, we offer brand redesign and visual identity enhancement services, including logo refinement, updated colour palettes, typography and marketing collateral.",
  },
  {
    question: "Do you provide print-ready graphic designs?",
    answer:
      "Yes, we can prepare high-resolution, print-ready artwork for brochures, flyers, business cards, posters, packaging, billboards and outdoor signage according to the required print specifications.",
  },
  {
    question: "Which graphic design file formats do you provide?",
    answer:
      "Depending on project requirements, we can deliver designs in JPG, PNG, PDF, SVG and editable source formats such as Adobe Illustrator or Photoshop files, as agreed in your project scope.",
  },
  {
    question: "How long does a graphic design project take?",
    answer:
      "Project timelines depend on design complexity, deliverables and revision requirements. Individual creatives generally require less time than comprehensive branding or catalogue design projects.",
  },
  {
    question: "Do you offer monthly graphic design packages?",
    answer:
      "Yes, we offer customised ongoing graphic design solutions for businesses requiring regular social media creatives, promotional materials and marketing campaign designs.",
  },
  {
    question: "Why choose Digital Paaji for graphic designing services in Brampton?",
    answer:
      "Digital Paaji combines professional design expertise, strategic branding and digital marketing knowledge to create original visual assets that strengthen brand recognition and support business growth.",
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
          name: "Graphic Designing Services in Brampton",
          item: PAGE_URL,
        },
      ],
    },
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "Graphic Designing Services in Brampton",
      serviceType: "Graphic Design and Branding Services",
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

export default function GraphicDesigningBramptonPage() {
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
              Graphic Design Services · Brampton, Canada
            </div>

            <h1 className="mt-7 text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[58px]">
              Graphic Designing Services in Brampton
            </h1>

            <h2 className="mt-5 text-xl font-bold text-blue-100 sm:text-2xl">
              Creative Designs That Make Your Brand Stand Out
            </h2>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
              Digital Paaji delivers professional graphic designing
              services in Brampton, combining creativity, strategic
              thinking and modern design techniques. From distinctive
              brand identities and eye-catching social media creatives
              to premium marketing materials, we create impactful
              visual designs that communicate your brand's message
              and connect with your target audience.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/contact/"
                className="inline-flex items-center gap-3 rounded-xl bg-blue-600 px-7 py-4 font-bold text-white shadow-lg shadow-blue-900/30 transition hover:-translate-y-1 hover:bg-blue-700"
              >
                Get Your Free Design Quote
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
                "Creative Branding",
                "Custom Logo Design",
                "Marketing Graphics",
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
                    Creative Design Studio
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    Creativity, branding and visual communication
                  </p>
                </div>

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/20 text-xl text-blue-300">
                  <FiPenTool />
                </div>
              </div>

              <div className="mt-6 rounded-2xl border border-white/10 bg-slate-900/70 p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-slate-400">
                      Creative Experience
                    </p>
                    <p className="mt-1 text-lg font-bold text-white">
                      Designed Around Your Brand
                    </p>
                  </div>

                  <span className="rounded-full bg-green-400/10 px-3 py-1 text-xs font-semibold text-green-300">
                    Creative
                  </span>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  {[
                    {
                      title: "Logo Design",
                      subtitle: "Distinctive identities",
                      icon: FiPenTool,
                    },
                    {
                      title: "Branding",
                      subtitle: "Consistent visuals",
                      icon: FiLayers,
                    },
                    {
                      title: "Social Media",
                      subtitle: "Engaging creatives",
                      icon: FiSmartphone,
                    },
                    {
                      title: "Marketing",
                      subtitle: "Promotional designs",
                      icon: FiTarget,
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
                    Built Around Your Brand Identity
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    Consistent and professional visual experiences
                  </p>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-7 -left-5 hidden rounded-2xl border border-white/10 bg-white p-4 shadow-xl sm:block">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50 text-green-600">
                  <FiAward />
                </div>

                <div>
                  <p className="text-sm font-bold text-slate-900">
                    Creative Excellence
                  </p>
                  <p className="text-xs text-slate-500">
                    Designs made for your business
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
              tag="Build Your Brand"
              title="Transform Your Brand With Professional Graphic Designing Services in Brampton"
              description="In today's visually driven marketplace, effective graphic design plays an important role in shaping customer perceptions, establishing brand credibility and influencing purchasing decisions."
            />

            <div className="mt-7 space-y-5 text-base leading-8 text-slate-600">
              <p>
                At Digital Paaji, we believe that every design should
                serve a purpose beyond visual appeal. Our creative
                team develops customised graphic design solutions
                that reflect your business values, communicate your
                message clearly and differentiate your brand from
                competitors.
              </p>

              <p>
                Whether you are launching a new business, refreshing
                an existing brand or promoting your products and
                services, our graphic designing services in Brampton
                are tailored to your unique marketing objectives.
              </p>

              <p>
                We combine thoughtful typography, strategic colour
                palettes, compelling imagery and modern design
                principles to create consistent brand experiences
                across digital and print platforms.
              </p>
            </div>

            <Link
              href="/contact/"
              className="mt-8 inline-flex items-center gap-3 rounded-xl bg-slate-950 px-6 py-4 font-bold text-white transition hover:bg-blue-700"
            >
              Discuss Your Design Project
              <FiArrowRight />
            </Link>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-blue-100 to-purple-100 blur-xl" />

            <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-7 shadow-xl sm:p-9">
              <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-blue-50 blur-2xl" />

              <div className="relative">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-2xl text-blue-600">
                  <FiImage />
                </div>

                <h3 className="mt-6 text-2xl font-extrabold text-slate-900">
                  A Complete Creative Solution
                </h3>

                <p className="mt-2 text-slate-500">
                  Essential elements of professional graphic design
                </p>

                <div className="mt-8 space-y-4">
                  {[
                    {
                      label: "Visual Identity",
                      value: "Custom Branding",
                      icon: FiLayers,
                    },
                    {
                      label: "Digital Creativity",
                      value: "Social Graphics",
                      icon: FiSmartphone,
                    },
                    {
                      label: "Marketing Material",
                      value: "Promotional Design",
                      icon: FiTarget,
                    },
                    {
                      label: "Print Solutions",
                      value: "Print-Ready Artwork",
                      icon: FiPrinter,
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
            title="Our Brampton Graphic Design Clients Stand Out"
            description="Creative excellence. Stronger branding. Greater impact. Our graphic design solutions help businesses establish distinctive visual identities and create memorable customer experiences."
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
            title="Brampton Graphic Designing Services"
            description="Comprehensive creative solutions for your business. We create professional visual assets that combine creativity, strategic branding and effective communication."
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
                title="Why Choose Digital Paaji for Graphic Designing Services in Brampton?"
                description="Where creative thinking meets business strategy. We combine professional design expertise and strategic branding to create meaningful visual experiences."
              />

              <p className="mt-6 leading-8 text-slate-600">
                From customised logo designs to complete brand
                identities and ongoing marketing creatives, our
                graphic design approach is focused on your brand
                requirements and business objectives.
              </p>

              <Link
                href="/contact/"
                className="mt-9 inline-flex items-center gap-3 rounded-xl bg-blue-600 px-7 py-4 font-bold text-white transition hover:bg-blue-700"
              >
                Start Your Design Project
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
            title="Our Graphic Design Process"
            description="From creative concept to professional delivery. Our structured process keeps your design project organised through research, concept development, execution and final delivery."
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
              title="Graphic Designing Services for Businesses Across Brampton"
              description="Digital Paaji provides customised creative design solutions for businesses across a wide range of industries."
            />

            <p className="mt-6 leading-8 text-slate-300">
              Whether you serve customers in Downtown Brampton,
              Bramalea, Castlemore, Springdale, Mount Pleasant or
              Heart Lake, we help businesses establish professional
              visual identities that stand out across Brampton and
              the Greater Toronto Area.
            </p>

            <Link
              href="/contact/"
              className="mt-8 inline-flex items-center gap-3 rounded-xl bg-blue-600 px-7 py-4 font-bold text-white transition hover:bg-blue-700"
            >
              Get Your Free Design Quote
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
            title="Frequently Asked Questions About Graphic Designing Services in Brampton"
            description="Find answers to common questions about graphic design pricing, logo creation, branding, social media graphics, file formats and design delivery."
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
            Bring Your Brand to Life With Professional Graphic Design
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
            Make a lasting impression with Digital Paaji's
            professional graphic designing services in Brampton.
            From creative brand identities to impactful marketing
            materials, we deliver customised design solutions
            that help your business communicate confidently and
            stand out in a competitive marketplace.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact/"
              className="inline-flex items-center gap-3 rounded-xl bg-blue-600 px-8 py-4 font-bold text-white transition hover:bg-blue-700"
            >
              Get Your Free Graphic Design Consultation
              <FiArrowRight />
            </Link>

            <Link
              href="/contact/"
              className="inline-flex items-center gap-3 rounded-xl border border-white/20 px-8 py-4 font-bold text-white transition hover:bg-white/10"
            >
              Talk to Our Creative Experts
              <FiArrowUpRight />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
