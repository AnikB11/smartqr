"use client";
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Phone, Mail, MapPin, Send, CheckCircle } from "lucide-react";

const fadeUp = { hidden:{opacity:0,y:30}, visible:(i=0)=>({opacity:1,y:0,transition:{duration:0.6,delay:i*0.1,ease:[0.22,1,0.36,1]}}) };
function Section({children,className=""}:{children:React.ReactNode;className?:string}){const ref=useRef(null);const inView=useInView(ref,{once:true,margin:"-60px"});return <motion.div ref={ref} initial="hidden" animate={inView?"visible":"hidden"} className={className}>{children}</motion.div>}

const contactInfo = [
  {icon:Phone,label:"Call Us",values:["7430072400","6297200976"],href:"tel:7430072400"},
  {icon:Mail,label:"Email Us",values:["maitresikkim@gmail.com"],href:"mailto:maitresikkim@gmail.com"},
  {icon:MapPin,label:"Based In",values:["Sikkim, India","Serving PAN India"],href:null},
];

export default function ContactPage() {
  const [formData,setFormData] = useState({name:"",email:"",phone:"",restaurant:"",message:""});
  const [submitted,setSubmitted] = useState(false);
  const [submitting,setSubmitting] = useState(false);
  const handleChange = (e:React.ChangeEvent<HTMLInputElement|HTMLTextAreaElement>) => setFormData(p=>({...p,[e.target.name]:e.target.value}));
  const handleSubmit = async (e:React.FormEvent) => { e.preventDefault(); setSubmitting(true); await new Promise(r=>setTimeout(r,1500)); setSubmitting(false); setSubmitted(true); };

  return (
    <div className="min-h-screen px-6 py-20">
      <Section className="text-center max-w-3xl mx-auto mb-20">
        <motion.p variants={fadeUp} className="text-[#F59E0B] text-xs tracking-widest uppercase font-semibold mb-3">Get In Touch</motion.p>
        <motion.h1 variants={fadeUp} custom={1} className="text-5xl md:text-6xl font-bold mb-5 leading-tight" style={{fontFamily:"'Playfair Display',serif"}}>
          Transform your restaurant. <span className="text-gold-gradient italic">Let's talk.</span>
        </motion.h1>
        <motion.p variants={fadeUp} custom={2} className="text-white/50 text-lg">Our team is ready to answer your questions and get you set up within 24 hours.</motion.p>
      </Section>
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-5 gap-8">
          <Section className="md:col-span-2 flex flex-col gap-5">
            {contactInfo.map((info,i) => (
              <motion.div key={info.label} variants={fadeUp} custom={i} className="glass-card gradient-border rounded-2xl p-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-[rgba(245,158,11,0.1)] border border-[rgba(245,158,11,0.2)] rounded-xl flex items-center justify-center shrink-0">
                    <info.icon size={18} className="text-[#F59E0B]"/>
                  </div>
                  <div>
                    <p className="text-xs text-white/35 font-semibold tracking-wide mb-2">{info.label}</p>
                    {info.values.map(v => info.href
                      ? <a key={v} href={info.href} className="text-white font-medium text-sm hover:text-[#F59E0B] transition-colors block">{v}</a>
                      : <p key={v} className="text-white font-medium text-sm">{v}</p>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
            <motion.div variants={fadeUp} custom={3} className="rounded-2xl p-6"
              style={{background:"linear-gradient(135deg,rgba(245,158,11,0.12),rgba(245,158,11,0.04))",border:"1px solid rgba(245,158,11,0.2)"}}>
              <div className="flex items-center gap-3 mb-2"><div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"/><span className="text-emerald-400 text-xs font-semibold">Fast Response</span></div>
              <p className="text-white/60 text-sm">We typically respond within <span className="text-white font-semibold">2–4 hours</span> during business hours.</p>
            </motion.div>
          </Section>
          <Section className="md:col-span-3">
            <motion.div variants={fadeUp} className="glass-card gradient-border rounded-3xl p-8 md:p-10">
              {submitted ? (
                <motion.div initial={{opacity:0,scale:0.9}} animate={{opacity:1,scale:1}} className="text-center py-12">
                  <div className="w-16 h-16 bg-[rgba(245,158,11,0.1)] border border-[rgba(245,158,11,0.3)] rounded-2xl flex items-center justify-center mx-auto mb-5">
                    <CheckCircle size={28} className="text-[#F59E0B]"/>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3" style={{fontFamily:"'Playfair Display',serif"}}>Message Sent!</h3>
                  <p className="text-white/50">We'll get back to you within a few hours. Thanks for reaching out.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <h3 className="text-xl font-bold text-white mb-2" style={{fontFamily:"'Playfair Display',serif"}}>Send us a message</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {[{name:"name",label:"Your Name",placeholder:"Rahul Sharma",type:"text"},{name:"email",label:"Email Address",placeholder:"rahul@restaurant.com",type:"email"},{name:"phone",label:"Phone Number",placeholder:"+91 98765 43210",type:"tel"},{name:"restaurant",label:"Restaurant Name",placeholder:"Spice Garden",type:"text"}].map(field => (
                      <div key={field.name}>
                        <label className="block text-xs text-white/40 font-medium mb-2 tracking-wide">{field.label}</label>
                        <input type={field.type} name={field.name} placeholder={field.placeholder} value={formData[field.name as keyof typeof formData]} onChange={handleChange} required
                          className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-white/20 focus:outline-none focus:border-[rgba(245,158,11,0.4)] transition-all"/>
                      </div>
                    ))}
                  </div>
                  <div>
                    <label className="block text-xs text-white/40 font-medium mb-2 tracking-wide">Message</label>
                    <textarea name="message" placeholder="Tell us about your restaurant..." value={formData.message} onChange={handleChange} rows={4}
                      className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-white/20 focus:outline-none focus:border-[rgba(245,158,11,0.4)] transition-all resize-none"/>
                  </div>
                  <button type="submit" disabled={submitting}
                    className="flex items-center justify-center gap-2 bg-[#F59E0B] text-black font-bold px-8 py-4 rounded-xl hover:bg-[#FBBF24] transition-all hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(245,158,11,0.4)] disabled:opacity-70">
                    {submitting ? <><div className="w-4 h-4 border-2 border-black/40 border-t-black rounded-full animate-spin"/>Sending...</> : <><Send size={16}/>Send Message</>}
                  </button>
                </form>
              )}
            </motion.div>
          </Section>
        </div>
      </div>
    </div>
  );
}