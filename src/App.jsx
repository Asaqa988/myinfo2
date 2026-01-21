import React, { useState, useEffect } from 'react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  Phone, 
  MapPin, 
  ExternalLink, 
  ChevronRight, 
  Code, 
  Cpu, 
  Shield, 
  Globe, 
  Award, 
  BookOpen,
  Briefcase,
  Layers,
  Terminal,
  Database,
  Sparkles,
  Zap,
  Bot
} from 'lucide-react';

const Portfolio = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const resumeData = {
    name: "Abdulraheem Alsaka",
    title: "AI & Digital Transformation Engineer",
    summary: "Transforming complex workflows into enterprise-ready digital services. Specialist in MERN stack, n8n orchestration, and AI-driven automation frameworks for the financial and service sectors.",
    contact: {
      phone: "+962 797 700 235",
      email: "asaqa001@gmail.com",
      location: "Amman, Jordan"
    },
    skills: [
      { category: "Databases", icon: <Database size={20} />, items: ["PostgreSQL Admin", "Query Tuning", "PL/pgSQL", "High Availability"] },
      { category: "Automation", icon: <Zap size={20} />, items: ["n8n Workflows", "Python / Bash", "Ansible", "CI/CD Pipelines"] },
      { category: "Cloud & Ops", icon: <Globe size={20} />, items: ["AWS / Azure / GCP", "Docker & K8s", "Liquibase", "Security Audits"] },
      { category: "AI & Dev", icon: <Bot size={20} />, items: ["MERN Stack", "OpenAI APIs", "NLP Pipelines", "Agentic Workflows"] }
    ],
    experience: [
      {
        company: "dogan voyages",
        role: "AI Consultant",
        period: "2023 - Present",
        desc: "Strategic advisory on AI adoption and intelligent automation frameworks to enhance operational efficiency."
      },
      {
        company: "Islamic International Arab Bank",
        role: "Senior Automation Engineer",
        period: "2023 - 2025",
        desc: "Led enterprise CI/CD automation and integrated AI-enabled quality controls for banking systems."
      },
      {
        company: "HTU",
        role: "Senior Instructor",
        period: "2022 - 2025",
        desc: "Delivering advanced training in Quality Assurance and Automation to the next generation of engineers."
      }
    ],
    projects: [
      {
        title: "Careerak",
        tag: "AI PLATFORM",
        desc: "AI-powered platform matching job seekers using natural language profiling and skill analysis.",
        year: "2024",
        color: "from-cyan-500 to-blue-500"
      },
      {
        title: "Jawabto",
        tag: "NLP ENGINE",
        desc: "Multilingual AI automation system for customer engagement with real-time response pipelines.",
        year: "2024",
        color: "from-purple-500 to-pink-500"
      },
      {
        title: "AI ERP for Social",
        tag: "AUTOMATION",
        desc: "Enterprise solution managing business page operations and analytics through OpenAI integrations.",
        year: "2024",
        color: "from-orange-500 to-red-500"
      },
      {
        title: "Workflow SaaS",
        tag: "CLOUD KIT",
        desc: "n8n-based SaaS service integrated with WhatsApp, Stripe, and Google Sheets for SMEs.",
        year: "2023",
        color: "from-emerald-500 to-teal-500"
      }
    ],
    certs: [
      "PMP® - Project Management Professional",
      "ISTQB - Certified Tester",
      "ISTQB - Certified Agile Tester",
      "CSM - Certified Scrum Master",
      "ISACA - Certified COBIT 5",
      "Microsoft Azure - AZ-900",
      "AI in Cybersecurity (2025)",
      "Train the Trainer (TOT)"
    ]
  };

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 font-sans selection:bg-cyan-500/30 overflow-x-hidden">
      {/* Dynamic Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-[#020617]/80 backdrop-blur-xl border-b border-white/5 py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-2 group cursor-default">
            <div className="w-8 h-8 bg-gradient-to-tr from-cyan-500 to-blue-600 rounded-lg rotate-3 group-hover:rotate-12 transition-transform duration-300"></div>
            <span className="font-bold text-xl tracking-tighter text-white">ALSAKA.</span>
          </div>
          
          <div className="hidden md:flex gap-10 text-xs font-bold uppercase tracking-widest text-slate-400">
            <a href="#about" className="hover:text-cyan-400 transition-colors">Origins</a>
            <a href="#projects" className="hover:text-cyan-400 transition-colors">Labs</a>
            <a href="#experience" className="hover:text-cyan-400 transition-colors">History</a>
            <a href="#skills" className="hover:text-cyan-400 transition-colors">Tech</a>
          </div>

          <button className="bg-white text-slate-900 px-6 py-2 rounded-full text-xs font-bold hover:scale-105 active:scale-95 transition-all uppercase tracking-tighter">
            Initiate Contact
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="about" className="relative pt-40 pb-20 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-[10px] font-black tracking-widest uppercase mb-8 border border-cyan-500/20">
              <Sparkles size={12} /> Digital Transformation Expert
            </div>
            <h1 className="text-6xl md:text-8xl font-black text-white mb-8 tracking-tighter leading-none">
              Engineering <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600">Intelligence.</span>
            </h1>
            <p className="text-xl text-slate-400 leading-relaxed max-w-xl mb-10">
              {resumeData.summary}
            </p>
            
            <div className="flex flex-wrap gap-4 mb-12">
              <div className="group flex items-center gap-3 bg-white/5 border border-white/10 px-5 py-3 rounded-2xl hover:bg-white/10 transition-all">
                <div className="p-2 bg-blue-500/20 rounded-lg text-blue-400"><Mail size={18}/></div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Email</p>
                  <p className="text-sm font-medium">{resumeData.contact.email}</p>
                </div>
              </div>
              <div className="group flex items-center gap-3 bg-white/5 border border-white/10 px-5 py-3 rounded-2xl hover:bg-white/10 transition-all">
                <div className="p-2 bg-purple-500/20 rounded-lg text-purple-400"><MapPin size={18}/></div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Location</p>
                  <p className="text-sm font-medium">{resumeData.contact.location}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative group perspective-1000 hidden lg:block">
            <div className="relative z-10 bg-gradient-to-br from-white/10 to-transparent border border-white/10 p-8 rounded-[40px] backdrop-blur-3xl transform rotate-3 group-hover:rotate-0 transition-transform duration-700">
              <div className="space-y-6">
                <div className="h-4 w-1/2 bg-white/10 rounded-full"></div>
                <div className="h-4 w-3/4 bg-white/10 rounded-full"></div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="aspect-square bg-cyan-500/20 rounded-2xl animate-pulse"></div>
                  <div className="aspect-square bg-blue-500/20 rounded-2xl animate-pulse" style={{ animationDelay: '0.5s' }}></div>
                  <div className="aspect-square bg-purple-500/20 rounded-2xl animate-pulse" style={{ animationDelay: '1s' }}></div>
                </div>
                <div className="h-20 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center">
                  <span className="text-xs font-mono text-cyan-400 opacity-50"># system_status: operational</span>
                </div>
              </div>
            </div>
            {/* Visual Flare */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-blue-500/20 rounded-full blur-[100px] -z-10 group-hover:bg-cyan-500/30 transition-all duration-700"></div>
          </div>
        </div>
      </section>

      {/* Skill Matrix */}
      <section id="skills" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-20 text-center">
            <h2 className="text-4xl font-bold text-white mb-4 tracking-tight italic">Tech Matrix</h2>
            <div className="w-16 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 mx-auto rounded-full"></div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {resumeData.skills.map((skill, idx) => (
              <div key={idx} className="bg-white/[0.02] border border-white/5 p-8 rounded-[32px] hover:bg-white/[0.05] hover:border-white/10 transition-all duration-300 group">
                <div className="mb-6 text-cyan-400 group-hover:scale-110 transition-transform">{skill.icon}</div>
                <h3 className="text-lg font-bold text-white mb-4">{skill.category}</h3>
                <div className="flex flex-wrap gap-2">
                  {skill.items.map((item, sIdx) => (
                    <span key={sIdx} className="text-xs py-1 px-3 bg-white/5 rounded-full text-slate-400 border border-white/5">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Labs */}
      <section id="projects" className="py-24 bg-white/5 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <p className="text-cyan-500 text-xs font-black tracking-widest uppercase mb-2">Projects</p>
              <h2 className="text-4xl font-bold text-white tracking-tight">The Innovation Labs</h2>
            </div>
            <div className="flex gap-4">
              <div className="px-4 py-2 rounded-full border border-white/10 text-xs font-bold text-slate-400">01 / LATEST WORK</div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {resumeData.projects.map((p, idx) => (
              <div key={idx} className="group relative overflow-hidden rounded-[40px] bg-[#0f172a] border border-white/5 hover:border-white/20 transition-all duration-500">
                <div className="p-10 relative z-10 h-full flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-center mb-8">
                      <span className="text-[10px] font-black tracking-widest text-slate-500 uppercase">{p.tag}</span>
                      <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-slate-900 transition-all duration-500">
                        <ExternalLink size={16} />
                      </div>
                    </div>
                    <h3 className="text-3xl font-bold text-white mb-4 group-hover:translate-x-2 transition-transform duration-500">{p.title}</h3>
                    <p className="text-slate-400 leading-relaxed mb-8">{p.desc}</p>
                  </div>
                  <div className="flex items-center gap-4 text-xs font-bold text-slate-500">
                    <span className="flex items-center gap-1"><Terminal size={12}/> AI AGENT</span>
                    <span className="w-1 h-1 rounded-full bg-slate-700"></span>
                    <span>{p.year}</span>
                  </div>
                </div>
                {/* Decorative background glow */}
                <div className={`absolute -bottom-20 -right-20 w-64 h-64 bg-gradient-to-br ${p.color} opacity-0 group-hover:opacity-20 blur-[60px] transition-opacity duration-700`}></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience / Timeline */}
      <section id="experience" className="py-24">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-white mb-16 italic text-center uppercase tracking-tighter">Career Evolution</h2>
          
          <div className="space-y-16">
            {resumeData.experience.map((exp, idx) => (
              <div key={idx} className="relative pl-12 before:absolute before:left-0 before:top-0 before:w-px before:h-full before:bg-gradient-to-b before:from-cyan-500 before:to-transparent">
                <div className="absolute left-[-5px] top-0 w-[11px] h-[11px] rounded-full bg-cyan-500 shadow-[0_0_15px_rgba(6,182,212,0.5)]"></div>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                  <h3 className="text-2xl font-bold text-white">{exp.role}</h3>
                  <span className="text-xs font-black text-slate-500 bg-white/5 px-3 py-1 rounded-full border border-white/10">{exp.period}</span>
                </div>
                <p className="text-cyan-500 font-bold mb-4 tracking-wide uppercase text-xs">{exp.company}</p>
                <p className="text-slate-400 leading-relaxed max-w-2xl">{exp.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications - Marquee Style */}
      <section className="py-20 bg-cyan-600/5 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 mb-12 flex justify-between items-center">
            <h2 className="text-xl font-bold text-white flex items-center gap-2"><Award size={20} className="text-cyan-400"/> Verified Expertise</h2>
            <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Global Standards</div>
        </div>
        <div className="flex gap-4 animate-scroll px-6 whitespace-nowrap">
           {[...resumeData.certs, ...resumeData.certs].map((cert, idx) => (
             <div key={idx} className="inline-block bg-[#0f172a] border border-white/5 px-8 py-4 rounded-2xl text-sm font-medium text-slate-300">
               {cert}
             </div>
           ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-white/5 relative">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-6xl font-black text-white mb-12 tracking-tighter">Ready to <span className="text-cyan-500">Automate?</span></h2>
          <div className="flex justify-center gap-4 mb-16">
            <a href="#" className="p-4 bg-white/5 rounded-2xl hover:bg-white/10 hover:text-cyan-400 transition-all border border-white/5"><Linkedin size={24}/></a>
            <a href="#" className="p-4 bg-white/5 rounded-2xl hover:bg-white/10 hover:text-white transition-all border border-white/5"><Github size={24}/></a>
            <a href={`mailto:${resumeData.contact.email}`} className="p-4 bg-white/5 rounded-2xl hover:bg-white/10 hover:text-red-400 transition-all border border-white/5"><Mail size={24}/></a>
          </div>
          <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-slate-500 text-[10px] font-bold uppercase tracking-[0.2em]">
            <p>© {new Date().getFullYear()} ABDULRAHEEM ALSAKA</p>
            <p>DESIGNED FOR THE FUTURE</p>
            <p>Jordan • Global</p>
          </div>
        </div>
      </footer>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
        .perspective-1000 {
          perspective: 1000px;
        }
        html {
          scroll-behavior: smooth;
        }
      `}} />
    </div>
  );
};

export default function App() {
  return <Portfolio />;
}
