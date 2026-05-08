"use client";
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import Link from "next/link";
import { CheckCircle, ArrowRight, Sparkles } from "lucide-react";

const fadeUp = { hidden:{opacity:0,y:30}, visible:(i=0)=>({opacity:1,y:0,transition:{duration:0.6,delay:i*0.1,ease:[0.22,1,0.36,1]}}) };
function Section({children,className=""}:{children:React.ReactNode;className?:string}){const ref=useRef(null);const inView=useInView(ref,{once:true,margin:"-60px"});return <motion.div ref={ref} initial="hidden" animate={inView?"visible":"hidden"} className={className}>{children}</motion.div>}

const plans = [
  {name:"Basic",price:"₹999",period:"/month",color:"from-blue-600/20 to-blue-800/10",border:"border-blue-500/20",accent:"text-blue-400",badge:null,desc:"Perfect for small restaurants getting started with digital ordering.",features:["QR-code digital menu","Orders sent to kitchen","Basic dashboard","Up to 20 tables","Email support"],highlight:false},
  {name:"Standard",price:"₹1,499",period:"/month",color:"from-emerald-600/20 to-emerald-800/10",border:"border-emerald-500/20",accent:"text-emerald-400",badge:null,desc:"For growing restaurants that need complete order and billing management.",features:["Everything in Basic","Live order tracking","Automated billing system","Table management","Up to 50 tables","Priority email support"],highlight:false},
  {name:"Premium",price:"₹2,499",period:"/month",color:"from-[rgba(245,158,11,0.2)] to-[rgba(217,119,6,0.08)]",border:"border-[rgba(245,158,11,0.35)]",accent:"text-[#F59E0B]",badge:"Most Popular",desc:"The complete restaurant OS with AI-guided menus and deep analytics.",features:["Everything in Standard","Interactive menu with photos","Guided ordering experience","Advanced analytics dashboard","Multi-restaurant support","Menu availability toggle","Dedicated account manager","Priority phone + email support"],highlight:true},
];

const faqs = [
  {q:"Is there a setup fee?",a:"No. SmartQR has zero setup costs. You get started immediately after signing up."},
  {q:"Can I upgrade or downgrade my plan?",a:"Yes, anytime. Changes take effect from the next billing cycle."},
  {q:"Do I need any hardware?",a:"Just a smartphone or tablet for the kitchen dashboard. No special hardware required."},
  {q:"What does the free trial include?",a:"Full access to your chosen plan for 14 days, no credit card required."},
  {q:"Is the pricing in INR?",a:"Yes, all prices are in Indian Rupees and include GST."},
];

export default function PricingPage() {
  const [openFaq, setOpenFaq] = useState<number|null>(null);
  return (
    <div className="min-h-screen px-6 py-20">
      <Section className="text-center max-w-3xl mx-auto mb-16">
        <motion.p variants={fadeUp} className="text-[#F59E0B] text-xs tracking-widest uppercase font-semibold mb-3">Simple Pricing</motion.p>
        <motion.h1 variants={fadeUp} custom={1} className="text-5xl md:text-6xl font-bold mb-5 leading-tight" style={{fontFamily:"'Playfair Display',serif"}}>
          Pricing that <span className="text-gold-gradient italic">grows with you</span>
        </motion.h1>
        <motion.p variants={fadeUp} custom={2} className="text-white/50 text-lg">Start free, upgrade when you need more. No hidden fees, no contracts.</motion.p>
      </Section>
      <Section className="max-w-6xl mx-auto mb-24">
        <div className="grid md:grid-cols-3 gap-6 items-stretch">
          {plans.map((plan,i) => (
            <motion.div key={plan.name} variants={fadeUp} custom={i}
              className={`relative rounded-3xl p-8 flex flex-col border bg-gradient-to-b ${plan.color} ${plan.border} ${plan.highlight?"scale-[1.02] shadow-[0_0_60px_rgba(245,158,11,0.2)]":""} transition-all duration-300 hover:-translate-y-1`}>
              {plan.badge && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-4 py-1.5 bg-[#F59E0B] text-black text-xs font-bold rounded-full">
                  <Sparkles size={12}/>{plan.badge}
                </div>
              )}
              <div className="mb-6">
                <p className={`text-sm font-semibold mb-2 ${plan.accent}`}>{plan.name}</p>
                <div className="flex items-end gap-1 mb-3">
                  <span className="text-5xl font-bold text-white" style={{fontFamily:"'Playfair Display',serif"}}>{plan.price}</span>
                  <span className="text-white/40 text-sm mb-2">{plan.period}</span>
                </div>
                <p className="text-white/45 text-sm leading-relaxed">{plan.desc}</p>
              </div>
              <ul className="flex flex-col gap-3 mb-8 flex-1">
                {plan.features.map(f => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-white/70">
                    <CheckCircle size={15} className={`${plan.accent} shrink-0 mt-0.5`}/>{f}
                  </li>
                ))}
              </ul>
              <Link href="/demo" className={`w-full text-center font-bold py-3.5 rounded-xl transition-all duration-200 text-sm ${plan.highlight?"bg-[#F59E0B] text-black hover:bg-[#FBBF24] hover:shadow-[0_0_30px_rgba(245,158,11,0.5)]":"border border-white/15 text-white hover:border-white/30 hover:bg-white/5"}`}>
                Start Free Trial
              </Link>
            </motion.div>
          ))}
        </div>
      </Section>
      <Section className="max-w-2xl mx-auto">
        <motion.h2 variants={fadeUp} className="text-3xl font-bold text-center mb-10" style={{fontFamily:"'Playfair Display',serif"}}>Frequently asked questions</motion.h2>
        <div className="flex flex-col gap-3">
          {faqs.map((faq,i) => (
            <motion.div key={faq.q} variants={fadeUp} custom={i} className="glass-card gradient-border rounded-xl overflow-hidden">
              <button className="w-full text-left px-6 py-5 flex justify-between items-center" onClick={() => setOpenFaq(openFaq===i?null:i)}>
                <span className="font-medium text-white/85 text-sm pr-4">{faq.q}</span>
                <span className={`text-[#F59E0B] transition-transform duration-200 text-lg ${openFaq===i?"rotate-45":""}`}>+</span>
              </button>
              {openFaq===i && <div className="px-6 pb-5 text-sm text-white/50 leading-relaxed">{faq.a}</div>}
            </motion.div>
          ))}
        </div>
      </Section>
    </div>
  );
}