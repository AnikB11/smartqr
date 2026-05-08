"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { QrCode, MenuSquare, ShoppingCart, ChefHat, UtensilsCrossed, CreditCard, ArrowRight } from "lucide-react";

const fadeUp = { hidden:{opacity:0,y:30}, visible:(i=0)=>({opacity:1,y:0,transition:{duration:0.6,delay:i*0.1,ease:[0.22,1,0.36,1]}}) };
function Section({children,className=""}:{children:React.ReactNode;className?:string}){const ref=useRef(null);const inView=useInView(ref,{once:true,margin:"-60px"});return <motion.div ref={ref} initial="hidden" animate={inView?"visible":"hidden"} className={className}>{children}</motion.div>}

const steps = [
  {number:"01",icon:QrCode,title:"Customer Scans QR",desc:"A unique QR code is placed at every table. The customer scans it — no app download, no login, no friction.",detail:"Works with any smartphone camera. Instant load on mobile browsers.",color:"from-blue-500/20 to-transparent",accent:"border-blue-500/30 text-blue-400"},
  {number:"02",icon:MenuSquare,title:"Browses the Menu",desc:"The full interactive digital menu loads instantly. Customers browse by category, view photos, read ingredients, and check allergens.",detail:"Menu items greyed-out if unavailable. Real-time stock sync from kitchen.",color:"from-violet-500/20 to-transparent",accent:"border-violet-500/30 text-violet-400"},
  {number:"03",icon:ShoppingCart,title:"Places Order",desc:"The guided ordering experience confirms each item, suggests add-ons, and presents a final review before submission.",detail:"Optional notes per item. Order confirmation screen with estimated time.",color:"from-amber-500/20 to-transparent",accent:"border-amber-500/30 text-amber-400"},
  {number:"04",icon:ChefHat,title:"Kitchen Receives Instantly",desc:"The moment the customer confirms, the order appears on the kitchen dashboard — grouped by table and time-stamped.",detail:"Kitchen can accept, modify, or flag orders. Automated queue management.",color:"from-orange-500/20 to-transparent",accent:"border-orange-500/30 text-orange-400"},
  {number:"05",icon:UtensilsCrossed,title:"Food Prepared & Served",desc:"Chefs prepare with full context. When ready, they mark items as done — triggering a notification for the guest.",detail:"Customer sees 'Your food is ready!' status update in real time.",color:"from-emerald-500/20 to-transparent",accent:"border-emerald-500/30 text-emerald-400"},
  {number:"06",icon:CreditCard,title:"Customer Pays Digitally",desc:"The customer requests their bill with one tap. A GST-compliant digital invoice is generated. Pay via UPI, card, or cash.",detail:"Instant closure, table freed for next guest. Seamless end to the meal.",color:"from-pink-500/20 to-transparent",accent:"border-pink-500/30 text-pink-400"},
];

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen px-6 py-20">
      <Section className="text-center max-w-3xl mx-auto mb-20">
        <motion.p variants={fadeUp} className="text-[#F59E0B] text-xs tracking-widest uppercase font-semibold mb-3">The Process</motion.p>
        <motion.h1 variants={fadeUp} custom={1} className="text-5xl md:text-6xl font-bold mb-5 leading-tight" style={{fontFamily:"'Playfair Display',serif"}}>
          Six steps to a <span className="text-gold-gradient italic">smarter restaurant</span>
        </motion.h1>
        <motion.p variants={fadeUp} custom={2} className="text-white/50 text-lg">From the moment a guest sits down to the moment they leave — SmartQR handles the entire flow.</motion.p>
      </Section>
      <Section className="max-w-5xl mx-auto mb-24">
        <div className="relative flex flex-col gap-6">
          <div className="absolute left-8 top-12 bottom-12 w-px bg-gradient-to-b from-transparent via-[rgba(245,158,11,0.2)] to-transparent hidden md:block"/>
          {steps.map((step,i) => (
            <motion.div key={step.number} variants={fadeUp} custom={i} className="relative flex gap-8 items-start">
              <div className="relative shrink-0 z-10">
                <div className={`w-16 h-16 rounded-2xl border bg-gradient-to-br ${step.color} ${step.accent} items-center justify-center hidden md:flex`}>
                  <step.icon size={22}/>
                </div>
              </div>
              <div className="flex-1 glass-card gradient-border rounded-2xl p-6 md:p-8 hover:border-[rgba(245,158,11,0.25)] transition-all duration-300 hover:-translate-y-0.5">
                <div className="flex items-center gap-4 mb-4">
                  <div className={`md:hidden w-10 h-10 rounded-xl border bg-gradient-to-br ${step.color} ${step.accent} flex items-center justify-center`}>
                    <step.icon size={18}/>
                  </div>
                  <div>
                    <span className="text-xs text-white/25 font-mono">Step {step.number}</span>
                    <h3 className="text-xl font-bold text-white" style={{fontFamily:"'Playfair Display',serif"}}>{step.title}</h3>
                  </div>
                </div>
                <p className="text-white/55 leading-relaxed mb-3">{step.desc}</p>
                <p className="text-xs text-white/30 border-t border-white/5 pt-3">{step.detail}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>
      <Section className="text-center max-w-2xl mx-auto">
        <motion.h2 variants={fadeUp} className="text-4xl font-bold mb-4" style={{fontFamily:"'Playfair Display',serif"}}>Ready to run this in your restaurant?</motion.h2>
        <motion.p variants={fadeUp} custom={1} className="text-white/50 mb-8">Setup takes less than 2 hours. We'll onboard your team personally.</motion.p>
        <motion.div variants={fadeUp} custom={2} className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/demo" className="inline-flex items-center gap-2 bg-[#F59E0B] text-black font-bold px-8 py-4 rounded-xl hover:bg-[#FBBF24] transition-all hover:scale-105">
            Book a Demo <ArrowRight size={18}/>
          </Link>
          <Link href="/pricing" className="inline-flex items-center gap-2 border border-white/15 text-white px-8 py-4 rounded-xl hover:border-white/30 transition-all">
            View Pricing
          </Link>
        </motion.div>
      </Section>
    </div>
  );
}