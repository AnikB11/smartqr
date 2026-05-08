"use client";
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { CheckCircle, ArrowRight, Calendar, Clock, Star, Zap, Users, BarChart3, Phone } from "lucide-react";

const fadeUp = { hidden:{opacity:0,y:30}, visible:(i=0)=>({opacity:1,y:0,transition:{duration:0.6,delay:i*0.1,ease:[0.22,1,0.36,1]}}) };
function Section({children,className=""}:{children:React.ReactNode;className?:string}){const ref=useRef(null);const inView=useInView(ref,{once:true,margin:"-60px"});return <motion.div ref={ref} initial="hidden" animate={inView?"visible":"hidden"} className={className}>{children}</motion.div>}

const demoIncludes = ["Live walkthrough of QR ordering flow","Kitchen dashboard demonstration","Analytics and reporting overview","Pricing tailored to your restaurant size","Q&A with our product team","14-day free trial setup"];
const testimonials = [
  {name:"Priya Menon",role:"Owner, Spice Junction — Gangtok",text:"SmartQR cut our order errors to zero. Our waitstaff now focuses on hospitality, not scribbling. Revenue up 35% in 3 months.",stars:5},
  {name:"Arvind Sharma",role:"Manager, The Grand Table — Siliguri",text:"Setup was incredibly fast. Our kitchen team loves the live dashboard — no more shouting or lost tickets.",stars:5},
  {name:"Meena Rai",role:"Owner, Café Himalaya — Darjeeling",text:"The interactive menu alone paid for the entire subscription. Guests spend more, order more, and complain less.",stars:5},
];

