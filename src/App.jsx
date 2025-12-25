"use client";
import React, { useState, useEffect, useRef } from 'react';
import { 
  ArrowRight, 
  BarChart3, 
  CheckCircle2, 
  Clock, 
  Code2, 
  Instagram, 
  Layout, 
  Linkedin, 
  Mail,
  Menu, 
  MessageSquare, 
  PenTool, 
  Send, 
  Target, 
  Users, 
  X 
} from 'lucide-react';
import { useScroll, useTransform, motion } from "framer-motion";

/* --- 1. Global Utilities & Helpers --- */

const scrollToSection = (id) => {
  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
};

/* --- 2. Texture & Lighting Components --- */

const Noise = () => (
  <div 
    className="fixed inset-0 z-[50] pointer-events-none opacity-[0.06]"
    style={{ 
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        mixBlendMode: 'overlay' 
    }}
  />
);

const Grid = ({ className = "" }) => (
  <div 
    className={`absolute inset-0 -z-10 h-full w-full ${className}`}
    style={{
      backgroundImage: `linear-gradient(to right, rgba(255, 255, 255, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.08) 1px, transparent 1px)`,
      backgroundSize: '40px 40px',
      maskImage: 'radial-gradient(ellipse 90% 60% at 50% 10%, #000 60%, transparent 100%)'
    }}
  />
);

const Spotlight = ({ className = "" }) => (
  <div className={`absolute -top-40 left-0 md:left-60 w-full h-full z-0 pointer-events-none ${className}`}>
     <div className="relative w-full h-full max-w-7xl mx-auto">
        <div className="absolute top-0 left-[-20%] w-[140%] h-[600px] bg-gradient-to-b from-indigo-500/10 via-indigo-500/5 to-transparent blur-[100px] transform -skew-y-6 rounded-full mix-blend-screen" />
        <div className="absolute top-[-100px] right-[-10%] w-[800px] h-[600px] bg-purple-500/10 blur-[120px] rounded-full mix-blend-screen" />
     </div>
  </div>
);

const AmbientLight = ({ className = "", color = "bg-indigo-500" }) => (
    <div className={`absolute w-[600px] h-[600px] rounded-full blur-[120px] opacity-15 mix-blend-screen pointer-events-none ${color} ${className}`} />
);

/* --- 3. Shared Components --- */

