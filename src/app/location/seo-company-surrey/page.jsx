"use client";

import React, { useRef, useState } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {
  ArrowRight, Award, BarChart3, CalendarCheck, CheckCircle2, ChevronLeft, ChevronRight,
  Clock, Code2, Globe, MapPin, Megaphone, MonitorSmartphone, PenTool, Play, Rocket,
  Search, Settings, ShieldCheck, ShoppingCart, Star, Store, Target, Users,
} from "lucide-react";

// Put your own artwork in /public/images with these names
const IMG = {
  hero: "/Images/surrey-hero.png", // laptop + Surrey sign (transparent PNG)
  project: "/Images/construction-project.png",
  skyline: "/images/surrey-skyline.png",
  clutch: "/Images/clutch-badge.png",
  award: "/Images/excellence-award.png",
};

const TYPES = ["Business Website", "E-commerce Website", "WordPress Website", "Website Redesign", "Maintenance & Support", "Other"];
const BUDGETS = ["Under $1,000", "$1,000 – $3,000", "$3,000 – $7,000", "$7,000+"];

const SERVICES = [
  [Code2, "Business Website Development", "Modern, professional websites for service-based businesses in Surrey.", "text-teal-700"],
  [ShoppingCart, "E-commerce Website Development", "Powerful online stores to sell your products and reach more customers.", "text-[#c4553a]"],
  [Globe, "WordPress Development", "Flexible, SEO-friendly and easy-to-manage WordPress websites.", "text-teal-700"],
  [Store, "Local Business Websites", "Location-focused websites to attract more customers from Surrey and nearby areas.", "text-[#c4553a]"],
  [MonitorSmartphone, "Website Redesign & Upgrades", "Give your existing website a fresh look, better performance and higher conversions.", "text-[#c4553a]"],
  [Settings, "Website Maintenance & Support", "Regular updates, security checks and reliable support for peace of mind.", "text-[#c4553a]"],
];

const BENEFITS = [
  [Target, "Local Market Understanding", "Solutions tailored for Surrey businesses."],
  [CalendarCheck, "Custom & Scalable", "Websites built for today and future growth."],
  [BarChart3, "SEO & Growth Focused", "Designed to attract traffic and generate leads."],
  [Users, "Experienced Team", "A skilled team with real industry experience."],
  [ShieldCheck, "Reliable Support", "Ongoing help to keep your website secure and up to date."],
  [Rocket, "Result-Driven", "Websites designed to get more enquiries and conversions."],
];

const REVIEWS = [
  ["Harpreet S.", "Digital Paaji built a professional website for our Surrey business. The design, speed and overall experience were excellent."],
  ["Maninder K.", "They understood our requirements clearly and delivered a website that looks great and brings in real enquiries."],
  ["Gurjit B.", "Very professional and easy to work with. Our new website has given our Surrey business a much stronger online presence."],
];

// Add more projects here and the slider picks them up
const PROJECTS = [
  { title: "Local Construction Company – Surrey", text: "A modern, lead-focused website that increased enquiries and project bookings.", enquiries: "+320%", traffic: "+180%", image: IMG.project },
];

const RELATED = [
  [Megaphone, "Digital Marketing in Surrey"], [Search, "SEO Services in Surrey"],
  [Users, "Social Media Marketing in Surrey"], [PenTool, "Graphic Design in Surrey"],
];
const AREAS = ["Brampton", "Mississauga", "Abbotsford"];

const EMPTY = { name: "", company: "", email: "", phone: "", type: "", budget: "", message: "" };

const field = "w-full rounded-md border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-800 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20";
const red = "inline-flex items-center justify-center gap-2 rounded-md bg-[#c4553a] px-6 py-3 text-sm font-bold text-white hover:bg-[#a9452d] disabled:opacity-60";
const yellow = "inline-flex items-center gap-2 rounded-md bg-[#fdc534] px-5 py-3 text-sm font-bold text-gray-900 hover:bg-[#f0b51c]";
const h2 = "text-center text-2xl font-extrabold text-gray-900 sm:text-3xl";
const teal = "text-teal-700";

