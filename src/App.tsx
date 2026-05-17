/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Globe, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  ShieldCheck, 
  FileText, 
  ChevronRight,
  Menu,
  X,
  Briefcase,
  Umbrella,
  Award
} from "lucide-react";
import { useState, useEffect } from "react";

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const visaTypes = [
    {
      title: "Tourist Visa",
      description: "Fast-track processing for leisure travelers looking to explore the world.",
      icon: <Globe className="w-6 h-6" />,
      features: ["60-Day Duration", "Multiple Entry Available", "Processing in 3-5 Days"]
    },
    {
      title: "Business Visa",
      description: "Dedicated support for corporate travelers and international entrepreneurs.",
      icon: <Briefcase className="w-6 h-6" />,
      features: ["90-Day Entry", "Work Permit Guidance", "Premium Courier Service"]
    },
    {
      title: "Retirement Visa",
      description: "Specialized assistance for long-term residency and retirement planning in Thailand.",
      icon: <Umbrella className="w-6 h-6" />,
      features: ["1-Year Renewable", "Pension Document Support", "Concierge Bank Setup"]
    },
    {
      title: "Elite Residency",
      description: "Exclusive long-term residence programs with VIP airport service.",
      icon: <Award className="w-6 h-6" />,
      features: ["5-20 Year Residency", "VIP Fast Track", "Lifestyle Benefits"]
    }
  ];

  const stats = [
    { label: "Visas Approved", value: "12,000+" },
    { label: "Countries Supported", value: "45" },
    { label: "Processing Speed", value: "3 Days" },
    { label: "Success Rate", value: "99.8%" }
  ];

  return (
    <div className="min-h-screen bg-paper font-sans text-ink selection:bg-gold selection:text-white">
      {/* Navigation */}
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${
          isScrolled ? "bg-white/80 backdrop-blur-md py-4 border-ink/10" : "bg-transparent py-6 border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-ink rounded-full flex items-center justify-center">
              <span className="text-white font-serif font-bold text-lg">G</span>
            </div>
            <span className="font-serif text-xl tracking-wide font-medium uppercase">The Glory</span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm uppercase tracking-widest font-medium">
            <a href="#services" className="hover:text-gold transition-colors">Services</a>
            <a href="#about" className="hover:text-gold transition-colors">About</a>
            <a href="#booking" className="hover:text-gold transition-colors">Booking</a>
            <a href="#contact" className="hover:text-gold transition-colors">Contact</a>
            <button className="bg-ink text-white px-6 py-2 rounded-none hover:bg-gold transition-all duration-300 cursor-pointer">
              Inquire Now
            </button>
          </div>

          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <img 
            src="/src/assets/images/hero_travel_luxury_1778984696589.png" 
            alt="Luxury Travel"
            className="w-full h-full object-cover brightness-[0.7] transform scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/80 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <span className="text-gold font-serif italic text-xl mb-4 block">Crafting Global Journeys</span>
            <h1 className="text-white font-serif text-6xl md:text-8xl leading-[0.9] mb-8 tracking-tight">
              Prestige Visa <br/> Consultation.
            </h1>
            <p className="text-white/70 text-lg mb-10 font-light leading-relaxed max-w-md">
              Specialized visa services for international residents, investors, and travelers in Thailand. Experience seamless global mobility with The Glory.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#booking" className="bg-gold text-white px-10 py-4 font-medium tracking-widest uppercase text-xs flex items-center justify-center gap-2 hover:bg-white hover:text-ink transition-all">
                Book Consultation <ChevronRight className="w-4 h-4" />
              </a>
              <a href="#services" className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-10 py-4 font-medium tracking-widest uppercase text-xs flex items-center justify-center gap-2 hover:bg-white/20 transition-all">
                Explore Services
              </a>
            </div>
          </motion.div>
        </div>
        
        <div className="absolute bottom-10 left-6 z-10 hidden lg:block">
          <div className="flex gap-12">
            {stats.map((stat, i) => (
              <div key={i} className="border-l border-white/20 pl-4">
                <div className="text-white font-serif text-2xl">{stat.value}</div>
                <div className="text-white/40 text-[10px] uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="max-w-xl text-ink">
              <span className="text-gold font-serif italic text-lg mb-2 block font-medium uppercase tracking-widest">Our Expertise</span>
              <h2 className="font-serif text-5xl md:text-6xl mb-6 leading-tight">Elevated Visa Solutions for the Modern Traveler</h2>
            </div>
            <p className="text-ink/60 max-w-sm mb-2 text-sm leading-relaxed">
              From short-term tourism to long-term residency, we handle every detail of your application with precision and care.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {visaTypes.map((type, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="bg-white p-10 border border-ink/5 hover:border-gold/30 transition-all group"
              >
                <div className="text-gold mb-8 bg-paper w-14 h-14 flex items-center justify-center rounded-sm">
                  {type.icon}
                </div>
                <h3 className="font-serif text-2xl mb-4 group-hover:text-gold transition-colors">{type.title}</h3>
                <p className="text-ink/60 text-sm mb-8 leading-relaxed font-light">
                  {type.description}
                </p>
                <ul className="space-y-3 mb-8">
                  {type.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-[11px] uppercase tracking-wider text-ink/80">
                      <ShieldCheck className="w-3 h-3 text-gold" /> {feature}
                    </li>
                  ))}
                </ul>
                <a href="#booking" className="text-[10px] uppercase tracking-[0.2em] font-bold inline-flex items-center gap-2 border-b border-gold/40 pb-1 hover:border-gold transition-all">
                  Inquire Now <ChevronRight className="w-3 h-3" />
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Section */}
      <section id="about" className="py-32 bg-ink text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <img 
              src="/src/assets/images/visa_business_premium_1778984717924.png" 
              alt="Professional Service"
              className="w-full aspect-[4/5] object-cover rounded-sm grayscale hover:grayscale-0 transition-all duration-700"
            />
            <div className="absolute -bottom-10 -right-10 bg-gold p-12 hidden md:block">
              <div className="text-white font-serif text-4xl mb-1">15+ Years</div>
              <div className="text-white/70 text-[10px] uppercase tracking-[0.2em]">Of Operational Excellence</div>
            </div>
          </div>
          
          <div>
            <span className="text-gold font-serif italic text-xl mb-4 block">The Glory Standard</span>
            <h2 className="font-serif text-5xl md:text-6xl mb-8 leading-tight">Navigating Global Complexity Since 2011.</h2>
            <p className="text-white/60 text-lg mb-12 font-light leading-relaxed">
              We provide highly personalized visa solutions that go beyond document submission. Our team of experts understands the nuances of Thai and international immigration law, ensuring your peace of mind throughout the entire process.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
              <div className="space-y-4">
                <div className="text-gold"><Clock className="w-8 h-8" /></div>
                <h4 className="font-serif text-xl">Expedited Service</h4>
                <p className="text-white/40 text-sm leading-relaxed">Swift turnaround times for urgent business and emergency travel requirements.</p>
              </div>
              <div className="space-y-4">
                <div className="text-gold"><FileText className="w-8 h-8" /></div>
                <h4 className="font-serif text-xl">Document Perfection</h4>
                <p className="text-white/40 text-sm leading-relaxed">Rigorous multi-point verification system to ensure zero errors in your application.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Form Section */}
      <section id="booking" className="py-32 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-20">
            <span className="text-gold font-serif italic text-lg mb-2 block">Secure Your Future</span>
            <h2 className="font-serif text-5xl mb-6">Reservation & Inquiry</h2>
            <p className="text-ink/50 max-w-md mx-auto text-sm">Fill out the details below, and our senior consultant will reach out within 24 hours.</p>
          </div>

          <form className="bg-white p-12 border border-ink/5 shadow-2xl shadow-ink/5 grid grid-cols-1 md:grid-cols-2 gap-8" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-ink/40">Full Name</label>
              <input type="text" placeholder="Johnathan Doe" className="w-full bg-paper border-none p-4 focus:ring-1 focus:ring-gold outline-none transition-all" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-ink/40">Email Address</label>
              <input type="email" placeholder="john@example.com" className="w-full bg-paper border-none p-4 focus:ring-1 focus:ring-gold outline-none transition-all" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-ink/40">Phone Number</label>
              <input type="tel" placeholder="+66 00 000 0000" className="w-full bg-paper border-none p-4 focus:ring-1 focus:ring-gold outline-none transition-all" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-ink/40">Visa Category</label>
              <div className="relative">
                <select className="w-full bg-paper border-none p-4 focus:ring-1 focus:ring-gold outline-none transition-all appearance-none cursor-pointer">
                  <option>Tourist Visa</option>
                  <option>Business Visa</option>
                  <option>Retirement Visa</option>
                  <option>Elite Residency</option>
                  <option>Other / Invitation</option>
                </select>
              </div>
            </div>
            <div className="space-y-2 md:col-span-2">
              <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-ink/40">Additional Requirements</label>
              <textarea rows={4} className="w-full bg-paper border-none p-4 focus:ring-1 focus:ring-gold outline-none transition-all resize-none" placeholder="Tell us about your specific situation..."></textarea>
            </div>
            <div className="md:col-span-2 pt-4">
              <button type="submit" className="w-full bg-ink text-white py-5 uppercase tracking-[0.3em] text-[11px] font-bold hover:bg-gold transition-all duration-500 flex items-center justify-center gap-3 cursor-pointer">
                Submit Reservation <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-ink text-white/90 py-24 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
            <div className="space-y-8">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gold rounded-full flex items-center justify-center">
                  <span className="text-ink font-serif font-bold text-lg">G</span>
                </div>
                <span className="font-serif text-xl tracking-wide font-medium uppercase text-white">The Glory</span>
              </div>
              <p className="text-white/40 text-sm leading-relaxed font-light">
                Premium visa consultation services for high-net-worth individuals, global families, and corporate professionals.
              </p>
              <div className="flex gap-4">
                <div className="w-8 h-8 border border-white/10 rounded-full flex items-center justify-center hover:border-gold hover:text-gold cursor-pointer transition-all">
                  <span className="text-[10px]">FB</span>
                </div>
                <div className="w-8 h-8 border border-white/10 rounded-full flex items-center justify-center hover:border-gold hover:text-gold cursor-pointer transition-all">
                  <span className="text-[10px]">IG</span>
                </div>
                <div className="w-8 h-8 border border-white/10 rounded-full flex items-center justify-center hover:border-gold hover:text-gold cursor-pointer transition-all">
                  <span className="text-[10px]">LI</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-serif text-xl mb-8 text-white">Our Locations</h4>
              <ul className="space-y-6 text-sm text-white/40">
                <li className="flex gap-3">
                  <MapPin className="w-4 h-4 text-gold shrink-0" />
                  <span>Sukhumvit Road, Bangkok, Thailand 10110</span>
                </li>
                <li className="flex gap-3">
                  <MapPin className="w-4 h-4 text-gold shrink-0" />
                  <span>Pratamnak Hill, Pattaya, Chon Buri 20150</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-serif text-xl mb-8 text-white">Quick Links</h4>
              <ul className="space-y-4 text-[10px] uppercase tracking-widest font-bold text-white/40">
                <li><a href="#" className="hover:text-gold transition-all">Tracking Center</a></li>
                <li><a href="#" className="hover:text-gold transition-all">Document Guide</a></li>
                <li><a href="#" className="hover:text-gold transition-all">Refund Policy</a></li>
                <li><a href="#" className="hover:text-gold transition-all">Agent Portal</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-serif text-xl mb-8 text-white">Contact</h4>
              <ul className="space-y-6 text-sm text-white/40">
                <li className="flex gap-3">
                  <Phone className="w-4 h-4 text-gold shrink-0" />
                  <span>+66 (0) 2 123 4567</span>
                </li>
                <li className="flex gap-3">
                  <Mail className="w-4 h-4 text-gold shrink-0" />
                  <span>contact@thegloryvisa.com</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-white/20 text-[10px] uppercase tracking-widest font-light">
              &copy; {new Date().getFullYear()} The Glory Visa Booking. All Luxury Reserved.
            </div>
            <div className="flex gap-8 text-[10px] uppercase tracking-widest font-light text-white/20">
              <a href="#" className="hover:text-white transition-all">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-all">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