const Button = ({ children, primary, onClick, className = "" }) => (
  <button
    onClick={onClick}
    className={`
      px-8 py-4 rounded-full font-medium transition-all duration-300 flex items-center gap-2 group tracking-wide text-sm relative overflow-hidden
      ${primary 
        ? "bg-white text-black hover:scale-105 shadow-[0_0_30px_rgba(255,255,255,0.15)] hover:shadow-[0_0_40px_rgba(255,255,255,0.3)]" 
        : "border border-white/20 text-white hover:bg-white/5 hover:border-white/40"}
      ${className}
    `}
  >
    <span className="relative z-10 flex items-center gap-2">
      {children}
      {primary && <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
    </span>
    {primary && <div className="absolute inset-0 bg-gradient-to-r from-gray-100 to-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />}
  </button>
);

// Reverted to Premium White Gradient Heading
const SectionHeading = ({ sub, title, center = true }) => (
  <div className={`mb-24 ${center ? "text-center flex flex-col items-center" : "text-left"} relative z-10`}>
    <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-indigo-500/20 rounded-full blur-[60px] -z-10`} />
    
    <span className="inline-flex items-center gap-2 py-1.5 px-5 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold tracking-[0.25em] text-indigo-300 uppercase mb-8 backdrop-blur-md shadow-[0_0_15px_rgba(99,102,241,0.1)]">
      <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse shadow-[0_0_8px_#818cf8]"></span>
      {sub}
    </span>
    
    <h2 className="text-5xl md:text-7xl font-semibold text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-white/40 leading-[1.1] tracking-tight max-w-4xl">
      {title}
    </h2>
  </div>
);

const Card = ({ title, desc, icon: Icon, number }) => (
  <div className="group relative p-10 rounded-3xl bg-zinc-900/40 border border-white/5 hover:border-white/10 transition-all duration-300 hover:-translate-y-2 overflow-hidden h-full backdrop-blur-sm">
    <div 
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" 
        style={{
            backgroundImage: `linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px)`,
            backgroundSize: '20px 20px'
        }}
    />
    <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-out" />
    <div className="relative z-10 flex flex-col h-full">
      <div className="flex justify-between items-start mb-8">
        <div className="p-4 bg-white/5 rounded-2xl text-white group-hover:bg-white group-hover:text-black transition-colors duration-300 shadow-lg group-hover:shadow-indigo-500/20">
          <Icon size={24} strokeWidth={1.5} />
        </div>
        {number && <span className="text-5xl font-bold text-white/5 group-hover:text-white/10 transition-colors duration-300 font-serif">{number}</span>}
      </div>
      <h3 className="text-2xl font-light text-white mb-4 tracking-tight">{title}</h3>
      <p className="text-gray-400 leading-relaxed text-sm font-light opacity-80 group-hover:opacity-100 transition-opacity">{desc}</p>
    </div>
  </div>
);

/* --- 4. Timeline Component --- */

const Timeline = ({ data }) => {
  const ref = useRef(null);
  const containerRef = useRef(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (ref.current) {
      const rect = ref.current.getBoundingClientRect();
      setHeight(rect.height);
    }
  }, [ref]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 10%", "end 50%"],
  });

  const heightTransform = useTransform(scrollYProgress, [0, 1], [0, height]);
  const opacityTransform = useTransform(scrollYProgress, [0, 0.1], [0, 1]);

  return (
    <div
      className="w-full bg-zinc-950 font-sans md:px-10 relative overflow-hidden"
      ref={containerRef}
    >
      <Grid className="opacity-20" /> 
      <AmbientLight className="top-20 left-0 bg-purple-600/20" />
      
      <div className="max-w-7xl mx-auto py-20 px-4 md:px-8 lg:px-10 relative z-10">
        <SectionHeading sub="Methodology" title="The Growth Protocol" center={false} />
        <p className="text-zinc-400 text-sm md:text-base max-w-sm border-l-2 border-indigo-500/30 pl-4 -mt-10 mb-20">
          We don't rely on luck. We follow a proven, data-backed roadmap to take your brand from obscurity to market dominance.
        </p>
      </div>

      <div ref={ref} className="relative max-w-7xl mx-auto pb-20 z-10">
        {data.map((item, index) => (
          <div key={index} className="flex justify-start pt-10 md:pt-40 md:gap-10">
            <div className="sticky flex flex-col md:flex-row z-40 items-center top-40 self-start max-w-xs lg:max-w-sm md:w-full">
              <div className="h-10 absolute left-3 md:left-3 w-10 rounded-full bg-black flex items-center justify-center border border-white/10">
                <div className="h-4 w-4 rounded-full bg-indigo-500 border border-indigo-400 p-2 shadow-[0_0_15px_rgba(99,102,241,0.5)]" />
              </div>
              <h3 className="hidden md:block text-xl md:pl-20 md:text-5xl font-bold text-zinc-500 ">
                {item.title}
              </h3>
            </div>

            <div className="relative pl-20 pr-4 md:pl-4 w-full">
              <h3 className="md:hidden block text-2xl mb-4 text-left font-bold text-zinc-500">
                {item.title}
              </h3>
              {item.content}
            </div>
          </div>
        ))}
        <div
          style={{ height: height + "px" }}
          className="absolute md:left-8 left-8 top-0 overflow-hidden w-[2px] bg-[linear-gradient(to_bottom,var(--tw-gradient-stops))] from-transparent from-[0%] via-zinc-800 to-transparent to-[99%] [mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_90%,transparent_100%)]"
        >
          <motion.div
            style={{ height: heightTransform, opacity: opacityTransform }}
            className="absolute inset-x-0 top-0 w-[2px] bg-gradient-to-t from-purple-500 via-indigo-500 to-transparent from-[0%] via-[10%] rounded-full"
          />
        </div>
      </div>
    </div>
  );
};

/* --- 5. Page Sections --- */

const HomeSection = ({ openCalendly, scrollToSection }) => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      <Spotlight />
      <Grid className="opacity-25" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/80 pointer-events-none" />

      <div className="container mx-auto px-6 text-center relative z-10">
        <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white/5 border border-white/10 text-xs font-medium tracking-wide text-gray-300 mb-10 backdrop-blur-xl shadow-2xl">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          Boost & Elevate: Accepting New Partners for Q3 2024
        </div>
        
        <div>
          <h1 className="text-5xl md:text-8xl font-bold text-white tracking-tighter mb-8 leading-[1.05]">
            Turn Your Online Presence <br />
            {/* Reverted Hero Gradient */}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-200 via-white to-purple-200">
              Into Real Profit.
            </span>
          </h1>
          <p className="text-lg md:text-2xl text-gray-400 max-w-2xl mx-auto mb-12 leading-relaxed font-light">
            At <strong>Boost & Elevate</strong>, we help ambitious businesses get more customers through strategic social media and high-converting websites. Simple strategies. Real results.
          </p>
        </div>
        
        <div className="flex flex-col md:flex-row items-center justify-center gap-6">
          <Button primary onClick={openCalendly}>
            Book a Free Strategy Call
          </Button>
          <Button onClick={() => scrollToSection('work')}>
            See Our Results
          </Button>
        </div>

        <div className="mt-32 pt-10 border-t border-white/5 relative">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-black px-4 text-xs text-gray-600 uppercase tracking-widest font-medium">Trusted By</div>
          <div className="flex flex-wrap justify-center gap-10 md:gap-20 opacity-50 grayscale hover:grayscale-0 transition-all duration-300">
            {[
              'ApplyNow Tech School', 
              'Indori Job Factory', 
              'Shiyanka Rehab', 
              'Saarthi Andaman'
            ].map((brand, i) => (
              <span key={brand} className="text-lg md:text-xl font-bold text-white/40 font-serif tracking-tight hover:text-white/80 transition-colors cursor-default">
                {brand}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const ProblemSection = () => {
  return (
    <div className="py-32 bg-black relative overflow-hidden">
      <Grid className="opacity-10" />
      <AmbientLight className="right-0 top-1/2 -translate-y-1/2 bg-rose-600/10" />
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-20 items-center">
          <div>
            <SectionHeading sub="The Reality" title="But Is It Paying Off?" center={false} />
            <p className="text-gray-400 mb-8 font-light leading-relaxed text-lg -mt-10">
              Most businesses treat social media like a checklist—they post, they hope, and they wait. But hope isn't a strategy. If your website and Instagram aren't bringing you paying customers, they are just expensive hobbies.
            </p>
            <ul className="space-y-5 mt-10">
              {[
                "Confusing messages that push customers away",
                "Websites that look good but don't sell anything",
                "Getting 'likes' that never turn into money"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-4 text-gray-400">
                  <div className="mt-1 w-5 h-5 rounded-full bg-red-500/10 flex items-center justify-center flex-shrink-0 border border-red-500/20">
                    <X className="text-red-400 w-3 h-3" /> 
                  </div>
                  <span className="text-sm leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="relative p-12 rounded-[2rem] bg-zinc-900/50 border border-white/5 backdrop-blur-md overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(#ffffff05_1px,transparent_1px)] [background-size:16px_16px] opacity-20"></div>
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/20 rounded-full blur-[50px] -z-10" />
            <div className="absolute -top-4 -right-4 bg-indigo-600 text-white px-6 py-2 rounded-full text-sm font-semibold shadow-xl border border-indigo-500 transform rotate-3">
              The Result?
            </div>
            <p className="text-2xl text-gray-200 italic leading-relaxed font-serif relative z-10">
              "We had a great product, but nobody knew why they should buy it. The team at Boost & Elevate fixed our message, and our sales doubled in 3 months."
            </p>
            <div className="mt-10 flex items-center gap-5 border-t border-white/5 pt-8 relative z-10">
              <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-gray-700 to-gray-600 ring-2 ring-white/10" />
              <div>
                <p className="text-white font-medium">Founder, SaaS Startup</p>
                <p className="text-xs text-gray-500 uppercase tracking-wider mt-1">Partner since 2023</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const CompetenciesSection = ({ scrollToSection }) => (
  <div className="py-32 relative">
    <AmbientLight className="top-20 left-[-200px] bg-blue-500/10" />
    <div className="container mx-auto px-6 relative z-10">
      <SectionHeading 
        sub="What We Do" 
        title="We Bridge The Gap Between Content And Sales" 
      />
      <div className="grid md:grid-cols-3 gap-8">
        <Card 
          title="Social Media Growth" 
          desc="We don't just post pictures. We build an audience that trusts you and actually wants to buy what you sell."
          icon={Instagram}
        />
        <Card 
          title="Websites That Sell" 
          desc="Turn casual visitors into paying clients with a fast, modern website built for conversions, not just looks."
          icon={Layout}
        />
        <Card 
          title="Content Creation" 
          desc="Look like a market leader instantly. We create professional content that tells your story perfectly."
          icon={PenTool}
        />
      </div>
      <div className="mt-20 text-center">
        <button 
          onClick={() => scrollToSection('services')}
          className="group text-gray-500 hover:text-white transition-colors text-xs tracking-[0.2em] uppercase border-b border-transparent hover:border-white pb-2"
        >
          See How It Works <ArrowRight className="inline-block w-3 h-3 ml-2 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  </div>
);

const ServicesSection = ({ scrollToSection }) => {
  return (
    <section id="services" className="py-32 bg-zinc-950 relative overflow-hidden">
      <Grid className="opacity-10" />
      <AmbientLight className="top-1/4 left-[-200px] bg-indigo-500/20" />
      <AmbientLight className="bottom-1/4 right-[-200px] bg-purple-500/20" />
      
      <div className="container mx-auto px-6 relative z-10">
        <SectionHeading sub="Services" title="How We Help You Grow" />
        <div className="space-y-40">
          {/* Service 1 */}
          <div className="grid md:grid-cols-2 gap-20 items-center">
            <div className="order-2 md:order-1">
              <div className="p-4 bg-indigo-500/5 inline-block rounded-2xl mb-10 text-indigo-400 border border-indigo-500/20">
                <Target size={32} strokeWidth={1.5} />
              </div>
              <h3 className="text-4xl font-light text-white mb-8">Social Media Management</h3>
              <p className="text-gray-400 mb-10 leading-relaxed font-light text-lg">
                Stop guessing what to post. We handle your entire social media strategy, content creation, and community engagement. You focus on running your business; we focus on getting you seen.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8 mb-12">
                {['Profile Optimization', 'Weekly Content Calendar', 'Community Engagement', 'Monthly Growth Reports'].map(item => (
                  <div key={item} className="flex items-center gap-3 text-gray-300 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-indigo-500 flex-shrink-0" /> {item}
                  </div>
                ))}
              </div>
              <Button onClick={() => scrollToSection('book')}>Fix My Social Media</Button>
            </div>
            <div className="order-1 md:order-2 h-[600px] rounded-2xl relative overflow-hidden group border border-white/5">
               <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center opacity-40 grayscale group-hover:scale-105 transition-transform duration-[1.5s]"></div>
               <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent"></div>
            </div>
          </div>

          {/* Service 2 */}
          <div className="grid md:grid-cols-2 gap-20 items-center">
            <div className="h-[600px] rounded-2xl relative overflow-hidden group border border-white/5">
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1547658719-da2b51169166?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center opacity-40 grayscale group-hover:scale-105 transition-transform duration-[1.5s]"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent"></div>
            </div>
            <div>
               <div className="p-4 bg-purple-500/5 inline-block rounded-2xl mb-10 text-purple-400 border border-purple-500/20">
                <Code2 size={32} strokeWidth={1.5} />
              </div>
              <h3 className="text-4xl font-light text-white mb-8">High-Converting Websites</h3>
              <p className="text-gray-400 mb-10 leading-relaxed font-light text-lg">
                Your website is your 24/7 salesperson. If it's confusing or slow, you're losing money. We build fast, beautiful websites designed with one goal: getting the visitor to click "Buy" or "Book".
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8 mb-12">
                {['User-Friendly Design', 'Mobile Responsive', 'Fast Loading Speed', 'SEO Optimization'].map(item => (
                  <div key={item} className="flex items-center gap-3 text-gray-300 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-purple-500 flex-shrink-0" /> {item}
                  </div>
                ))}
              </div>
              <Button onClick={() => scrollToSection('book')}>Improve My Website</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const ProcessSection = () => {
  const data = [
    {
      title: "Step 1: Discovery",
      content: (
        <div className="space-y-6">
          <p className="text-zinc-400 text-base font-light leading-relaxed">
            We don't guess. We dig deep. We start by analyzing your business, your competitors, and your current digital footprint to find the "leaks" in your system.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
             <div className="p-4 bg-zinc-900/50 border border-white/10 rounded-xl flex items-center gap-4 group hover:bg-white/5 transition-colors cursor-default">
                <div className="p-2.5 bg-indigo-500/10 rounded-lg text-indigo-400 group-hover:text-indigo-300 transition-colors">
                  <Target size={20} strokeWidth={1.5} />
                </div>
                <div>
                  <h5 className="text-white text-sm font-medium">Audience Profiling</h5>
                  <p className="text-zinc-500 text-xs">Deep ICP Analysis</p>
                </div>
             </div>
             <div className="p-4 bg-zinc-900/50 border border-white/10 rounded-xl flex items-center gap-4 group hover:bg-white/5 transition-colors cursor-default">
                <div className="p-2.5 bg-purple-500/10 rounded-lg text-purple-400 group-hover:text-purple-300 transition-colors">
                  <Users size={20} strokeWidth={1.5} />
                </div>
                <div>
                  <h5 className="text-white text-sm font-medium">Competitor Audit</h5>
                  <p className="text-zinc-500 text-xs">Market Gap Identification</p>
                </div>
             </div>
          </div>
        </div>
      ),
    },
    {
      title: "Step 2: Strategy",
      content: (
        <div className="space-y-6">
          <p className="text-zinc-400 text-base font-light leading-relaxed">
            We build a custom roadmap. No generic templates. We design a content and website strategy specifically tailored to convert your ideal customers.
          </p>
          <div className="bg-zinc-900/50 border border-white/10 rounded-xl p-5 hover:border-indigo-500/30 transition-colors">
             <div className="flex items-center justify-between mb-4 border-b border-white/5 pb-3">
                <span className="text-white text-sm font-medium flex items-center gap-2">
                   <PenTool size={16} className="text-indigo-400" /> 
                   Strategic Deliverables
                </span>
                <span className="text-xs bg-indigo-500/10 text-indigo-400 px-2 py-1 rounded">High Priority</span>
             </div>
             <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm text-zinc-400">
                   <div className="w-1.5 h-1.5 rounded-full bg-indigo-500"></div> 90-Day Growth Roadmap
                </div>
                <div className="flex items-center gap-3 text-sm text-zinc-400">
                   <div className="w-1.5 h-1.5 rounded-full bg-purple-500"></div> Visual Identity System
                </div>
                <div className="flex items-center gap-3 text-sm text-zinc-400">
                   <div className="w-1.5 h-1.5 rounded-full bg-pink-500"></div> Content Pillar Definition
                </div>
             </div>
          </div>
        </div>
      ),
    },
    {
      title: "Step 3: Launch",
      content: (
        <div className="space-y-6">
          <p className="text-zinc-400 text-base font-light leading-relaxed">
            Execution mode. We deploy the systems, publish high-quality content, and launch the new website. This is where your brand transforms visually.
          </p>
          <div className="space-y-3">
             <div className="flex items-center gap-4 bg-zinc-900/30 border border-white/5 p-3 rounded-lg">
                <div className="bg-emerald-500/10 p-1.5 rounded-full text-emerald-500">
                   <CheckCircle2 size={16} />
                </div>
                <span className="text-zinc-300 text-sm">Website & Funnel Go-Live</span>
             </div>
             <div className="flex items-center gap-4 bg-zinc-900/30 border border-white/5 p-3 rounded-lg">
                <div className="bg-emerald-500/10 p-1.5 rounded-full text-emerald-500">
                   <CheckCircle2 size={16} />
                </div>
                <span className="text-zinc-300 text-sm">Social Content Deployment</span>
             </div>
             <div className="flex items-center gap-4 bg-zinc-900/30 border border-white/5 p-3 rounded-lg">
                <div className="bg-emerald-500/10 p-1.5 rounded-full text-emerald-500">
                   <CheckCircle2 size={16} />
                </div>
                <span className="text-zinc-300 text-sm">Tracking Systems Activated</span>
             </div>
          </div>
        </div>
      ),
    },
    {
      title: "Step 4: Scale",
      content: (
        <div className="space-y-6">
          <p className="text-zinc-400 text-base font-light leading-relaxed">
            We don't stop at launch. We track the data, identify top-performing assets, and double down on them to maximize your ROI.
          </p>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gradient-to-br from-indigo-900/20 to-zinc-900 border border-indigo-500/20 p-5 rounded-xl text-center">
               <div className="text-3xl font-bold text-white mb-1">2.5x</div>
               <div className="text-indigo-300 text-xs uppercase tracking-wider">Avg. Traffic Lift</div>
            </div>
            <div className="bg-gradient-to-br from-purple-900/20 to-zinc-900 border border-purple-500/20 p-5 rounded-xl text-center">
               <div className="text-3xl font-bold text-white mb-1">40%</div>
               <div className="text-purple-300 text-xs uppercase tracking-wider">CAC Reduction</div>
            </div>
          </div>
        </div>
      ),
    },
  ];

  return (
    <section id="process" className="bg-zinc-950">
      <Timeline data={data} />
    </section>
  );
};

const WorkSection = () => (
  <section id="work" className="py-32 relative overflow-hidden">
    <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-indigo-600/5 rounded-full blur-[120px] -z-10 mix-blend-screen pointer-events-none" />
    <AmbientLight className="bottom-0 right-0 bg-blue-500/10" />
    <div className="container mx-auto px-6">
      <SectionHeading sub="Case Studies" title="Real Results For Real Clients" />
      
      <div className="space-y-32">
        {[
          {
            client: "ApplyNow Tech School",
            type: "EdTech & Education",
            desc: "They were struggling to stand out among generic coding schools. We clarified their message and fixed their student signup flow.",
            result: "200% Increase in student leads. Cost to acquire a student dropped by 40%.",
            tags: ["Lead Gen", "Brand Strategy", "Funnel Design"],
            image: "bg-indigo-950" 
          },
          {
            client: "Saarthi Andaman",
            type: "Premium Tourism",
            desc: "Needed a website that showed off the luxury of Andaman tourism, moving beyond cheap travel packages.",
            result: "Fully booked seasonal packages within just 3 weeks of the new site launch.",
            tags: ["Visual Storytelling", "Instagram Growth", "Web Design"],
            image: "bg-emerald-950"
          }
        ].map((study, i) => (
          <div key={i} className="group grid md:grid-cols-2 gap-0 border border-white/5 bg-zinc-900/20 rounded-2xl overflow-hidden hover:border-white/10 transition-colors">
             <div className={`min-h-[400px] ${study.image} relative overflow-hidden`}>
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center backdrop-blur-sm group-hover:backdrop-blur-none transition-all duration-700">
                    <span className="text-white/20 font-serif italic text-6xl opacity-100 group-hover:opacity-0 transition-opacity duration-300">Preview</span>
                </div>
             </div>
             <div className="p-12 md:p-20 flex flex-col justify-center">
               <div className="flex gap-2 mb-8">
                 {study.tags.map(tag => (
                   <span key={tag} className="text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 bg-white/5 border border-white/5 rounded-full text-gray-400">{tag}</span>
                 ))}
               </div>
               <h3 className="text-4xl font-light text-white mb-2">{study.client}</h3>
               <p className="text-indigo-400 mb-10 font-medium text-sm tracking-wide">{study.type}</p>
               
               <div className="space-y-8 mb-12 border-l border-white/10 pl-8">
                 <div>
                   <p className="text-[10px] uppercase text-gray-500 tracking-[0.25em] mb-3">The Problem</p>
                   <p className="text-gray-300 font-light leading-relaxed text-lg">{study.desc}</p>
                 </div>
                 <div>
                   <p className="text-[10px] uppercase text-gray-500 tracking-[0.25em] mb-3">The Outcome</p>
                   <p className="text-white font-medium text-xl">{study.result}</p>
                 </div>
               </div>
               <div className="text-right">
                 <button className="text-sm text-gray-500 hover:text-white transition-colors flex items-center gap-2 ml-auto group/btn">
                    Read Success Story <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                 </button>
               </div>
             </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const AboutSection = () => (
  <section id="about" className="py-32 relative overflow-hidden">
     <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-900/10 rounded-full blur-[100px] -z-10" />
     <AmbientLight className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-indigo-500/10" />
     
    <div className="container mx-auto px-6 max-w-6xl">
      <SectionHeading sub="About Us" title="We Want You To Win" />
      
      <div className="text-center mb-24 -mt-16">
        <p className="text-xl text-gray-400 leading-relaxed max-w-3xl mx-auto font-light">
          Big agencies treat you like a number. We treat you like a partner. <strong>Boost & Elevate</strong> is a dedicated team obsessed with helping you grow.
        </p>
      </div>

      <div className="bg-zinc-900/50 border border-white/5 rounded-[3rem] p-10 md:p-20 flex flex-col md:flex-row gap-20 items-center backdrop-blur-md relative overflow-hidden">
        <Grid className="opacity-10 z-0" />
        
        <div className="w-56 h-56 md:w-72 md:h-72 rounded-full bg-zinc-800 flex-shrink-0 border-2 border-indigo-500/30 overflow-hidden relative shadow-2xl">
             <img
    src="/public/pfp.jpg"
    alt="Kritagya Jaiswal"
    className="w-full h-full object-cover"
  />
        </div>
        <div className="text-center md:text-left flex-1 z-10">
          <div className="mb-8">
            <h3 className="text-4xl font-bold text-white mb-2">Kritagya Jaiswal</h3>
            <p className="text-indigo-400 text-xs uppercase tracking-[0.25em] font-semibold">Founder, Boost & Elevate</p>
          </div>
          
          <div className="space-y-8 text-gray-400 font-light leading-relaxed text-xl">
            <p>
              "I established <strong>Boost & Elevate</strong> because I saw too many businesses getting ripped off by complicated marketing jargon. They were spending money but not making any back."
            </p>
            <p>
              "We keep things simple. We focus on what actually works to get you more sales and build a brand people trust. My team and I are here to be your partners in growth."
            </p>
          </div>

          <div className="flex justify-center md:justify-start gap-4 mt-8 flex-wrap">
            <a href="https://www.linkedin.com/in/kritagyajaiswal19/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-indigo-400 hover:text-white transition-colors font-medium border border-white/5 bg-white/5 px-4 py-2 rounded-full hover:bg-white/10">
              <Linkedin size={16} /> LinkedIn Profile
            </a>
            <a href="mailto:kritagya1905@gmail.com" className="inline-flex items-center gap-2 text-sm text-emerald-400 hover:text-white transition-colors font-medium border border-white/5 bg-white/5 px-4 py-2 rounded-full hover:bg-white/10">
              <Mail size={16} /> Email Me
            </a>
            {/* <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-pink-400 hover:text-white transition-colors font-medium border border-white/5 bg-white/5 px-4 py-2 rounded-full hover:bg-white/10">
              <Instagram size={16} /> Instagram
            </a> */}
            
          </div>
          
          {/* <div className="flex justify-center md:justify-start gap-16 mt-12 border-t border-white/5 pt-10">
             <div className="text-center md:text-left">
                <span className="block text-4xl font-bold text-white">4+</span>
                <span className="text-[10px] uppercase tracking-widest text-gray-500 mt-2 block">Years Experience</span>
             </div>
             <div className="text-center md:text-left">
                <span className="block text-4xl font-bold text-white">15+</span>
                <span className="text-[10px] uppercase tracking-widest text-gray-500 mt-2 block">Happy Clients</span>
             </div>
          </div> */}

        </div>
      </div>
    </div>
  </section>
);



const BookSection = ({ openCalendly }) => {
  return (
    <section id="book" className="py-32 relative overflow-hidden bg-black">
      {/* Texture - Fixed Opacity */}
      <Grid className="opacity-10 [mask-image:linear-gradient(to_bottom,transparent_0%,black_50%,transparent_100%)]" />
      
      {/* Immersive Background Glow - Updated with Cinematic Lighting */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-indigo-500/20 blur-[120px] rounded-full mix-blend-screen pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-500/10 blur-[100px] rounded-full mix-blend-screen pointer-events-none" />
      <AmbientLight className="bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-indigo-600/10 blur-[120px]" />

      <div className="container mx-auto px-6 max-w-5xl relative z-10 text-center">
        
        {/* Standardized Heading */}
        <SectionHeading sub="Contact" title="Scale Your Vision" />

        <div className="mb-20 -mt-16">
            <p className="text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto font-light leading-relaxed">
              We limit our active client list to ensure you get our full attention. 
              Let's see if we're the right fit to build your digital empire.
            </p>
        </div>

        {/* Simplified Flow Steps - LINE ANIMATION ONLY */}
        <div className="grid md:grid-cols-3 gap-12 mb-20 relative">
             {/* Connector Line (Desktop Only) - Animates from Left to Right */}
             <motion.div 
               initial={{ scaleX: 0, opacity: 0 }}
               whileInView={{ scaleX: 1, opacity: 1 }}
               viewport={{ once: true }}
               transition={{ duration: 1.5, ease: "easeInOut", delay: 0.2 }}
               className="hidden md:block absolute top-12 left-[16%] right-[16%] h-px bg-gradient-to-r from-transparent via-white/10 to-transparent border-t border-dashed border-white/20 z-0 origin-left"
             />

             {[
                { icon: Clock, title: "1. Schedule", desc: "Pick a time slot that fits your calendar." },
                { icon: MessageSquare, title: "2. The Chat", desc: "A casual 15-min call to see if we're a match." },
                { icon: Send, title: "3. The Plan", desc: "If we align, we build your growth roadmap." }
             ].map((item, i) => (
               <div key={i} className="relative z-10 flex flex-col items-center group">
                 <div className="w-24 h-24 rounded-full bg-zinc-900 border border-white/10 flex items-center justify-center mb-8 shadow-2xl group-hover:border-indigo-500/50 group-hover:bg-zinc-800 transition-all duration-300">
                    <item.icon size={32} strokeWidth={1} className="text-indigo-300" />
                 </div>
                 <h4 className="text-white text-xl font-medium mb-3">{item.title}</h4>
                 <p className="text-sm text-gray-500 max-w-[200px] leading-relaxed">{item.desc}</p>
               </div>
             ))}
        </div>

        <div className="flex flex-col items-center gap-8">
            <Button primary onClick={openCalendly} className="text-lg px-14 py-6 shadow-[0_0_40px_rgba(99,102,241,0.2)] hover:shadow-[0_0_60px_rgba(99,102,241,0.4)] bg-white text-black border-none transform hover:-translate-y-1">
              Book Your 15-Min Discovery Call
            </Button>
            <div className="flex items-center gap-3 text-xs text-gray-500 uppercase tracking-[0.2em] font-medium bg-white/5 px-4 py-2 rounded-full border border-white/5">
               <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_10px_#10b981]"></span>
               2 Slots Available This Week
            </div>
        </div>

      </div>
    </section>
  );
};

/* --- 6. Layout Components --- */

const Navbar = ({ scrolled, openCalendly, scrollToSection }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Services' },
    { id: 'work', label: 'Work' },
    { id: 'process', label: 'Process' },
    { id: 'about', label: 'About' },
  ];

  const handleNavClick = (id) => {
    scrollToSection(id);
    setMobileMenuOpen(false);
  };

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/80 backdrop-blur-xl py-4 border-b border-white/5' : 'bg-transparent py-8'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <div 
          onClick={() => handleNavClick('home')}
          className="text-xl font-bold text-white tracking-[0.2em] cursor-pointer flex items-center gap-3 group"
        >
          <div className="w-10 h-10 bg-white text-black flex items-center justify-center rounded-full font-serif font-bold italic group-hover:scale-110 transition-transform duration-300">B</div>
          <span className="hidden md:block group-hover:text-gray-300 transition-colors">BOOST & ELEVATE</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-12">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className="text-xs uppercase tracking-widest font-medium transition-all text-gray-400 hover:text-white hover:-translate-y-0.5"
            >
              {item.label}
            </button>
          ))}
          {/* UPDATED: Uses openCalendly prop */}
          <Button 
            className="px-6 py-2.5 text-xs font-bold" 
            primary={true}
            onClick={openCalendly}
          >
            Strategy Call
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 bg-black z-40 flex flex-col items-center justify-center gap-8 transition-transform duration-300 ease-in-out ${mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className="text-3xl font-light text-gray-400 active:text-white"
            >
              {item.label}
            </button>
          ))}
          <Button 
            primary={true}
            onClick={() => { openCalendly(); setMobileMenuOpen(false); }}
            className="mt-8"
          >
            Book Strategy Call
          </Button>
      </div>
    </nav>
  );
};

const Footer = ({ openCalendly, scrollToSection }) => (
  <footer className="bg-zinc-950 pt-20 pb-10 border-t border-white/5 relative overflow-hidden">
    {/* Texture - Fixed Opacity */}
    <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
    <Grid className="opacity-[0.05]" />
    
    <div className="container mx-auto px-6 relative z-10">
      <div className="grid md:grid-cols-4 gap-12 mb-20">
        
        {/* Brand Column */}
        <div className="md:col-span-2 space-y-6">
           <div className="flex items-center gap-3">
             <div className="w-10 h-10 bg-white text-black flex items-center justify-center rounded-full font-serif font-bold italic">B</div>
             <span className="text-xl font-bold text-white tracking-[0.2em]">BOOST & ELEVATE</span>
           </div>
           <p className="text-zinc-500 font-light leading-relaxed text-sm max-w-sm">
             We help ambitious brands scale through strategic social media and conversion-focused design. Based in Indore, working globally.
           </p>
           <div className="flex items-center gap-2 text-zinc-400 text-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              Accepting new partners for Q3 2024
           </div>
        </div>

        {/* Links Column */}
        <div>
          <h4 className="text-white text-xs font-bold uppercase tracking-[0.2em] mb-6 text-indigo-400">Navigate</h4>
          <ul className="space-y-4">
            {['Home', 'Services', 'Work', 'Process', 'About'].map(link => (
              <li key={link}>
                <button 
                  onClick={() => scrollToSection(link.toLowerCase())} 
                  className="text-zinc-500 hover:text-white transition-colors text-sm hover:translate-x-1 inline-block duration-300"
                >
                  {link}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Socials & Contact */}
        <div>
          <h4 className="text-white text-xs font-bold uppercase tracking-[0.2em] mb-6 text-indigo-400">Connect</h4>
          <ul className="space-y-4">
             {[
               { label: "Instagram", href: "https://www.instagram.com" },
               { label: "LinkedIn", href: "https://www.linkedin.com" },
               { label: "Email Us", href: "mailto:hello@kritagyajaiswal.com" }
             ].map((item, i) => (
               <li key={i}>
                 <a 
                   href={item.href} 
                   target="_blank" 
                   rel="noopener noreferrer"
                   className="text-zinc-500 hover:text-white transition-colors text-sm flex items-center gap-2 group"
                 >
                   {item.label}
                   <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                 </a>
               </li>
             ))}
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-zinc-700 text-xs uppercase tracking-widest">© 2024 Boost & Elevate</p>
        <div className="flex gap-8">
          <a href="#" className="text-zinc-700 text-xs uppercase tracking-widest hover:text-zinc-500 transition-colors">Privacy</a>
          <a href="#" className="text-zinc-700 text-xs uppercase tracking-widest hover:text-zinc-500 transition-colors">Terms</a>
        </div>
      </div>
    </div>
  </footer>
);

export default function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const openCalendly = () => {
    window.open('https://calendly.com/kritagyajaiswal0/new-meeting', '_blank');
  };

  return (
    <div className="min-h-screen bg-black text-gray-200 font-sans selection:bg-indigo-500/30 selection:text-indigo-200 overflow-x-hidden relative">
      <Noise />
      <Navbar scrolled={scrolled} openCalendly={openCalendly} scrollToSection={scrollToSection} />
      <main>
        <HomeSection openCalendly={openCalendly} scrollToSection={scrollToSection} />
        <ProblemSection />
        <CompetenciesSection scrollToSection={scrollToSection} />
        <ServicesSection scrollToSection={scrollToSection} />
        <WorkSection />
        <ProcessSection />
        <AboutSection />
        <BookSection openCalendly={openCalendly} />
      </main>
      <Footer openCalendly={openCalendly} scrollToSection={scrollToSection} />
    </div>
  );
}