const Stars = () => (
  <div className="flex gap-0.5 text-amber-400">
    {[...Array(5)].map((_, i) => <Star key={i} size={15} fill="currentColor" />)}
  </div>
);

export default function Page() {
  const captchaRef = useRef(null);
  const [data, setData] = useState(EMPTY);
  const [token, setToken] = useState("");
  const [sending, setSending] = useState(false);
  const [slide, setSlide] = useState(0);

  const set = (e) => setData((d) => ({ ...d, [e.target.name]: e.target.value }));
  const move = (step) => setSlide((s) => (s + step + PROJECTS.length) % PROJECTS.length);
  const project = PROJECTS[slide];

  // Hero form carries its values down to the main form, where reCAPTCHA lives
  const quickQuote = (e) => {
    e.preventDefault();
    document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!/^\+?\d{10,15}$/.test(data.phone.replace(/[\s()-]/g, "")))
      return toast.error("Enter a valid phone number, e.g. +1 604 555 0123");
    if (!token) return toast.error("Please complete the reCAPTCHA");

    setSending(true);
    const [fname, ...rest] = data.name.trim().split(/\s+/);
    const message = [data.message || "No details provided", data.budget && `Budget: ${data.budget}`]
      .filter(Boolean).join("\n");

    try {
      const res = await fetch("https://api.digitalpaajiacademy.com/paaji/send-mail", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fname, lname: rest.join(" "), phone: data.phone, email: data.email,
          company: data.company, website: "", business: "",
          service: [data.type], message, recaptchaToken: token,
        }),
      });
      const result = await res.json();
      if (!res.ok) return toast.error(result.error || "Something went wrong!");
      toast.success(result.message || "Your message has been sent successfully!");
      setData(EMPTY);
      setToken("");
      captchaRef.current?.reset();
    } catch {
      toast.error("Failed to send your message. Please try again.");
    } finally {
      setSending(false);
    }
  };

  const input = (name, placeholder, type = "text", required = true) => (
    <input name={name} type={type} required={required} value={data[name]} onChange={set}
      placeholder={placeholder} aria-label={placeholder} className={field} />
  );

  const select = (name, label, options, required = true) => (
    <select name={name} required={required} value={data[name]} onChange={set} aria-label={label} className={field}>
      <option value="">{label}</option>
      {options.map((o) => <option key={o}>{o}</option>)}
    </select>
  );

  return (
    <main className="overflow-hidden bg-[#fbf8f0] text-gray-800">
      <ToastContainer theme="colored" />

      {/* HERO */}

<section className="relative overflow-hidden bg-[#f7f9fc]">
  {/* Subtle background decoration */}
  <div className="absolute right-0 top-0 h-[500px] w-[500px] rounded-full bg-blue-100/50 blur-[120px]" />
  <div className="absolute bottom-0 left-0 h-[350px] w-[350px] rounded-full bg-indigo-100/40 blur-[100px]" />

  <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">

    {/* Left Content */}
    <div className="max-w-2xl">
      <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-2 text-sm font-semibold text-[#3155a5] shadow-sm">
        <span className="h-2 w-2 rounded-full bg-green-500" />
        Professional Web Development Agency
      </div>

      <h1 className="text-4xl font-bold leading-[1.15] tracking-tight text-[#14213d] sm:text-5xl lg:text-[58px]">
        Professional Website Development Services in{" "}
        <span className="text-[#3155a5]">Surrey</span>
      </h1>

      <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
        Build a powerful online presence with custom, SEO-friendly websites.
        We create fast, responsive and conversion-focused websites that help
        your business grow.
      </p>

      {/* Buttons */}
      <div className="mt-9 flex flex-wrap gap-4">
        <a
          href="#contact"
          className="inline-flex items-center justify-center gap-3 rounded-xl bg-[#3155a5] px-7 py-4 font-semibold text-white shadow-lg shadow-blue-900/15 transition hover:-translate-y-1 hover:bg-[#25458c]"
        >
          Get a Free Consultation
          <ArrowRight size={19} />
        </a>

        <a
          href="#portfolio"
          className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-7 py-4 font-semibold text-[#14213d] transition hover:border-[#3155a5] hover:text-[#3155a5]"
        >
          Explore Our Work
        </a>
      </div>

      {/* Trust indicators */}
      <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4 border-t border-slate-200 pt-7">
        {[
          "Custom Website Design",
          "SEO Optimized",
          "Mobile Responsive",
        ].map((item) => (
          <div key={item} className="flex items-center gap-2 text-sm font-medium text-slate-600">
            <CheckCircle2 size={18} className="text-[#3155a5]" />
            {item}
          </div>
        ))}
      </div>
    </div>

    {/* Right Side */}
    <div className="relative mx-auto w-full max-w-xl">
      {/* Image */}
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-3 shadow-[0_25px_70px_-25px_rgba(15,35,75,0.25)]">
        <img
          src={IMG.hero}
          alt="Professional website development services in Surrey"
          className="h-[280px] w-full rounded-2xl object-cover sm:h-[350px]"
        />
      </div>

      {/* Floating feature card */}
      <div className="absolute -bottom-7 -left-3 flex items-center gap-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-xl sm:-left-8">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-[#3155a5]">
          <CheckCircle2 size={25} />
        </div>
        <div>
          <p className="font-bold text-[#14213d]">Built for Growth</p>
          <p className="mt-1 text-xs text-slate-500">Modern & performance focused</p>
        </div>
      </div>

      <div className="absolute -right-3 -top-5 -z-10 h-40 w-40 rounded-full bg-blue-200/50 blur-3xl" />
    </div>
  </div>
</section>





      {/* RATINGS */}
      <section className="mx-auto grid max-w-4xl grid-cols-3 divide-x divide-gray-200 px-5 py-7 text-center">
        {[["Google", "150+ Reviews", "text-blue-500"], ["Clutch", "100+ Reviews", "text-slate-800"], ["UpCity", "Top Rated Agency", "text-orange-700"]].map(([n, r, c]) => (
          <div key={n} className="flex flex-col items-center gap-1">
            <p className={`text-xl font-black sm:text-3xl ${c}`}>{n}</p>
            <p className="text-xs font-semibold">{r}</p>
            <Stars />
          </div>
        ))}
      </section>

      {/* PORTFOLIO SLIDER */}
      <section id="portfolio" className="mx-auto max-w-5xl px-5 py-8">
        <h2 className={h2}>Our <span className={teal}>Surrey</span> Website Development Clients Get <span className={teal}>Real Results</span></h2>
        <div className="mt-6 flex items-center gap-3">
          <button onClick={() => move(-1)} aria-label="Previous project" className="rounded-full bg-[#e3efe6] p-2"><ChevronLeft size={20} /></button>
          <div className="grid flex-1 items-center gap-6 rounded-xl border border-[#eee6d3] bg-white/60 p-5 md:grid-cols-2">
            <div className="relative">
              <img src={project.image} alt={project.title} className="h-52 w-full rounded-lg object-contain" />
              <Play size={44} className="absolute inset-0 m-auto rounded-full bg-white p-3 text-gray-800 shadow" />
            </div>
            <div>
              <h3 className="text-lg font-extrabold">{project.title}</h3>
              <p className="mt-2 text-sm text-gray-600">{project.text}</p>
              <div className="mt-5 flex divide-x divide-gray-300">
                {[[project.enquiries, "Website Enquiries"], [project.traffic, "Organic Traffic"]].map(([v, l]) => (
                  <div key={l} className="px-5 first:pl-0">
                    <p className="text-2xl font-black text-teal-700">{v}</p>
                    <p className="text-xs font-semibold">{l}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <button onClick={() => move(1)} aria-label="Next project" className="rounded-full bg-[#e3efe6] p-2"><ChevronRight size={20} /></button>
        </div>
        <div className="mt-3 flex justify-center gap-2">
          {PROJECTS.map((p, i) => (
            <button key={p.title} onClick={() => setSlide(i)} aria-label={`Project ${i + 1}`} className={`h-2.5 w-2.5 rounded-full ${i === slide ? "bg-teal-700" : "bg-gray-300"}`} />
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="mx-auto max-w-6xl px-5 py-8">
        <h2 className={h2}>What Our <span className={teal}>Surrey</span> Clients Say</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {REVIEWS.map(([name, text]) => (
            <div key={name} className="rounded-lg border border-[#eee6d3] bg-white p-5">
              <Stars />
              <p className="mt-3 text-sm leading-6">“{text}”</p>
              <div className="mt-4 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#b93c32] font-bold text-white">{name[0]}</span>
                <div className="text-xs"><p className="font-bold">{name}</p><p className="text-gray-500">Surrey, BC</p></div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA WITH ZIGZAG EDGE */}
      <section
        className="bg-[#c4553a] px-5 pb-12 pt-8 text-center text-white"
        style={{ clipPath: `polygon(0 0,100% 0,${Array.from({ length: 49 }, (_, i) => `${100 - (i * 100) / 48}% ${i % 2 ? "100%" : "calc(100% - 14px)"}`).join(",")})` }}
      >
        <h2 className="mx-auto max-w-2xl text-2xl font-extrabold sm:text-3xl">Ready to Build a High-Performing Website for Your Surrey Business?</h2>
        <p className="my-3 text-sm">Let’s discuss your project and get a personalised proposal.</p>
        <a href="#contact" className={yellow}>Get Free Consultation <ArrowRight size={16} /></a>
      </section>

      {/* SERVICES */}
      <section className="mx-auto max-w-6xl px-5 py-10">
        <h2 className={h2}>Our Website Development Services in <span className={teal}>Surrey</span></h2>
        <p className="mt-2 text-center text-sm">End-to-end web solutions to help Surrey businesses build, grow and sell online.</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map(([Icon, title, text, color]) => (
            <div key={title} className="flex gap-4 rounded-lg border border-[#eee6d3] bg-white p-5">
              <Icon size={40} strokeWidth={1.6} className={`shrink-0 ${color}`} />
              <div>
                <h3 className="text-sm font-extrabold">{title}</h3>
                <p className="mt-2 text-xs leading-5 text-gray-600">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="mx-auto grid max-w-6xl gap-8 px-5 py-8 lg:grid-cols-[1fr_2.2fr]">
        <div>
          <h2 className="text-3xl font-extrabold leading-tight">Why Choose Digital Paaji for Website Development in <span className={teal}>Surrey?</span></h2>
          <p className="my-4 text-sm leading-6">We combine design, technology and marketing insights to build websites that not only look great but also generate real business results for Surrey companies.</p>
          <a href="#contact" className={yellow}>Get to Know Us <ArrowRight size={16} /></a>
        </div>
        <div className="grid sm:grid-cols-3">
          {BENEFITS.map(([Icon, title, text]) => (
            <div key={title} className="border-b border-l border-[#e8e0cc] p-4 text-center">
              <Icon size={34} className="mx-auto text-[#5f8f2f]" />
              <h3 className="mt-2 text-sm font-extrabold">{title}</h3>
              <p className="mt-2 text-xs leading-5 text-gray-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* RELATED SERVICES */}
      <section className="mx-auto max-w-6xl px-5 py-6">
        <div className="grid gap-6 rounded-xl bg-[#e4f1ec] p-6 lg:grid-cols-[220px_1fr]">
          <div>
            <p className="text-xs font-bold uppercase text-teal-800">Explore More</p>
            <h2 className="mt-2 text-2xl font-extrabold text-[#b93c32]">Related Services & Surrey Areas</h2>
          </div>
          <div>
            <p className="mb-3 text-sm">Discover our other services and location pages to find the right solution for your business.</p>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {RELATED.map(([Icon, label]) => (
                <a key={label} href="#contact" className="flex items-center gap-2 rounded-md border border-teal-600/30 bg-white p-3 text-xs font-bold">
                  <Icon size={22} className="shrink-0 text-teal-700" />{label} →
                </a>
              ))}
            </div>
            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              {AREAS.map((a) => (
                <a key={a} href="#contact" className="flex items-center gap-2 rounded-md border border-teal-600/30 bg-white p-3 text-xs font-bold">
                  <MapPin size={20} className="shrink-0 text-teal-700" />Website Development in {a} →
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* RECOGNITION */}
      <section className="mx-auto grid max-w-6xl items-center gap-6 px-5 py-8 md:grid-cols-[1fr_1.3fr_1fr]">
        <div>
          <h2 className="text-2xl font-extrabold">Recognized for <span className="block text-[#b93c32]">Digital Excellence</span></h2>
          <p className="mt-2 text-sm">Our work and results have been recognized by leading industry platforms.</p>
        </div>
        <div className="flex items-center justify-center gap-8">
          <img src={IMG.clutch} alt="Clutch top digital marketing agency badge" className="h-32 object-contain" />
          <img src={IMG.award} alt="National Excellence Award badge" className="h-32 object-contain" />
        </div>
        <ul className="space-y-3 text-xs font-semibold">
          {["Top-Rated Agency on Clutch", "National Excellence Award Winner", "Trusted by Businesses in Surrey & Beyond"].map((t) => (
            <li key={t} className="flex gap-2"><Award size={16} className="shrink-0 text-green-700" />{t}</li>
          ))}
        </ul>
      </section>

      {/* CONTACT */}
      <section id="contact" className="bg-[#f3efe2] px-5 pt-10">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1fr_2fr]">
          <div className="flex flex-col justify-between gap-6">
            <div>
              <h2 className="text-3xl font-extrabold leading-tight">Get My <span className={teal}>FREE</span> Website Development Proposal for <span className={teal}>Surrey</span></h2>
              <p className="mt-3 text-sm">Share your requirements and our team will get back with a customised plan and quote for your business.</p>
            </div>
            <img src={IMG.skyline} alt="" className="w-full" />
          </div>

          <form onSubmit={submit} className="mb-10 grid gap-3 self-start rounded-xl bg-white p-6 shadow-lg sm:grid-cols-2">
            {input("name", "Full Name *")}
            {input("company", "Business Name", "text", false)}
            {input("email", "Email Address *", "email")}
            {input("phone", "Phone Number *", "tel")}
            {select("type", "Type of Website *", TYPES)}
            {select("budget", "Your Budget (Optional)", BUDGETS, false)}
            <textarea name="message" rows={3} value={data.message} onChange={set} aria-label="Project details"
              placeholder="Project Details (Optional): tell us about your business and what you need..." className={`${field} sm:col-span-2`} />
            <div className="overflow-x-auto sm:col-span-2">
              <ReCAPTCHA ref={captchaRef} sitekey="6LfoGd8qAAAAANWvQKJiISV63MNjHqqRy54ORMJ-" onChange={(t) => setToken(t || "")} />
            </div>
            <button disabled={sending} className={`${red} sm:w-fit`}>{sending ? "Sending..." : "Submit Request"} <ArrowRight size={16} /></button>
            <p className="flex items-center gap-2 text-xs text-gray-500 sm:col-span-2"><ShieldCheck size={15} />Your information is safe with us. We don’t share it with anyone.</p>
          </form>
        </div>
      </section>
    </main>
  );
}