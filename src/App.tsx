import React, { useState, useEffect } from 'react';
import { 
  Rocket, 
  Target, 
  TrendingUp, 
  BarChart3, 
  Users, 
  Mail, 
  ArrowRight, 
  CheckCircle2, 
  Menu, 
  X,
  Instagram,
  Linkedin,
  Twitter,
  ChevronRight,
  Globe,
  Zap
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'TENTANG KAMI', href: '#about' },
    { name: 'BRANDS', href: '#portfolio' },
    { name: 'KARIR', href: '#contact' },
    { name: 'MAGANG', href: '#contact' },
  ];

  return (
    <nav className="fixed top-8 left-0 right-0 z-50 flex justify-center px-6">
      <div className={`flex items-center justify-between w-full max-w-5xl px-10 py-4 rounded-full transition-all duration-300 border border-white/20 ${isScrolled ? 'bg-black/40 backdrop-blur-xl shadow-2xl' : 'bg-white/10 backdrop-blur-md'}`}>
        <div className="flex items-center gap-2">
          <span className="font-display text-lg font-black tracking-tighter text-white">LOGO</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-[11px] font-black text-white/90 hover:text-white transition-colors tracking-[0.15em]"
            >
              {link.name}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative h-screen min-h-[700px] flex items-center overflow-hidden bg-black">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=2070" 
          className="w-full h-full object-cover opacity-40" 
          alt="Team Background"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7"
          >
            <h1 className="font-display text-6xl lg:text-[100px] font-black text-white leading-[0.9] mb-8 tracking-tighter">
              SCALE THE BRAND,<br />
              ELEVATE YOUR<br />
              CAREER
            </h1>
            <p className="text-lg lg:text-xl text-white/80 max-w-xl leading-relaxed font-medium">
              Bergabunglah dengan tim yang mengubah strategi menjadi aksi, dan data menjadi cerita sukses. Di Raizen, potensi kamu adalah prioritas kami.
            </p>
            
            {/* Pagination Indicators */}
            <div className="mt-20 flex gap-3">
              <div className="w-16 h-1.5 bg-white/30 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ x: '-100%' }}
                  animate={{ x: '0%' }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="w-full h-full bg-white"
                />
              </div>
              <div className="w-16 h-1.5 bg-white/30 rounded-full" />
              <div className="w-16 h-1.5 bg-white/30 rounded-full" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[450px] aspect-[3/4] rounded-sm overflow-hidden shadow-2xl grayscale hover:grayscale-0 transition-all duration-700">
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=1974" 
                alt="Professional Portrait" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      icon: <Target className="text-blue-600" />,
      title: "SEO Optimization",
      description: "Rank higher on search engines and drive organic traffic to your website with our expert SEO strategies.",
      color: "bg-blue-50"
    },
    {
      icon: <Users className="text-purple-600" />,
      title: "Social Media Management",
      description: "Build a loyal community and engage your audience across all major social platforms.",
      color: "bg-purple-50"
    },
    {
      icon: <BarChart3 className="text-emerald-600" />,
      title: "PPC Advertising",
      description: "Maximize your ROI with targeted ad campaigns on Google, Meta, and LinkedIn.",
      color: "bg-emerald-50"
    },
    {
      icon: <Globe className="text-orange-600" />,
      title: "Content Marketing",
      description: "Create compelling stories that resonate with your audience and drive conversions.",
      color: "bg-orange-50"
    }
  ];

  return (
    <section id="services" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-display text-4xl font-bold text-primary mb-4">Our Services</h2>
          <p className="text-slate-600">We provide comprehensive digital marketing solutions tailored to your business goals.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10 }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl transition-all"
            >
              <div className={`w-14 h-14 ${service.color} rounded-2xl flex items-center justify-center mb-6`}>
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-primary mb-3">{service.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <img 
                src="https://picsum.photos/seed/team1/400/500" 
                className="rounded-3xl shadow-lg mt-8" 
                alt="Team"
                referrerPolicy="no-referrer"
              />
              <img 
                src="https://picsum.photos/seed/office/400/500" 
                className="rounded-3xl shadow-lg" 
                alt="Office"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-accent/10 rounded-full -z-10 blur-2xl" />
          </div>

          <div>
            <h2 className="font-display text-4xl font-bold text-primary mb-6">Why Choose Raizen?</h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              At Raizen Digital Marketing, we don't just provide services; we build partnerships. Our team of experts combines creativity with data to deliver results that matter.
            </p>
            
            <div className="space-y-4">
              {[
                "Data-Driven Approach",
                "Creative Storytelling",
                "Results-Oriented Strategies",
                "Transparent Reporting"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="text-accent">
                    <CheckCircle2 size={20} />
                  </div>
                  <span className="font-semibold text-primary">{item}</span>
                </div>
              ))}
            </div>

            <button className="mt-10 bg-primary text-white px-8 py-4 rounded-full font-bold hover:bg-slate-800 transition-all">
              Learn More About Us
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

