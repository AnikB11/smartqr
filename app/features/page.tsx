"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { QrCode, Smartphone, ChefHat, Package, Receipt, LayoutGrid, ToggleLeft, BarChart3, Building2, ArrowRight, CheckCircle, Zap } from "lucide-react";

const fadeUp = { hidden:{opacity:0,y:30}, visible:(i=0)=>({opacity:1,y:0,transition:{duration:0.6,delay:i*0.08,ease:[0.22,1,0.36,1]}}) };
function Section({children,className=""}:{children:React.ReactNode;className?:string}){const ref=useRef(null);const inView=useInView(ref,{once:true,margin:"-60px"});return <motion.div ref={ref} initial="hidden" animate={inView?"visible":"hidden"} className={className}>{children}</motion.div>}

const features = [
  {icon:QrCode,title:"QR-Based Ordering",desc:"No app download, no account needed. Customers scan the table QR and start ordering instantly.",tag:"Core",highlight:false},
  {icon:Smartphone,title:"Interactive Digital Menu",desc:"Rich dish cards with full-size photos, ingredient lists, allergen flags, and chef's notes. A menu that sells itself.",tag:"Premium",highlight:true},
  {icon:ChefHat,title:"Real-time Kitchen Dashboard",desc:"Orders stream to the kitchen the moment they're placed. No tickets, no miscommunication, no delays.",tag:"Core",highlight:false},
  {icon:Package,title:"Order Tracking",desc:"Customers see live status updates — accepted, preparing, ready. Fewer interruptions for your staff.",tag:"Standard",highlight:false},
  {icon:Receipt,title:"Billing & Payments",desc:"Instant digital bills. UPI, card, and cash settlement — all tracked automatically.",tag:"Standard",highlight:false},
  {icon:LayoutGrid,title:"Table Management",desc:"Visual floor plan with live occupancy. Merge tables, split bills, and manage reservations with a single tap.",tag:"Standard",highlight:false},
  {icon:ToggleLeft,title:"Menu Availability Toggle",desc:"Ran out of Butter Chicken? Toggle it off kitchen-side and it disappears from every customer's menu instantly.",tag:"Core",highlight:false},
  {icon:BarChart3,title:"Analytics Dashboard",desc:"Revenue trends, bestsellers, peak hours, and staff performance — everything you need to make smarter decisions.",tag:"Premium",highlight:true},
  {icon:Building2,title:"Multi-Restaurant Support",desc:"Managing a chain? One dashboard for all your outlets. Compare performance, standardise menus, and scale effortlessly.",tag:"Premium",highlight:false},
];

const tagColors: Record<string,string> = {
  Core:"bg-blue-500/10 border-blue-500/20 text-blue-400",
  Standard:"bg-emerald-500/10 border-emerald-500/20 text-emerald-400",
  Premium:"bg-[rgba(245,158,11,0.1)] border-[rgba(245,158,11,0.25)] text-[#F59E0B]",
};

const highlights = [
  {icon:Zap,title:"Guided UX — Your Digital Waiter",desc:"Our step-by-step ordering flow walks customers through the menu like a seasoned waiter — suggesting add-ons, flagging popular items, confirming choices before submission.",bullets:["Reduces order errors to near zero","Increases average order value by 20%+","Zero training for customers"]},
  {icon:ChefHat,title:"Kitchen-Controlled Menu",desc:"Chefs and kitchen staff have full control over what's available. Real-time stock control means customers never order something that can't be made.",bullets:["Toggle items on/off in one tap","Auto-notify customers of changes","Syncs across all QR codes instantly"]},
  {icon:Receipt,title:"Self-Service Billing",desc:"Guests can request, review, and pay their bill without waiting for a waiter. Faster table turnover, fewer walkouts, higher revenue per hour.",bullets:["UPI / card / cash support","GST-compliant digital receipts","Split-bill functionality"]},
];