export default function DemoPage() {
  const [formData,setFormData] = useState({name:"",email:"",phone:"",restaurant:"",tables:"",time:""});
  const [submitted,setSubmitted] = useState(false);
  const [submitting,setSubmitting] = useState(false);
  const handleChange = (e:React.ChangeEvent<HTMLInputElement|HTMLSelectElement>) => setFormData(p=>({...p,[e.target.name]:e.target.value}));
  const handleSubmit = async (e:React.FormEvent) => { e.preventDefault(); setSubmitting(true); await new Promise(r=>setTimeout(r,1600)); setSubmitting(false); setSubmitted(true); };

  return (
    <div className="min-h-screen px-6 py-20 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] pointer-events-none"
        style={{background:"radial-gradient(ellipse at center,rgba(245,158,11,0.1) 0%,transparent 70%)"}}/>
      <Section className="relative text-center max-w-4xl mx-auto mb-20">
        <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[rgba(245,158,11,0.3)] bg-[rgba(245,158,11,0.06)] text-[#F59E0B] text-sm font-medium mb-8">
          <span className="w-2 h-2 bg-[#F59E0B] rounded-full animate-pulse"/>Limited demo slots this week
        </motion.div>
        <motion.h1 variants={fadeUp} custom={1} className="text-5xl md:text-7xl font-bold mb-6 leading-[0.95]" style={{fontFamily:"'Playfair Display',serif"}}>
          See How Your Restaurant<br/><span className="text-gold-gradient italic">Can Run Smarter</span>
        </motion.h1>
        <motion.p variants={fadeUp} custom={2} className="text-white/50 text-xl max-w-2xl mx-auto">Book a free 30-minute personalised demo. We'll show you exactly how SmartQR works for your restaurant type — live, not slides.</motion.p>
      </Section>
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 mb-24">
        <Section>
          <motion.div variants={fadeUp} className="h-full flex flex-col gap-6">
            <div>
              <h2 className="text-3xl font-bold mb-2" style={{fontFamily:"'Playfair Display',serif"}}>Your 30-minute demo includes</h2>
              <p className="text-white/45 text-sm">No pitch decks. No fluff. Real product, real value.</p>
            </div>
            <ul className="flex flex-col gap-4">
              {demoIncludes.map(item => (
                <li key={item} className="flex items-center gap-3 text-white/75 text-sm">
                  <CheckCircle size={16} className="text-[#F59E0B] shrink-0"/>{item}
                </li>
              ))}
            </ul>
            <div className="grid grid-cols-3 gap-4">
              {[{icon:Zap,label:"Setup in 2hr"},{icon:Users,label:"No contracts"},{icon:BarChart3,label:"Free trial"}].map(item => (
                <div key={item.label} className="glass-card gradient-border rounded-xl p-4 text-center">
                  <item.icon size={18} className="text-[#F59E0B] mx-auto mb-2"/>
                  <p className="text-white/60 text-xs">{item.label}</p>
                </div>
              ))}
            </div>
            <div className="flex items-center gap-3 p-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
              <Phone size={18} className="text-[#F59E0B] shrink-0"/>
              <div>
                <p className="text-white/40 text-xs mb-0.5">Prefer to call first?</p>
                <a href="tel:7430072400" className="text-white text-sm font-semibold hover:text-[#F59E0B] transition-colors">7430072400</a>
              </div>
            </div>
          </motion.div>
        </Section>
        <Section>
          <motion.div variants={fadeUp} className="glass-card gradient-border rounded-3xl p-8">
            {submitted ? (
              <motion.div initial={{opacity:0,scale:0.9}} animate={{opacity:1,scale:1}} className="text-center py-10">
                <div className="w-20 h-20 bg-[rgba(245,158,11,0.1)] border border-[rgba(245,158,11,0.3)] rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <CheckCircle size={36} className="text-[#F59E0B]"/>
                </div>
                <h3 className="text-2xl font-bold text-white mb-3" style={{fontFamily:"'Playfair Display',serif"}}>Demo Booked! 🎉</h3>
                <p className="text-white/50 text-sm">Our team will call you within 2 hours to confirm your slot.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="flex items-center gap-3 mb-2"><Calendar size={18} className="text-[#F59E0B]"/><h3 className="text-lg font-bold" style={{fontFamily:"'Playfair Display',serif"}}>Book Your Free Demo</h3></div>
                {[{name:"name",label:"Your Name",placeholder:"Rajesh Kumar",type:"text"},{name:"email",label:"Email",placeholder:"you@restaurant.com",type:"email"},{name:"phone",label:"Phone Number",placeholder:"+91 XXXXX XXXXX",type:"tel"},{name:"restaurant",label:"Restaurant Name",placeholder:"Your Restaurant",type:"text"}].map(field => (
                  <div key={field.name}>
                    <label className="block text-xs text-white/40 font-medium mb-1.5 tracking-wide">{field.label}</label>
                    <input type={field.type} name={field.name} placeholder={field.placeholder} value={formData[field.name as keyof typeof formData]} onChange={handleChange} required
                      className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-white/20 focus:outline-none focus:border-[rgba(245,158,11,0.4)] transition-all"/>
                  </div>
                ))}
                <div className="grid grid-cols-2 gap-4">
                  {[{name:"tables",label:"No. of Tables",options:[{v:"",l:"Select"},{v:"1-10",l:"1–10"},{v:"11-25",l:"11–25"},{v:"26-50",l:"26–50"},{v:"50+",l:"50+"}]},{name:"time",label:"Preferred Time",options:[{v:"",l:"Select"},{v:"morning",l:"Morning (9–12)"},{v:"afternoon",l:"Afternoon (12–4)"},{v:"evening",l:"Evening (4–8)"}]}].map(sel => (
                    <div key={sel.name}>
                      <label className="block text-xs text-white/40 font-medium mb-1.5">{sel.label}</label>
                      <select name={sel.name} value={formData[sel.name as keyof typeof formData]} onChange={handleChange} required
                        className="w-full bg-[#111] border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[rgba(245,158,11,0.4)] transition-all">
                        {sel.options.map(o => <option key={o.v} value={o.v}>{o.l}</option>)}
                      </select>
                    </div>
                  ))}
                </div>
                <button type="submit" disabled={submitting}
                  className="flex items-center justify-center gap-2 bg-[#F59E0B] text-black font-bold px-6 py-4 rounded-xl hover:bg-[#FBBF24] transition-all hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(245,158,11,0.4)] disabled:opacity-70">
                  {submitting ? <><div className="w-4 h-4 border-2 border-black/40 border-t-black rounded-full animate-spin"/>Booking...</> : <>Book Free Demo <ArrowRight size={16}/></>}
                </button>
                <div className="flex items-center gap-2 justify-center text-xs text-white/25"><Clock size={12}/>30-minute session · No credit card required</div>
              </form>
            )}
          </motion.div>
        </Section>
      </div>
      <Section className="max-w-6xl mx-auto">
        <motion.h2 variants={fadeUp} className="text-4xl font-bold text-center mb-12" style={{fontFamily:"'Playfair Display',serif"}}>What restaurant owners say</motion.h2>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t,i) => (
            <motion.div key={t.name} variants={fadeUp} custom={i}
              className="glass-card gradient-border rounded-2xl p-7 hover:border-[rgba(245,158,11,0.25)] transition-all hover:-translate-y-1">
              <div className="flex gap-1 mb-4">{Array.from({length:t.stars}).map((_,j) => <Star key={j} size={14} className="fill-[#F59E0B] text-[#F59E0B]"/>)}</div>
              <p className="text-white/65 text-sm leading-relaxed mb-5">"{t.text}"</p>
              <div><p className="text-white font-semibold text-sm">{t.name}</p><p className="text-white/35 text-xs">{t.role}</p></div>
            </motion.div>
          ))}
        </div>
      </Section>
    </div>
  );
}