import { useState, useEffect, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ArrowRight, 
  Check, 
  MessageCircle, 
  Mail, 
  Github, 
  Twitter, 
  Linkedin,
  Monitor,
  Cpu,
  Box,
  Sun,
  Moon,
  ExternalLink,
  Clock,
  Layers,
  LayoutDashboard
} from "lucide-react";
import { THEMES, SERVICES, PRICING, PORTFOLIO, PROCESS } from "./constants";
import { Logo } from "./components/Logo";
import { Background3D } from "./components/Background3D";

const SectionHeader = ({ tag, title, subtitle, centered = false }: { tag: string; title: string; subtitle: string; centered?: boolean }) => (
  <div className={`mb-16 ${centered ? 'text-center mx-auto' : ''}`}>
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-[11px] font-bold tracking-[0.3em] text-emerald mb-4 uppercase"
    >
      {tag}
    </motion.div>
    <motion.h2 
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.1 }}
      className="text-4xl md:text-5xl font-black text-text mb-6 leading-tight"
    >
      {title}
    </motion.h2>
    <motion.p 
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.2 }}
      className={`text-muted text-lg leading-relaxed ${centered ? 'max-w-2xl mx-auto' : 'max-w-2xl'}`}
    >
      {subtitle}
    </motion.p>
  </div>
);

const ServiceCard = ({ service, index }: { service: any, index: number, key?: any }) => {
  const isSpecial = service.isSpecial;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -8, transition: { duration: 0.2 } }}
      className={`relative group p-8 rounded-2xl border transition-colors ${
        isSpecial ? 'bg-emerald/5 border-emerald/20' : 'bg-bg-secondary border-border hover:border-emerald/40'
      }`}
    >
      <div className="flex justify-between items-start mb-8">
        <div className="text-3xl text-emerald">
          {service.icon}
        </div>
        <span className={`text-[10px] font-bold tracking-widest px-3 py-1 rounded-full border ${
          isSpecial ? 'bg-emerald/10 border-emerald/30 text-emerald' : 'bg-text/5 border-text/10 text-muted'
        }`}>
          {service.category.toUpperCase()}
        </span>
      </div>
      <h3 className="text-xl font-bold text-text mb-4">{service.title}</h3>
      <p className="text-muted text-sm leading-relaxed mb-8">{service.description}</p>
      <div className="flex items-center gap-2 text-xs font-bold text-emerald opacity-0 group-hover:opacity-100 transition-opacity">
        DISCOVER MORE <ArrowRight size={14} />
      </div>
    </motion.div>
  );
};

