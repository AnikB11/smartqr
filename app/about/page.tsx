"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { Heart, Globe, ArrowRight, Users, TrendingUp, Zap } from "lucide-react";

const fadeUp = { hidden:{opacity:0,y:30}, visible:(i=0)=>({opacity:1,y:0,transition:{duration:0.6,delay:i*0.1,ease:[0.22,1,0.36,1]}}) };
function Section({children,className=""}:{children:React.ReactNode;className?:string}){const ref=useRef(null);const inView=useInView(ref,{once:true,margin:"-60px"});return <motion.div ref={ref} initial="hidden" animate={inView?"visible":"hidden"} className={className}>{children}</motion.div>}

const values = [
  {icon:Zap,title:"Efficiency First",desc:"We believe every restaurant deserves technology that just works — invisible, fast, and reliable."},
  {icon:Heart,title:"Built for India",desc:"Designed from the ground up for Indian restaurant culture, pricing, and operational realities."},
  {icon:Users,title:"Staff-Respectful",desc:"We don't replace your team — we free them from repetitive tasks so they can focus on hospitality."},
  {icon:TrendingUp,title:"Growth-Oriented",desc:"Every feature is built to either increase revenue, reduce cost, or improve guest experience."},
];

const milestones = [
  {year:"2022",event:"Founded in Sikkim with a single restaurant pilot"},
  {year:"2023",event:"Expanded to 50+ restaurants across North-East India"},
  {year:"2024",event:"Launched Premium interactive menu and analytics suite"},
  {year:"2025",event:"200+ restaurants live, expanding nationwide"},
];

export default function AboutPage() {
  return (
    <div className="min-h-screen px-6 py-20">
      <Section className="text-center max-w-4xl mx-auto mb-20">
        <motion.p variants={fadeUp} className="text-[#F59E0B] text-xs tracking-widest uppercase font-semibold mb-3">Our Story</motion.p>
        <motion.h1 variants={fadeUp} custom={1} className="text-5xl md:text-7xl font-bold mb-6 leading-tight" style={{fontFamily:"'Playfair Display',serif"}}>
          We believe restaurants<br/><span className="text-gold-gradient italic">deserve better tech</span>
        </motion.h1>
        <motion.p variants={fadeUp} custom={2} className="text-white/50 text-lg leading-relaxed max-w-2xl mx-auto">SmartQR was born out of frustration — watching great restaurants struggle with staff shortages, order mistakes, and slow service when the solution was right in every customer's pocket.</motion.p>
      </Section>
      <Section className="max-w-6xl mx-auto mb-24">
        <div className="grid md:grid-cols-2 gap-6">
          {[
            {icon:Heart,tag:"Our Mission",title:"Simplify operations. Reduce dependency. Empower growth.",desc:"To simplify restaurant operations and reduce dependency on manual service through smart technology — making every restaurant more profitable, more consistent, and more enjoyable to run."},
            {icon:Globe,tag:"Our Vision",title:"The OS for modern restaurants, worldwide.",desc:"To become the operating system for modern restaurants worldwide — the invisible layer of technology that every restaurant runs on, from single-outlet dhabas to international chains."},
          ].map((card,i) => (
            <motion.div key={card.tag} variants={fadeUp} custom={i} className="glass-card gradient-border rounded-3xl p-10 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[rgba(245,158,11,0.05)] rounded-full -translate-y-1/2 translate-x-1/2 group-hover:bg-[rgba(245,158,11,0.1)] transition-all duration-500"/>
              <div className="w-12 h-12 bg-[rgba(245,158,11,0.1)] border border-[rgba(245,158,11,0.2)] rounded-xl flex items-center justify-center mb-6">
                <card.icon size={22} className="text-[#F59E0B]"/>
              </div>
              <p className="text-[#F59E0B] text-xs tracking-widest uppercase font-semibold mb-3">{card.tag}</p>
              <h2 className="text-2xl font-bold text-white mb-4" style={{fontFamily:"'Playfair Display',serif"}}>{card.title}</h2>
              <p className="text-white/50 leading-relaxed">{card.desc}</p>
            </motion.div>
          ))}
        </div>
      </Section>
      <Section className="max-w-6xl mx-auto mb-24">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {values.map((v,i) => (
            <motion.div key={v.title} variants={fadeUp} custom={i}
              className="glass-card gradient-border rounded-2xl p-6 text-center group hover:border-[rgba(245,158,11,0.3)] transition-all hover:-translate-y-1">
              <div className="w-12 h-12 bg-[rgba(245,158,11,0.08)] border border-[rgba(245,158,11,0.15)] rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <v.icon size={20} className="text-[#F59E0B]"/>
              </div>
              <h3 className="text-lg font-bold text-white mb-2" style={{fontFamily:"'Playfair Display',serif"}}>{v.title}</h3>
              <p className="text-white/45 text-sm leading-relaxed">{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </Section>
      <Section className="max-w-3xl mx-auto mb-20">
        <motion.h2 variants={fadeUp} className="text-4xl font-bold text-center mb-12" style={{fontFamily:"'Playfair Display',serif"}}>Our journey so far</motion.h2>
        <div className="relative flex flex-col gap-0">
          <div className="absolute left-[52px] top-6 bottom-6 w-px bg-gradient-to-b from-transparent via-[rgba(245,158,11,0.25)] to-transparent"/>
          {milestones.map((m,i) => (
            <motion.div key={m.year} variants={fadeUp} custom={i} className="flex gap-6 items-start pb-8 last:pb-0">
              <div className="relative z-10 shrink-0 w-[104px] text-right">
                <span className="text-[#F59E0B] font-bold text-lg" style={{fontFamily:"'Playfair Display',serif"}}>{m.year}</span>
              </div>
              <div className="relative z-10 shrink-0 mt-1.5"><div className="w-3 h-3 rounded-full bg-[#F59E0B] ring-4 ring-[rgba(245,158,11,0.15)]"/></div>
              <div className="flex-1 pt-0.5"><p className="text-white/65 text-sm leading-relaxed">{m.event}</p></div>
            </motion.div>
          ))}
        </div>
      </Section>
      <Section className="text-center max-w-2xl mx-auto">
        <motion.h2 variants={fadeUp} className="text-4xl font-bold mb-4" style={{fontFamily:"'Playfair Display',serif"}}>Join us in changing how restaurants work</motion.h2>
        <motion.p variants={fadeUp} custom={1} className="text-white/50 mb-8">Whether you run a small café or a 10-outlet chain, SmartQR is built for you.</motion.p>
        <motion.div variants={fadeUp} custom={2} className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/demo" className="inline-flex items-center gap-2 bg-[#F59E0B] text-black font-bold px-8 py-4 rounded-xl hover:bg-[#FBBF24] transition-all hover:scale-105">
            Book a Demo <ArrowRight size={18}/>
          </Link>
          <Link href="/contact" className="inline-flex items-center gap-2 border border-white/15 text-white px-8 py-4 rounded-xl hover:border-white/30 transition-all">Contact Us</Link>
        </motion.div>
      </Section>
    </div>
  );
}