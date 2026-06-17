import React, { useState } from 'react';
import { presentationData } from './data';
import { Accordion } from './components/Accordion';
import { motion, AnimatePresence } from 'motion/react';
import {
  Monitor, Megaphone, Users, Lightbulb, Compass, Clipboard, Star,
  TrendingDown, TrendingUp, BarChart2, Award, Truck, UserCheck, User,
  Menu, X, CheckCircle2, ChevronLeft
} from 'lucide-react';

const iconMap: Record<string, React.ElementType> = {
  users: Users,
  megaphone: Megaphone,
  monitor: Monitor,
  compass: Compass,
  clipboard: Clipboard,
  star: Star,
  'trending-down': TrendingDown,
  'bar-chart-2': BarChart2,
  lightbulb: Lightbulb,
  award: Award,
  'trending-up': TrendingUp,
  truck: Truck,
  'user-check': UserCheck,
  user: User,
  'check-circle': CheckCircle2
};

function Section({ children, className = "", id }: { children: React.ReactNode, className?: string, id?: string }) {
  return (
    <section id={id} className={`min-h-[80vh] flex flex-col justify-center py-20 ${className}`}>
      <div className="w-full max-w-6xl mx-auto px-6">
        {children}
      </div>
    </section>
  );
}

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -40% 0px' }
    );

    const sections = document.querySelectorAll('section[id]');
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const navLinks = [
    { id: 'intro', label: 'مقدمه' },
    { id: 'strategy', label: 'استراتژی اجرا' },
    { id: 'pillars', label: 'ارکان عملیاتی' },
    { id: 'timeline', label: 'زمان‌بندی' },
    { id: 'deliverables', label: 'خروجی‌ها' },
    { id: 'future', label: 'افق پیش‌رو' }
  ];

  return (
    <div className="min-h-screen bg-surface font-sans" dir="rtl">
      {/* HEADER */}
      <header className="sticky top-0 bg-surface/90 backdrop-blur-md z-40 border-b border-border-main">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/araz.png" alt="Araz Hotel Logo" className="h-14 object-contain" />
          </div>
          <div className="hidden lg:flex items-center gap-2">
             {navLinks.map((link) => (
               <a 
                 key={link.id} 
                 href={`#${link.id}`} 
                 className={`px-5 py-2.5 rounded-full font-medium transition-all duration-300 ${activeSection === link.id ? 'bg-primary text-white shadow-sm' : 'text-text-secondary hover:bg-white hover:text-primary'}`}
               >
                 {link.label}
               </a>
             ))}
          </div>
          <button 
             className="lg:hidden p-2 text-primary hover:bg-white rounded-lg transition-colors"
             onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
             {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* MOBILE MENU */}
      <AnimatePresence>
         {isMenuOpen && (
            <motion.div 
               initial={{ opacity: 0, height: 0 }}
               animate={{ opacity: 1, height: 'auto' }}
               exit={{ opacity: 0, height: 0 }}
               className="lg:hidden bg-white border-b border-border-main overflow-hidden sticky top-20 z-30 shadow-lg"
            >
               <div className="flex flex-col p-4 space-y-1">
                 {navLinks.map((link) => (
                   <a 
                     key={link.id} 
                     href={`#${link.id}`} 
                     onClick={() => setIsMenuOpen(false)} 
                     className={`font-medium py-3 px-4 rounded-xl transition-all duration-300 ${activeSection === link.id ? 'bg-primary text-white shadow-md' : 'text-text-secondary hover:bg-surface'}`}
                   >
                     {link.label}
                   </a>
                 ))}
               </div>
            </motion.div>
         )}
      </AnimatePresence>

      {/* HERO SECTION */}
      <Section className="relative overflow-hidden pt-32 pb-20">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-light/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2" />
        
        <div className="relative z-10 flex flex-col items-center justify-center text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-primary mb-6 leading-tight max-w-4xl"
          >
            {presentationData.hero.title}
          </motion.h1>
          <motion.h2 
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ delay: 0.2 }}
             className="text-xl md:text-2xl text-accent font-medium max-w-3xl mb-16 leading-relaxed"
          >
            {presentationData.hero.subtitle}
          </motion.h2>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="bg-white/80 backdrop-blur border border-border-main rounded-3xl p-8 md:p-12 w-full max-w-4xl shadow-xl shadow-border-main/50"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-12 text-right">
              {presentationData.hero.items.map((item, idx) => (
                <div key={idx} className="flex flex-col border-b border-border-main pb-4">
                  <span className="text-sm font-semibold text-accent mb-2 uppercase tracking-wide">{item.label}</span>
                  <span className="text-lg font-medium text-text-main">{item.value}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </Section>

      {/* INTRODUCTION */}
      <Section id="intro" className="bg-white/50">
         <motion.div 
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="max-w-4xl mx-auto"
         >
           <h2 className="text-3xl md:text-4xl font-bold text-primary mb-10 text-center">
             {presentationData.introduction.title}
           </h2>
           <div className="space-y-6 text-xl text-text-secondary leading-loose text-justify mb-12">
             {presentationData.introduction.paragraphs.map((p, i) => (
               <p key={i}>{p}</p>
             ))}
           </div>
           
           <div className="bg-primary/5 border-r-4 border-primary p-8 rounded-l-2xl">
             <p className="text-xl font-bold text-text-main leading-loose text-justify">
               <span className="text-primary block mb-2">نتیجه مورد انتظار:</span>
               {presentationData.introduction.expectedOutcome}
             </p>
           </div>
         </motion.div>
      </Section>

      {/* STRATEGY */}
      <Section id="strategy">
         <motion.div 
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="max-w-4xl mx-auto text-center"
         >
           <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4 text-center">
             {presentationData.strategy.title}
           </h2>
           <p className="text-center text-2xl text-accent font-bold mb-16 tracking-widest">
             {presentationData.strategy.subtitle}
           </p>

           <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-right">
             {presentationData.strategy.paragraphs.map((p, i) => (
               <div key={i} className="bg-white p-8 rounded-3xl shadow-sm border border-border-main hover:shadow-md transition-all">
                  <div className="w-14 h-14 rounded-full bg-surface border border-accent/20 flex items-center justify-center mb-6 text-primary font-bold text-xl">
                    0{i+1}
                  </div>
                  <p className="text-lg text-text-secondary leading-loose text-justify">
                    {p}
                  </p>
               </div>
             ))}
           </div>
         </motion.div>
      </Section>

      {/* PILLARS (Accordion) */}
      <Section className="bg-primary text-white" id="pillars">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">{presentationData.pillars.title}</h2>
            <p className="text-lg text-white/90 leading-relaxed max-w-3xl mx-auto text-justify whitespace-pre-line">
              {presentationData.pillars.intro}
            </p>
          </div>

          <div className="space-y-12 mb-16">
            {presentationData.pillars.groups.map((group, idx) => (
              <div key={idx} className="bg-white/10 p-6 md:p-8 rounded-3xl backdrop-blur-sm border border-white/20">
                <h3 className="text-2xl font-bold mb-6 text-accent-soft">{group.title}</h3>
                <div className="space-y-4">
                  {group.items.map((item, i) => (
                    <Accordion key={i} title={item.title} content={item.content} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* TIMELINE */}
      <Section id="timeline">
        <h2 className="text-3xl md:text-4xl font-bold text-primary mb-16 text-center">
          {presentationData.timeline.title}
        </h2>
        
        <div className="max-w-3xl mx-auto relative">
          <div className="absolute top-0 bottom-0 right-8 md:right-1/2 border-r-2 border-accent border-dashed" />
          
          <div className="space-y-12">
            {presentationData.timeline.items.map((item, idx) => (
              <div key={idx} className={`relative flex items-center ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                <div className="absolute right-8 md:right-1/2 translate-x-1/2 w-4 h-4 rounded-full bg-surface border-4 border-primary" />
                
                <div className={`w-full md:w-1/2 pl-16 pr-2 md:px-12 ${idx % 2 === 0 ? 'md:text-right' : 'md:text-left text-right'}`}>
                   <div className="bg-white p-6 rounded-2xl shadow-sm border border-border-main hover:shadow-md transition-shadow">
                     <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-primary-hover font-bold text-sm mb-3">
                       {item.phase}
                     </span>
                     <p className="text-lg text-text-main leading-relaxed font-medium">
                       {item.desc}
                     </p>
                   </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* DELIVERABLES */}
      <Section id="deliverables" className="bg-white/40">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            {presentationData.deliverables.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {presentationData.deliverables.items.map((item, idx) => {
            const Icon = iconMap[item.icon] || CheckCircle2;
            return (
              <div key={idx} className="bg-white p-8 rounded-3xl border border-border-main shadow-sm hover:-translate-y-1 transition-transform text-center">
                <div className="w-16 h-16 bg-surface rounded-2xl flex items-center justify-center mb-6 mx-auto">
                  <Icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-text-main mb-3">{item.title}</h3>
                <p className="text-text-secondary leading-relaxed">{item.desc}</p>
              </div>
            )
          })}
        </div>
      </Section>

      {/* FUTURE */}
      <Section id="future">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              {presentationData.future.title}
            </h2>
            {presentationData.future.subtitle && (
              <p className="text-xl text-accent font-bold mb-6">
                {presentationData.future.subtitle}
              </p>
            )}
            <p className="text-lg text-text-secondary leading-relaxed max-w-2xl mx-auto">
              {presentationData.future.intro}
            </p>
          </div>

          <div className="space-y-6">
             {presentationData.future.items.map((item, idx) => (
                <div key={idx} className="bg-white border border-border-main p-6 md:p-8 rounded-2xl flex flex-col md:flex-row gap-6 items-start md:items-center shadow-sm">
                   <div className="p-4 bg-surface rounded-xl shrink-0">
                      <ChevronLeft className="w-6 h-6 text-primary" />
                   </div>
                   <div>
                      <h3 className="text-xl font-bold text-text-main mb-2">{item.title}</h3>
                      <p className="text-text-secondary leading-relaxed">{item.content}</p>
                   </div>
                </div>
             ))}
          </div>
        </div>
      </Section>

      {/* FOOTER */}
      <footer className="bg-text-main border-t border-text-main text-text-secondary py-12 text-center text-sm">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <span className="font-bold tracking-widest uppercase text-surface">ARAZ HOTEL</span>
          <p className="text-border-main">طرح جامع توسعه و ارتقا - F&B</p>
          <p dir="ltr" className="text-border-main">
            powered by : <a href="https://horecacore.info" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">horecacore.info</a>
          </p>
        </div>
      </footer>
    </div>
  );
}
