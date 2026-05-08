"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { QrCode, Zap, Receipt, Users, Clock, Star, ArrowRight, BarChart3, CheckCircle } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.7, delay: i * 0.1, ease: [0.22,1,0.36,1] } }),
};

function AnimatedSection({ children, className="" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return <motion.div ref={ref} initial="hidden" animate={inView ? "visible" : "hidden"} className={className}>{children}</motion.div>;
}

const problems = [
  { icon: Users, title: "Rising Staff Costs", desc: "Labour is your biggest expense, and hiring reliable waitstaff is harder than ever." },
  { icon: Clock, title: "Slow Service", desc: "Manual order-taking creates bottlenecks during peak hours, costing you covers." },
  { icon: Receipt, title: "Order Mistakes", desc: "Human errors in taking and relaying orders lead to dissatisfied customers and wasted food." },
];

const solutions = [
  { icon: QrCode, title: "QR-Based Ordering", desc: "Customers scan, browse, and order — no app, no login, no friction." },
  { icon: Zap, title: "Real-time Kitchen Sync", desc: "Orders appear on the kitchen dashboard the instant they're placed." },
  { icon: Receipt, title: "Automated Billing", desc: "Digital bills generated instantly. Faster checkouts, happier tables." },
];

const benefits = [
  { icon: Users, stat: "50%", label: "Less Staff Needed" },
  { icon: Clock, stat: "3×", label: "Faster Table Turnover" },
  { icon: Star, stat: "98%", label: "Customer Satisfaction" },
  { icon: BarChart3, stat: "40%", label: "Revenue Increase" },
];

export default function Home() {
  return (
    <div className="relative overflow-hidden">
      <section className="relative min-h-[calc(100vh-80px)] flex items-center justify-center text-center px-6 overflow-hidden">
        <div className="absolute inset-0 bg-hero-glow pointer-events-none" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle,rgba(245,158,11,0.08) 0%,transparent 70%)" }} />
        <div className="absolute inset-0 pointer-events-none opacity-[0.04]"
          style={{ backgroundImage: "linear-gradient(rgba(245,158,11,1) 1px,transparent 1px),linear-gradient(90deg,rgba(245,158,11,1) 1px,transparent 1px)", backgroundSize: "80px 80px" }} />
        <div className="relative z-10 max-w-4xl mx-auto">
          <motion.div initial={{ opacity:0,scale:0.9 }} animate={{ opacity:1,scale:1 }} transition={{ duration:0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[rgba(245,158,11,0.3)] bg-[rgba(245,158,11,0.06)] text-[#F59E0B] text-sm font-medium mb-8">
            <span className="w-2 h-2 bg-[#F59E0B] rounded-full animate-pulse" />
            Limited onboarding slots available
          </motion.div>
          <motion.h1 variants={fadeUp} initial="hidden" animate="visible" custom={0}
            className="text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.95] tracking-tight mb-6"
            style={{ fontFamily: "'Playfair Display',serif" }}>
            Run Your Restaurant<br/>
            <span className="text-gold-gradient italic">with Half the Staff</span>
          </motion.h1>
          <motion.p variants={fadeUp} initial="hidden" animate="visible" custom={2}
            className="text-lg md:text-xl text-white/55 max-w-2xl mx-auto mb-10 leading-relaxed">
            Smart QR ordering, kitchen automation, and seamless billing—all in one system. No hardware. No complexity. Just results.
          </motion.p>
          <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={3}
            className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/demo" className="inline-flex items-center gap-2 bg-[#F59E0B] text-black font-semibold px-8 py-4 rounded-xl text-base hover:bg-[#FBBF24] transition-all duration-200 hover:scale-105 hover:shadow-[0_0_40px_rgba(245,158,11,0.4)]">
              Get Started <ArrowRight size={18}/>
            </Link>
            <Link href="/demo" className="inline-flex items-center gap-2 border border-white/15 text-white px-8 py-4 rounded-xl text-base hover:border-[rgba(245,158,11,0.4)] hover:bg-[rgba(245,158,11,0.05)] transition-all duration-200">
              Book Demo
            </Link>
          </motion.div>
          <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={4}
            className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-white/40">
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {["A","B","R","M"].map((l,i) => (
                  <div key={i} className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-400 to-orange-600 border-2 border-[#080808] flex items-center justify-center text-xs font-bold text-black">{l}</div>
                ))}
              </div>
              <span>200+ restaurants trust SmartQR</span>
            </div>
            <span className="hidden sm:block text-white/20">|</span>
            <div className="flex items-center gap-1">
              {[1,2,3,4,5].map(i => <Star key={i} size={14} className="fill-[#F59E0B] text-[#F59E0B]"/>)}
              <span className="ml-1">4.9/5 rating</span>
            </div>
          </motion.div>
        </div>
      </section>

      <AnimatedSection className="px-6 py-16">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-px bg-[rgba(245,158,11,0.1)] rounded-2xl overflow-hidden border border-[rgba(245,158,11,0.1)]">
          {benefits.map((b,i) => (
            <motion.div key={b.label} variants={fadeUp} custom={i} className="bg-[#0F0F0F] p-8 flex flex-col items-center text-center gap-2">
              <b.icon size={20} className="text-[#F59E0B] mb-1"/>
              <span className="text-4xl font-bold text-gold-gradient" style={{ fontFamily:"'Playfair Display',serif" }}>{b.stat}</span>
              <span className="text-xs text-white/40 tracking-wide">{b.label}</span>
            </motion.div>
          ))}
        </div>
      </AnimatedSection>

      <AnimatedSection className="px-6 py-20 max-w-7xl mx-auto">
        <motion.div variants={fadeUp} className="text-center mb-16">
          <p className="text-[#F59E0B] text-xs tracking-widest uppercase font-semibold mb-3">The Problem</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white/90 leading-tight" style={{ fontFamily:"'Playfair Display',serif" }}>
            Traditional restaurants are <span className="text-gold-gradient italic">bleeding money</span>
          </h2>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-6">
          {problems.map((p,i) => (
            <motion.div key={p.title} variants={fadeUp} custom={i}
              className="glass-card gradient-border p-8 rounded-2xl group hover:border-[rgba(245,158,11,0.3)] transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <p.icon size={22} className="text-red-400"/>
              </div>
              <h3 className="text-xl font-bold text-white mb-3" style={{ fontFamily:"'Playfair Display',serif" }}>{p.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </AnimatedSection>

      <AnimatedSection className="px-6 py-20 max-w-7xl mx-auto">
        <motion.div variants={fadeUp} className="text-center mb-16">
          <p className="text-[#F59E0B] text-xs tracking-widest uppercase font-semibold mb-3">The Solution</p>
          <h2 className="text-4xl md:text-5xl font-bold leading-tight" style={{ fontFamily:"'Playfair Display',serif" }}>
            Everything your restaurant needs, <span className="text-gold-gradient italic">automated</span>
          </h2>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-6">
          {solutions.map((s,i) => (
            <motion.div key={s.title} variants={fadeUp} custom={i}
              className="glass-card gradient-border p-8 rounded-2xl group hover:border-[rgba(245,158,11,0.3)] transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-[rgba(245,158,11,0.1)] border border-[rgba(245,158,11,0.2)] flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <s.icon size={22} className="text-[#F59E0B]"/>
              </div>
              <h3 className="text-xl font-bold text-white mb-3" style={{ fontFamily:"'Playfair Display',serif" }}>{s.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </AnimatedSection>

      <AnimatedSection className="px-6 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="glass-card gradient-border rounded-3xl overflow-hidden">
            <div className="grid md:grid-cols-2 gap-0">
              <div className="p-10 md:p-16 flex flex-col justify-center">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[rgba(245,158,11,0.1)] border border-[rgba(245,158,11,0.2)] text-[#F59E0B] text-xs font-semibold mb-6 self-start">
                  ⭐ Premium Feature
                </div>
                <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-5" style={{ fontFamily:"'Playfair Display',serif" }}>
                  Your Digital <span className="text-gold-gradient italic">Waiter</span>
                </h2>
                <p className="text-white/55 leading-relaxed mb-8">
                  The Interactive Menu guides customers through their order like a personal sommelier — with photos, ingredient details, allergen flags, and smart upsell prompts.
                </p>
                <ul className="flex flex-col gap-3 mb-8">
                  {["Full-screen dish photos & descriptions","Ingredient & allergen transparency","Smart pairing suggestions","One-tap reorder for regulars"].map(item => (
                    <li key={item} className="flex items-center gap-3 text-sm text-white/70">
                      <CheckCircle size={16} className="text-[#F59E0B] shrink-0"/>{item}
                    </li>
                  ))}
                </ul>
                <Link href="/features" className="inline-flex items-center gap-2 text-[#F59E0B] text-sm font-semibold hover:gap-3 transition-all">
                  Explore all features <ArrowRight size={16}/>
                </Link>
              </div>
              <div className="relative bg-gradient-to-br from-[rgba(245,158,11,0.08)] to-transparent p-10 flex items-center justify-center min-h-[400px]">
                <div className="relative w-48 md:w-64">
                  <div className="bg-[#111] rounded-3xl border border-[rgba(245,158,11,0.25)] p-4 shadow-2xl shadow-black/60">
                    <div className="flex justify-between text-[10px] text-white/30 mb-3 px-1">
                      <span>9:41</span>
                      <div className="flex gap-1"><div className="w-3 h-1.5 bg-white/30 rounded"/><div className="w-4 h-1.5 bg-[#F59E0B] rounded"/></div>
                    </div>
                    <div className="flex items-center gap-2 mb-4">
                      <QrCode size={14} className="text-[#F59E0B]"/>
                      <span className="text-white text-xs font-semibold">Table 7 — Menu</span>
                    </div>
                    {[{name:"Butter Chicken",price:"₹320",cat:"Main Course"},{name:"Dal Makhani",price:"₹220",cat:"Dal"},{name:"Garlic Naan",price:"₹60",cat:"Bread"}].map((dish,i) => (
                      <div key={dish.name} className={`rounded-xl p-3 mb-2 flex justify-between items-center ${i===0?"bg-[rgba(245,158,11,0.15)] border border-[rgba(245,158,11,0.3)]":"bg-white/5"}`}>
                        <div><p className="text-white text-xs font-medium">{dish.name}</p><p className="text-white/30 text-[10px]">{dish.cat}</p></div>
                        <div className="text-right"><p className="text-[#F59E0B] text-xs font-bold">{dish.price}</p>
                          <div className="w-5 h-5 bg-[#F59E0B] rounded-full flex items-center justify-center mt-1 ml-auto"><span className="text-black text-[10px] font-bold">+</span></div>
                        </div>
                      </div>
                    ))}
                    <div className="mt-3 bg-[#F59E0B] rounded-xl py-2.5 text-center"><span className="text-black text-xs font-bold">Place Order — ₹600</span></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="px-6 py-20">
        <div className="max-w-5xl mx-auto rounded-3xl p-12 md:p-16 text-center relative overflow-hidden"
          style={{ background:"linear-gradient(135deg,rgba(245,158,11,0.15) 0%,rgba(217,119,6,0.08) 50%,rgba(245,158,11,0.12) 100%)", border:"1px solid rgba(245,158,11,0.25)" }}>
          <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily:"'Playfair Display',serif" }}>Start your free trial today</motion.h2>
          <motion.p variants={fadeUp} custom={1} className="text-white/55 mb-8 text-lg">Join 200+ restaurants already running smarter.</motion.p>
          <motion.div variants={fadeUp} custom={2} className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/demo" className="inline-flex items-center gap-2 bg-[#F59E0B] text-black font-bold px-8 py-4 rounded-xl text-base hover:bg-[#FBBF24] transition-all hover:scale-105">
              Start Free Trial <ArrowRight size={18}/>
            </Link>
            <Link href="/pricing" className="inline-flex items-center gap-2 border border-white/20 text-white px-8 py-4 rounded-xl text-base hover:border-[rgba(245,158,11,0.4)] transition-all">
              View Pricing
            </Link>
          </motion.div>
        </div>
      </AnimatedSection>
    </div>
  );
}