export default function FeaturesPage() {
  return (
    <div className="min-h-screen px-6 py-20">
      <Section className="text-center max-w-3xl mx-auto mb-20">
        <motion.p variants={fadeUp} className="text-[#F59E0B] text-xs tracking-widest uppercase font-semibold mb-3">Platform Features</motion.p>
        <motion.h1 variants={fadeUp} custom={1} className="text-5xl md:text-6xl font-bold mb-5 leading-tight" style={{fontFamily:"'Playfair Display',serif"}}>
          Everything you need, <span className="text-gold-gradient italic">nothing you don't</span>
        </motion.h1>
        <motion.p variants={fadeUp} custom={2} className="text-white/50 text-lg leading-relaxed">SmartQR is purpose-built for restaurants. Every feature is designed around one goal: helping you serve more customers with fewer people.</motion.p>
      </Section>
      <Section className="max-w-7xl mx-auto mb-24">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f,i) => (
            <motion.div key={f.title} variants={fadeUp} custom={i}
              className={`glass-card gradient-border p-7 rounded-2xl group transition-all duration-300 hover:border-[rgba(245,158,11,0.3)] hover:-translate-y-1 ${f.highlight?"ring-1 ring-[rgba(245,158,11,0.2)]":""}`}>
              <div className="flex items-start justify-between mb-5">
                <div className="w-11 h-11 rounded-xl bg-[rgba(245,158,11,0.08)] border border-[rgba(245,158,11,0.15)] flex items-center justify-center group-hover:scale-110 transition-transform">
                  <f.icon size={20} className="text-[#F59E0B]"/>
                </div>
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${tagColors[f.tag]}`}>{f.tag}</span>
              </div>
              <h3 className="text-lg font-bold text-white mb-2" style={{fontFamily:"'Playfair Display',serif"}}>{f.title}</h3>
              <p className="text-white/45 text-sm leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </Section>
      <Section className="max-w-7xl mx-auto mb-20">
        <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-bold text-center mb-14" style={{fontFamily:"'Playfair Display',serif"}}>
          Why restaurants <span className="text-gold-gradient italic">choose SmartQR</span>
        </motion.h2>
        <div className="flex flex-col gap-8">
          {highlights.map((h,i) => (
            <motion.div key={h.title} variants={fadeUp} custom={i}
              className="glass-card gradient-border rounded-2xl p-8 md:p-10 grid md:grid-cols-2 gap-8 items-center">
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 bg-[rgba(245,158,11,0.1)] border border-[rgba(245,158,11,0.2)] rounded-xl flex items-center justify-center">
                    <h.icon size={20} className="text-[#F59E0B]"/>
                  </div>
                  <h3 className="text-2xl font-bold" style={{fontFamily:"'Playfair Display',serif"}}>{h.title}</h3>
                </div>
                <p className="text-white/50 leading-relaxed">{h.desc}</p>
              </div>
              <ul className="flex flex-col gap-4">
                {h.bullets.map(b => (
                  <li key={b} className="flex items-start gap-3">
                    <CheckCircle size={16} className="text-[#F59E0B] mt-0.5 shrink-0"/>
                    <span className="text-white/70 text-sm">{b}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </Section>
      <Section className="text-center max-w-2xl mx-auto">
        <motion.h2 variants={fadeUp} className="text-4xl font-bold mb-4" style={{fontFamily:"'Playfair Display',serif"}}>Ready to see it in action?</motion.h2>
        <motion.p variants={fadeUp} custom={1} className="text-white/50 mb-8">Book a personalised demo and we'll walk you through every feature.</motion.p>
        <motion.div variants={fadeUp} custom={2}>
          <Link href="/demo" className="inline-flex items-center gap-2 bg-[#F59E0B] text-black font-bold px-8 py-4 rounded-xl hover:bg-[#FBBF24] transition-all hover:scale-105">
            Book a Free Demo <ArrowRight size={18}/>
          </Link>
        </motion.div>
      </Section>
    </div>
  );
}