const BotDemo = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: 'bot', text: "Zikomo! I'm Zedbot. How can I help you build today?" }
  ]);

  const responses = [
    "Our websites start at K18,500 with full SEO integration.",
    "WhatsApp bots can automate up to 90% of your customer queries.",
    "We specialize in 'Offline-First' apps for areas with spotty network.",
    "Zedbot projects usually take 4-8 weeks from discovery to delivery."
  ];

  const addMessage = (text: string) => {
    setMessages(prev => [...prev, { sender: 'user', text }]);
    setTimeout(() => {
      setMessages(prev => [...prev, { sender: 'bot', text: responses[Math.floor(Math.random() * responses.length)] }]);
    }, 800);
  };

  return (
    <div className="fixed bottom-8 right-8 z-[100]">
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 rounded-full bg-emerald text-bg shadow-2xl flex items-center justify-center cursor-pointer border-none"
      >
        {isOpen ? <ArrowRight size={24} className="rotate-90" /> : <MessageCircle size={24} />}
      </motion.button>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="absolute bottom-20 right-0 w-80 rounded-3xl bg-bg border border-border shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden"
          >
            <div className="p-4 bg-bg-secondary border-b border-border flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-emerald flex items-center justify-center text-bg font-black text-[10px]">ZB</div>
              <div>
                <div className="text-[10px] font-black text-white tracking-widest uppercase">Zedbot Assistant</div>
                <div className="text-[8px] text-emerald font-bold animate-pulse">ONLINE</div>
              </div>
            </div>
            <div className="h-64 overflow-y-auto p-4 space-y-4 text-[11px]">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] p-3 rounded-2xl ${m.sender === 'user' ? 'bg-emerald text-bg rounded-br-none' : 'bg-bg-secondary text-muted rounded-bl-none'}`}>
                    {m.text}
                  </div>
                </div>
              ))}
            </div>
            <div className="p-4 bg-bg-secondary/40 border-t border-border grid grid-cols-2 gap-2">
              <button 
                onClick={() => addMessage("Pricing info?")}
                className="p-2 rounded-lg bg-bg border border-border text-[8px] font-black text-muted hover:text-emerald hover:border-emerald transition-all uppercase"
              >
                Pricing?
              </button>
              <button 
                onClick={() => addMessage("App timeline?")}
                className="p-2 rounded-lg bg-bg border border-border text-[8px] font-black text-muted hover:text-emerald hover:border-emerald transition-all uppercase"
              >
                Timeline?
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [activePortalTab, setActivePortalTab] = useState('overview');
  const [projectId, setProjectId] = useState('');
  const [trackedProject, setTrackedProject] = useState<any>(null);

  const handleTrackProject = (e: FormEvent) => {
    e.preventDefault();
    if (projectId.toUpperCase() === 'ZED-001') {
      setTrackedProject({
        name: "EcoZambia Mobile Build",
        status: "Development",
        progress: 84,
        nextMilestone: "Beta Testing (Friday)",
        team: ["Mulenga (Lead)", "Sipo (UX)", "Joy (Frontend)"]
      });
    } else {
      alert("Try Project ID: ZED-001");
    }
  };

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(prev => prev === 'dark' ? 'light' : 'dark');

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const currentTheme = THEMES[theme];

  return (
    <div className="min-h-screen bg-bg selection:bg-emerald/30 font-sans">
      <Background3D theme={theme} />
      <BotDemo />

      {/* Navigation */}
      <header 
        className={`fixed top-0 left-0 right-0 z-50 px-8 py-4 flex items-center justify-between transition-all duration-300 ${
          isScrolled ? 'bg-bg/80 backdrop-blur-xl border-b border-border py-4' : 'bg-transparent py-8'
        }`}
      >
        <Logo w={140} theme={theme} />
        <div className="hidden md:flex items-center gap-10">
          {['services', 'work', 'tracking', 'pricing', 'about', 'contact'].map(link => (
            <button 
              key={link}
              onClick={() => scrollTo(link === 'tracking' ? 'tracking' : link)}
              className="text-xs font-semibold tracking-widest text-[#8892AA] hover:text-emerald transition-colors uppercase cursor-pointer"
            >
              {link}
            </button>
          ))}
          
          <button 
            onClick={toggleTheme}
            className="p-2 rounded-lg bg-bg-secondary border border-border text-text hover:border-emerald transition-all cursor-pointer"
            title="Toggle Theme"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <button 
            onClick={() => scrollTo('contact')}
            className="px-6 py-2.5 rounded-lg bg-emerald text-bg font-extrabold text-[11px] tracking-widest uppercase hover:scale-105 transition-transform cursor-pointer"
          >
            Get Started
          </button>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative h-screen flex flex-col items-center justify-center text-center px-6 z-10">
        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-6xl md:text-[8vw] font-black leading-[0.9] text-text tracking-tighter mb-8 uppercase"
        >
          DESIGN. <span className="text-emerald">BUILD.</span><br />
          <span className="text-copper">AUTOMATE.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-muted text-lg md:text-xl max-w-xl mx-auto mb-12 leading-relaxed"
        >
          Premium digital craftsmanship for African brands ready to dominate the global market.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <button 
            onClick={() => scrollTo('contact')}
            className="px-10 py-4 border-none rounded-xl bg-emerald text-bg font-black text-sm tracking-widest uppercase shadow-[0_0_40px_rgba(0,229,160,0.2)] hover:shadow-[0_0_60px_rgba(0,229,160,0.3)] transition-all transform hover:-translate-y-1 cursor-pointer"
          >
            Start a Project
          </button>
          <button 
            onClick={() => scrollTo('tracking')}
            className="px-10 py-4 rounded-xl bg-bg-secondary/60 border border-border text-text font-black text-sm tracking-widest uppercase hover:bg-bg-secondary transition-all cursor-pointer"
          >
            Track My Project
          </button>
        </motion.div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30"
        >
          <div className="w-px h-12 bg-gradient-to-b from-transparent to-emerald" />
          <span className="text-[9px] font-bold tracking-[0.5em] text-emerald">SCROLL</span>
        </motion.div>
      </section>

      {/* Services Section */}
      <section id="services" className="relative py-32 px-8 z-10">
        <div className="max-w-7xl mx-auto">
          <SectionHeader 
            tag="Expertise"
            title="Engineered for Impact"
            subtitle="From identity systems to complex automations, we build the digital infrastructure your business needs to scale effortlessly."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service, i) => (
              <ServiceCard key={service.id} service={service} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Project Tracking Section */}
      <section id="tracking" className="relative py-32 px-8 z-10 bg-emerald/[0.02]">
        <div className="max-w-7xl mx-auto">
          <SectionHeader 
            tag="Client Portal"
            title="Manage Your Build"
            subtitle="Enter your unique Project ID to monitor live progress, view upcoming milestones, and collaborate with your assigned studio team."
          />
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
            <div className="lg:col-span-1 p-10 rounded-3xl bg-bg-secondary border border-border">
              <h3 className="text-xl font-bold text-text mb-6">Track Status</h3>
              <form onSubmit={handleTrackProject} className="space-y-4">
                <div>
                  <label className="text-[10px] font-black tracking-widest text-muted uppercase mb-2 block">Project ID</label>
                  <input 
                    type="text" 
                    value={projectId}
                    onChange={(e) => setProjectId(e.target.value)}
                    placeholder="e.g. ZED-001"
                    className="w-full px-4 py-3 rounded-xl bg-bg border border-border text-text font-bold text-sm focus:border-emerald outline-none transition-all"
                  />
                </div>
                <button 
                  type="submit"
                  className="w-full py-4 rounded-xl bg-emerald text-bg font-black text-xs tracking-widest uppercase hover:scale-105 transition-all cursor-pointer"
                >
                  Retrieve Project
                </button>
              </form>
              <div className="mt-8 p-4 rounded-xl bg-emerald/5 border border-emerald/10">
                <p className="text-[10px] text-muted italic">Don't have a tracking ID? Check your initial onboarding email or message our Bot Assistant.</p>
              </div>
            </div>

            <div className="lg:col-span-2 min-h-[400px] rounded-3xl border border-border bg-bg/50 backdrop-blur-xl p-10 flex flex-col justify-center items-center">
              {trackedProject ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="w-full space-y-10"
                >
                  <div className="flex justify-between items-end">
                    <div>
                      <div className="text-[10px] font-black tracking-widest text-emerald uppercase mb-2">LIVE TRACKING</div>
                      <h4 className="text-3xl font-black text-text">{trackedProject.name}</h4>
                    </div>
                    <div className="text-right">
                      <div className="text-[10px] font-bold text-muted mb-1">CURRENT STAGE</div>
                      <div className="px-3 py-1 rounded-full bg-emerald/10 border border-emerald/30 text-emerald text-[10px] font-black tracking-wider uppercase">
                        {trackedProject.status}
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-bold text-muted mb-3">
                      <span>PROJECT COMPLETION</span>
                      <span className="text-emerald">{trackedProject.progress}%</span>
                    </div>
                    <div className="h-2 w-full bg-border rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${trackedProject.progress}%` }}
                        transition={{ duration: 1, delay: 0.2 }}
                        className="h-full bg-emerald shadow-[0_0_15px_rgba(0,229,160,0.5)]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-border/50">
                    <div>
                      <div className="text-[10px] font-bold text-muted uppercase mb-4 tracking-widest flex items-center gap-2">
                         <Clock size={12} className="text-emerald" /> Next Milestone
                      </div>
                      <p className="text-sm font-bold text-text">{trackedProject.nextMilestone}</p>
                    </div>
                    <div>
                      <div className="text-[10px] font-bold text-muted uppercase mb-4 tracking-widest flex items-center gap-2">
                         <Layers size={12} className="text-emerald" /> Studio Team
                      </div>
                      <div className="flex -space-x-2">
                        {trackedProject.team.map((name: string, i: number) => (
                          <div key={i} className="w-8 h-8 rounded-full bg-bg-secondary border-2 border-bg flex items-center justify-center text-[8px] font-bold text-white uppercase" title={name}>
                            {name[0]}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-bg-secondary flex items-center justify-center text-muted mx-auto">
                    <LayoutDashboard size={24} />
                  </div>
                  <h4 className="text-lg font-bold text-text">No Project Tracked</h4>
                  <p className="text-sm text-muted max-w-xs">Enter your Project ID to view the active development workspace.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="work" className="relative py-32 px-8 z-10">
        <div className="max-w-7xl mx-auto">
          <SectionHeader 
            tag="Portfolio"
            title="Featured Work"
            subtitle="Explore our latest builds across Africa — from high-bandwidth web apps to efficient WhatsApp bots."
            centered
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PORTFOLIO.map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative rounded-3xl overflow-hidden aspect-[4/5] border border-border bg-bg-secondary"
              >
                <img 
                  src={item.image} 
                  alt={`${item.title} - ${item.category} project by Zedbot Studios`} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-60 grayscale group-hover:grayscale-0 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/20 to-transparent p-10 flex flex-col justify-end">
                  <div className="text-[10px] font-black tracking-[0.4em] text-emerald mb-2 uppercase">{item.category}</div>
                  <h3 className="text-2xl font-black text-white mb-2">{item.title}</h3>
                  <p className="text-xs text-muted mb-6 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    {item.description}
                  </p>
                  <button className="flex items-center gap-2 text-xs font-black text-white">
                    VIEW CASE STUDY <ExternalLink size={14} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Digital Pipeline (Process) */}
      <section className="relative py-32 px-8 z-10">
        <div className="max-w-7xl mx-auto">
          <SectionHeader 
            tag="The Pipeline"
            title="How We Deliver Excellence"
            subtitle="Speed meets strategy. Our AI-augmented workflow cuts development time by 60% while maintaining premium quality."
          />
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {PROCESS.map((p, i) => (
              <div key={i} className="p-8 rounded-2xl bg-bg-secondary/40 border border-border group hover:border-emerald/40 transition-colors">
                <div className="text-5xl font-black text-text/5 group-hover:text-emerald/20 transition-colors mb-6">{p.step}</div>
                <h4 className="text-lg font-bold text-text mb-2">{p.title}</h4>
                <p className="text-sm text-muted leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="relative py-32 px-8 z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-[11px] font-bold tracking-[0.3em] text-emerald mb-4 uppercase"
            >
              INVESTMENT
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-black text-text"
            >
              Transparent Value
            </motion.h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PRICING.map((plan, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`p-10 rounded-3xl border flex flex-col ${
                  plan.isPopular ? 'bg-emerald/5 border-emerald/30 relative' : 'bg-bg-secondary/40 border-border'
                }`}
              >
                {plan.isPopular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-emerald text-bg text-[10px] font-black tracking-widest whitespace-nowrap">
                    MOST POPULAR
                  </div>
                )}
                <div className="text-[10px] font-bold tracking-[0.3em] text-muted uppercase mb-4">{plan.tier}</div>
                <div className="text-4xl font-black text-text mb-2">{plan.price}</div>
                <div className="text-xs text-muted mb-6">{plan.usd} USD Approx.</div>
                <p className="text-sm text-muted mb-8 pb-8 border-b border-border/50">{plan.desc}</p>
                
                <div className="space-y-4 mb-10 flex-grow">
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex gap-3 text-xs text-muted">
                      <Check size={14} className="text-emerald shrink-0" />
                      {feature}
                    </div>
                  ))}
                </div>

                <button className={`w-full py-4 border-none rounded-xl font-black text-xs tracking-widest uppercase transition-all cursor-pointer ${
                  plan.isPopular ? 'bg-emerald text-bg' : 'bg-text/5 text-text hover:bg-text/10 border border-text/10'
                }`}>
                  Select {plan.tier}
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About & Studio Vision Section */}
      <section id="about" className="relative py-32 px-8 bg-bg-secondary/40 border-y border-border z-10 overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <div className={`absolute -top-20 -left-20 w-64 h-64 blur-[100px] rounded-full ${theme === 'dark' ? 'bg-emerald/20' : 'bg-emerald/10'}`} />
            <SectionHeader 
              tag="The Studio"
              title="Premium Quality. Zambian Heart."
              subtitle="We're a Lusaka-based digital collective using advanced AI workflows to deliver world-class products. Our mission is to democratize high-end technology for the African digital economy."
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-12">
              {[
                { title: "AI-First", icon: <Cpu />, desc: "Intelligence in every line of code." },
                { title: "Multi-Cloud", icon: <Monitor />, desc: "Scale across African networks." },
                { title: "Secure", icon: <Box />, desc: "Privacy as a core feature." },
                { title: "Support", icon: <MessageCircle />, desc: "24/7 dedicated assistance." }
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="p-3 rounded-xl bg-emerald/10 text-emerald shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-text mb-1">{item.title}</h4>
                    <p className="text-xs text-muted leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-border/30 pt-8 mt-8">
              <h4 className="text-[10px] font-black tracking-[0.3em] text-emerald mb-4 uppercase">Core Capabilities</h4>
              <div className="flex flex-wrap gap-2">
                {SERVICES.map(s => (
                  <div key={s.id} className="px-3 py-1.5 rounded-lg bg-bg border border-border text-[10px] text-muted font-bold">
                    {s.title.toUpperCase()}
                  </div>
                ))}
              </div>
            </div>

            <button className="mt-12 px-10 py-4 rounded-xl bg-bg border border-border text-text font-black text-sm tracking-widest uppercase hover:border-emerald transition-all cursor-pointer">
              Our Vision
            </button>
          </div>

          <div className="relative group">
            <div className="aspect-[4/5] rounded-[40px] overflow-hidden border border-border bg-bg/50 relative flex items-center justify-center">
              {/* Dashboard/Project Management Preview Section */}
              <div className="absolute inset-4 rounded-[32px] overflow-hidden bg-bg border border-border flex flex-col">
                <div className="p-4 border-b border-border flex justify-between items-center bg-bg-secondary/40">
                  <div className="flex items-center gap-2">
                    <LayoutDashboard size={14} className="text-emerald" />
                    <span className="text-[10px] font-black tracking-widest text-white uppercase">Zedbot Dashboard</span>
                  </div>
                  <div className="flex gap-1">
                    <div className="w-2 h-2 rounded-full bg-border" />
                    <div className="w-2 h-2 rounded-full bg-border" />
                    <div className="w-2 h-2 rounded-full bg-emerald" />
                  </div>
                </div>
                <div className="flex-grow p-4 grid grid-cols-2 gap-3 overflow-hidden">
                  <div className="col-span-2 p-3 rounded-xl bg-emerald/5 border border-emerald/20">
                    <div className="flex justify-between text-[8px] font-bold text-emerald mb-1">
                      <span>ACTIVE PROJECT: MOBILE APP</span>
                      <span>84% COMPLETE</span>
                    </div>
                    <div className="h-1 w-full bg-emerald/10 rounded-full overflow-hidden">
                      <div className="h-full w-[84%] bg-emerald" />
                    </div>
                  </div>
                  <div className="p-3 rounded-xl border border-border bg-bg-secondary/20">
                    <div className="text-[7px] text-muted mb-2">MILESTONES</div>
                    <div className="space-y-2">
                      {[1,2,3].map(i => (
                        <div key={i} className="flex gap-2 items-center">
                          <Check size={8} className="text-emerald" />
                          <div className="h-1 w-10 bg-border rounded-full" />
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="p-3 rounded-xl border border-border bg-bg-secondary/20">
                    <div className="text-[7px] text-muted mb-2">TEAM FEED</div>
                    <div className="space-y-2">
                      <div className="flex gap-2 items-center">
                        <div className="w-4 h-4 rounded-full bg-copper/20" />
                        <div className="h-1 w-12 bg-border rounded-full" />
                      </div>
                      <div className="flex gap-2 items-center">
                        <div className="w-4 h-4 rounded-full bg-emerald/20" />
                        <div className="h-1 w-8 bg-border rounded-full" />
                      </div>
                    </div>
                  </div>
                  <div className="col-span-2 p-4 flex flex-col items-center justify-center text-center">
                    <div className="text-[10px] font-bold text-white mb-2">Real-time Collaboration</div>
                    <p className="text-[8px] text-muted">Manage roadmaps and communicate directly with the Zedbot studio team.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="relative py-32 px-8 z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <div className="text-[11px] font-bold tracking-[0.4em] text-copper mb-6 uppercase">Ready to Start?</div>
            <h2 className="text-5xl md:text-7xl font-black text-text mb-8 uppercase">
              Let's build<br />
              <span className="text-emerald italic">something great.</span>
            </h2>
          </motion.div>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <a 
              href="https://wa.me/260" 
              target="_blank" 
              rel="noreferrer"
              className="flex items-center justify-center gap-3 px-12 py-5 rounded-2xl bg-[#25D366] text-white no-underline font-black text-sm tracking-widest uppercase shadow-xl hover:scale-105 transition-all w-full sm:w-auto"
            >
              <MessageCircle size={20} /> WhatsApp Us
            </a>
            <a 
              href="mailto:hello@zedbuild.co.zm"
              className="flex items-center justify-center gap-3 px-12 py-5 rounded-2xl bg-text text-bg no-underline font-black text-sm tracking-widest uppercase shadow-xl hover:scale-105 transition-all w-full sm:w-auto"
            >
              <Mail size={20} /> Email Hello
            </a>
          </div>
        </div>
      </section>

      </main>

      {/* Footer */}
      <footer className="relative py-12 px-8 border-t border-border z-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
            <Logo w={160} theme={theme} />
            <div className="flex gap-10">
              {['services', 'work', 'pricing', 'about'].map(link => (
                <button 
                  key={link}
                  onClick={() => scrollTo(link)}
                  className="text-[10px] font-bold tracking-widest text-[#8892AA] hover:text-emerald transition-colors uppercase cursor-pointer"
                >
                  {link}
                </button>
              ))}
            </div>
            <div className="flex gap-8">
              <Github className="text-text hover:text-emerald cursor-pointer transition-colors" size={20} />
              <Twitter className="text-text hover:text-emerald cursor-pointer transition-colors" size={20} />
              <Linkedin className="text-text hover:text-emerald cursor-pointer transition-colors" size={20} />
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-bold tracking-widest text-muted uppercase">
            <div>© 2025 Zedbot Studios. All Rights Reserved.</div>
            <div className="flex gap-8">
              <span className="hover:text-emerald cursor-pointer">Privacy Policy</span>
              <span className="hover:text-emerald cursor-pointer">Terms of Service</span>
            </div>
            <div>Built for the African Digital Economy</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