const Portfolio = () => {
  const projects = [
    { title: "E-commerce Growth", category: "SEO & PPC", image: "https://picsum.photos/seed/proj1/600/400" },
    { title: "Brand Identity", category: "Social Media", image: "https://picsum.photos/seed/proj2/600/400" },
    { title: "Tech Startup Launch", category: "Content Marketing", image: "https://picsum.photos/seed/proj3/600/400" }
  ];

  return (
    <section id="portfolio" className="py-24 bg-primary text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-xl">
            <h2 className="font-display text-4xl font-bold mb-4">Our Recent Success Stories</h2>
            <p className="text-slate-400">Take a look at how we've helped businesses like yours achieve their digital goals.</p>
          </div>
          <button className="text-accent font-bold flex items-center gap-2 hover:underline">
            View All Projects <ChevronRight size={20} />
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="group cursor-pointer"
            >
              <div className="relative rounded-3xl overflow-hidden mb-6 aspect-[4/3]">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                  <button className="bg-white text-primary px-6 py-2 rounded-full font-bold text-sm">
                    View Case Study
                  </button>
                </div>
              </div>
              <p className="text-accent text-sm font-bold uppercase tracking-wider mb-2">{project.category}</p>
              <h3 className="text-2xl font-bold">{project.title}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-slate-50 rounded-[3rem] p-8 md:p-16 border border-slate-100">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h2 className="font-display text-4xl font-bold text-primary mb-6">Ready to Grow Your Business?</h2>
              <p className="text-slate-600 mb-10 leading-relaxed">
                Contact us today for a free consultation and let's discuss how we can help you achieve your digital marketing goals.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center text-accent">
                    <Mail size={24} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-medium">Email Us</p>
                    <p className="font-bold text-primary">hello@raizen.com</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center text-accent">
                    <Globe size={24} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-medium">Visit Us</p>
                    <p className="font-bold text-primary">Jakarta, Indonesia</p>
                  </div>
                </div>
              </div>
            </div>

            <form className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <input 
                  type="text" 
                  placeholder="Your Name" 
                  className="w-full px-6 py-4 rounded-2xl bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all"
                />
                <input 
                  type="email" 
                  placeholder="Your Email" 
                  className="w-full px-6 py-4 rounded-2xl bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all"
                />
              </div>
              <input 
                type="text" 
                placeholder="Subject" 
                className="w-full px-6 py-4 rounded-2xl bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all"
              />
              <textarea 
                placeholder="Your Message" 
                rows={4}
                className="w-full px-6 py-4 rounded-2xl bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all"
              ></textarea>
              <button className="w-full bg-accent text-white py-5 rounded-2xl font-bold hover:bg-blue-600 transition-all shadow-lg shadow-accent/20">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-white border-t border-slate-100 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center text-white">
                <Rocket size={18} />
              </div>
              <span className="font-display text-lg font-bold tracking-tight text-primary">RAIZEN</span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed mb-6">
              Empowering brands through innovative digital marketing solutions. Your growth is our mission.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:text-accent hover:bg-accent/5 transition-all">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:text-accent hover:bg-accent/5 transition-all">
                <Linkedin size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:text-accent hover:bg-accent/5 transition-all">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-primary mb-6">Quick Links</h4>
            <ul className="space-y-4 text-sm text-slate-500">
              <li><a href="#" className="hover:text-accent transition-colors">Home</a></li>
              <li><a href="#services" className="hover:text-accent transition-colors">Services</a></li>
              <li><a href="#about" className="hover:text-accent transition-colors">About Us</a></li>
              <li><a href="#portfolio" className="hover:text-accent transition-colors">Portfolio</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-primary mb-6">Services</h4>
            <ul className="space-y-4 text-sm text-slate-500">
              <li><a href="#" className="hover:text-accent transition-colors">SEO Optimization</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Social Media</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">PPC Advertising</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Content Strategy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-primary mb-6">Newsletter</h4>
            <p className="text-sm text-slate-500 mb-4">Subscribe to get the latest marketing insights.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email" 
                className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm w-full focus:outline-none focus:ring-2 focus:ring-accent/20"
              />
              <button className="bg-primary text-white p-2 rounded-xl">
                <ArrowRight size={20} />
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-400 font-medium">
          <p>© 2024 Raizen Digital Marketing. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-accent/10 selection:text-accent">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <About />
        <Portfolio />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
