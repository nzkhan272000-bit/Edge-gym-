/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "framer-motion";
import { 
  Dumbbell, 
  Users, 
  Flame, 
  Zap, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Check, 
  ChevronRight, 
  Instagram, 
  Facebook, 
  Twitter, 
  Menu, 
  X,
  Star,
  Trophy,
  ShieldCheck,
  HeartPulse,
  Coffee,
  Bike,
  Wind
} from "lucide-react";
import { useState, useEffect } from "react";

const SERVICES = [
  { name: "Strength Training", icon: Dumbbell },
  { name: "Personal Training", icon: Users },
  { name: "Functional Fitness", icon: Zap },
  { name: "HIIT Workouts", icon: Flame },
  { name: "Yoga Classes", icon: HeartPulse },
  { name: "Zumba Sessions", icon: Bike },
  { name: "CrossFit Training", icon: Trophy },
  { name: "Cardio Programs", icon: Zap },
  { name: "Boxing Classes", icon: Flame },
  { name: "Recovery & Mobility", icon: Wind },
];

const FACILITIES = [
  "Modern Imported Equipment",
  "Luxury Locker Rooms",
  "Steam & Sauna",
  "Ice Bath Recovery",
  "Smoothie Bar",
  "Indoor Cycling Studio",
  "Group Workout Area",
  "Open Functional Training Zone",
  "Spacious Cardio Area",
  "Air Conditioned Workout Floors",
];

const WHY_CHOOSE_US = [
  { title: "Certified Professional Trainers", icon: ShieldCheck },
  { title: "Modern Fitness Equipment", icon: Dumbbell },
  { title: "Personalized Workout Plans", icon: Zap },
  { title: "Premium Recovery Facilities", icon: HeartPulse },
  { title: "High Energy Environment", icon: Flame },
  { title: "Affordable Membership Plans", icon: Check },
  { title: "Friendly Fitness Community", icon: Users },
  { title: "Nutrition Guidance", icon: Coffee },
];

const PLANS = [
  {
    name: "Basic Plan",
    price: "₹2,499",
    features: ["Gym Access", "Cardio Area", "Locker Access"],
    popular: false,
  },
  {
    name: "Premium Plan",
    price: "₹4,999",
    features: ["Personal Training", "Group Classes", "Yoga & Zumba", "Steam Access"],
    popular: true,
  },
  {
    name: "Elite Plan",
    price: "₹7,999",
    features: ["Full Gym Access", "Recovery Zone", "Ice Bath", "Nutrition Coaching", "VIP Locker"],
    popular: false,
  },
];

const TRAINERS = [
  { name: "Alex Morgan", role: "Strength & Conditioning Coach", image: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=800&auto=format&fit=crop" },
  { name: "Ryan Blake", role: "Certified Personal Trainer", image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop" },
  { name: "Sofia Carter", role: "Yoga & Mobility Expert", image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=800&auto=format&fit=crop" },
  { name: "Ethan Cole", role: "CrossFit & Functional Fitness Coach", image: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?q=80&w=800&auto=format&fit=crop" },
];

const TESTIMONIALS = [
  { text: "Amazing atmosphere and excellent trainers. One of the best gyms I’ve ever joined.", author: "Rahul S." },
  { text: "Modern equipment, clean environment and highly motivating workout vibe.", author: "Priya V." },
  { text: "The trainers are professional and very supportive. Great experience overall.", author: "Amit K." },
  { text: "Perfect place for strength training and fitness transformation.", author: "Sania M." },
];

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="font-sans">
      {/* Navbar */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? "glass py-4 shadow-lg" : "bg-transparent py-6"}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-red-600 rounded flex items-center justify-center transform rotate-45 shadow-[0_0_15px_rgba(220,38,38,0.5)]">
              <Trophy className="text-white w-6 h-6 -rotate-45" />
            </div>
            <span className="text-2xl font-display font-extrabold tracking-tighter">
              TITAN <span className="text-red-600 italic">EDGE</span>
            </span>
          </div>

          <div className="hidden md:flex gap-8 text-sm font-medium tracking-wide uppercase">
            {["Home", "Services", "Trainers", "Pricing", "Contact"].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-red-600 transition-colors">
                {item}
              </a>
            ))}
          </div>

          <button className="hidden md:block bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-full text-sm font-bold uppercase transition-all transform hover:scale-105 shadow-lg shadow-red-900/20 active:scale-95">
            Book Trial
          </button>

          <button className="md:hidden text-white" onClick={() => setMobileMenuOpen(true)}>
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            className="fixed inset-0 z-[60] bg-zinc-950 flex flex-col items-center justify-center gap-8"
          >
            <button className="absolute top-6 right-6 text-zinc-400" onClick={() => setMobileMenuOpen(false)}>
              <X className="w-8 h-8" />
            </button>
            {["Home", "Services", "Trainers", "Pricing", "Contact"].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                onClick={() => setMobileMenuOpen(false)}
                className="text-3xl font-display font-bold uppercase hover:text-red-600"
              >
                {item}
              </a>
            ))}
             <button title="Join Now" className="bg-red-600 text-white px-10 py-4 rounded-full text-lg font-bold uppercase">
              Join Now
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <header id="home" className="relative h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2670&auto=format&fit=crop" 
            alt="Gym background" 
            className="w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-zinc-950 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-20">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1 glass rounded-full text-red-600 text-xs font-bold uppercase tracking-[0.2em] mb-6 animate-pulse">
              Titan Edge Fitness Club
            </span>
            <h1 className="text-5xl md:text-8xl font-display font-black leading-[0.9] tracking-tighter mb-6 uppercase">
              Transform <span className="text-red-600">Your</span> Body. <br />
              <span className="text-zinc-600">Transform</span> Your Life.
            </h1>
            <p className="max-w-xl text-zinc-400 text-lg md:text-xl mb-10 leading-relaxed font-light">
              Experience premium fitness training, modern facilities and a motivating environment built for champions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-red-600 hover:bg-red-700 text-white px-10 py-4 rounded-full text-sm font-bold uppercase transition-all shadow-xl shadow-red-900/30 flex items-center justify-center gap-2 group active:scale-95">
                Join Now <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="glass hover:bg-zinc-800 text-white px-10 py-4 rounded-full text-sm font-bold uppercase transition-all active:scale-95">
                Book Free Trial
              </button>
            </div>
          </motion.div>
        </div>

        {/* Floating Stats */}
        <div className="absolute bottom-10 right-6 z-10 hidden xl:flex gap-12">
          {[{ label: "Experience", val: "10+ Yrs" }, { label: "Happy Members", val: "2k+" }, { label: "Expert Trainers", val: "15+" }].map((stat, i) => (
            <div key={i} className="text-right">
              <div className="text-4xl font-display font-bold text-white">{stat.val}</div>
              <div className="text-zinc-500 text-xs uppercase tracking-widest">{stat.label}</div>
            </div>
          ))}
        </div>
      </header>

      {/* About Section */}
      <section id="about" className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-red-600/10 blur-[100px]" />
            <img 
              src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1200&auto=format&fit=crop" 
              alt="Gym interior" 
              className="rounded-2xl border border-zinc-800 shadow-2xl relative z-10"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-6 -right-6 glass p-6 rounded-xl border border-zinc-800 z-20">
              <div className="text-3xl font-display font-bold text-red-600">Bandra West</div>
              <div className="text-zinc-400 text-xs uppercase tracking-widest font-medium">Location</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 tracking-tight uppercase">
              The <span className="text-red-600">Ultimate</span> Fitness Destination
            </h2>
            <p className="text-zinc-400 text-lg mb-8 leading-relaxed font-light">
              Titan Edge Fitness Club is a premium fitness destination designed for athletes, fitness enthusiasts and people looking for a complete lifestyle transformation. The gym combines modern workout technology, elite trainers and luxury wellness facilities to create a motivating and energetic fitness environment.
            </p>
            <div className="grid grid-cols-2 gap-6 opacity-80">
              <div className="flex items-start gap-3">
                <Check className="text-red-600 w-5 h-5 shrink-0" />
                <span className="text-sm font-medium">Strength Training</span>
              </div>
              <div className="flex items-start gap-3">
                <Check className="text-red-600 w-5 h-5 shrink-0" />
                <span className="text-sm font-medium">Fat Loss & Muscle Gain</span>
              </div>
              <div className="flex items-start gap-3">
                <Check className="text-red-600 w-5 h-5 shrink-0" />
                <span className="text-sm font-medium">Modern Tech</span>
              </div>
              <div className="flex items-start gap-3">
                <Check className="text-red-600 w-5 h-5 shrink-0" />
                <span className="text-sm font-medium">Luxury Wellness</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-zinc-900/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4 uppercase tracking-tighter">Premium <span className="text-red-600">Services</span></h2>
            <p className="text-zinc-400 font-light translate-y-[-5px]">Tailored programs to push your limits</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {SERVICES.map((service, i) => (
              <motion.div
                key={service.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass p-8 rounded-2xl flex flex-col items-center text-center gap-4 group hover:bg-red-600/10 transition-colors border-zinc-800"
              >
                <div className="w-14 h-14 bg-zinc-800 rounded-xl flex items-center justify-center group-hover:bg-red-600 transition-all shadow-inner">
                  <service.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-sm font-bold uppercase tracking-wide leading-tight">{service.name}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities Marquee */}
      <section className="py-20 border-y border-zinc-900 overflow-hidden bg-zinc-950">
        <div className="flex whitespace-nowrap gap-12 animate-marquee-slower">
          {[...FACILITIES, ...FACILITIES].map((facility, i) => (
            <div key={i} className="flex items-center gap-4">
              <span className="text-4xl md:text-6xl font-display font-black text-transparent stroke-zinc-800 stroke-[1px] uppercase opacity-20">
                {facility}
              </span>
              <div className="w-3 h-3 bg-red-600 rounded-full" />
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-8 uppercase tracking-tight">Why <span className="text-red-600">Titan Edge?</span></h2>
            <div className="grid sm:grid-cols-2 gap-x-8 gap-y-10">
              {WHY_CHOOSE_US.map((item, i) => (
                <div key={i} className="flex items-start gap-4">
                   <div className="w-10 h-10 bg-red-600/10 rounded flex items-center justify-center shrink-0 border border-red-600/20">
                     <item.icon className="w-5 h-5 text-red-600" />
                   </div>
                   <div>
                     <h4 className="font-bold text-sm uppercase tracking-wider mb-1">{item.title}</h4>
                     <p className="text-zinc-500 text-xs font-light">Engineered for real results and athletic performance.</p>
                   </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative hidden lg:block">
            <div className="absolute inset-0 bg-red-600/20 blur-[150px]" />
            <img 
              src="https://images.unsplash.com/photo-1548690312-e3b507d17a4d?q=80&w=1200&auto=format&fit=crop" 
              alt="Athlete training" 
              className="rounded-3xl border border-zinc-800 shadow-2xl relative z-10"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Trainers Section */}
      <section id="trainers" className="py-24 bg-zinc-900/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4 uppercase tracking-tighter">Elite <span className="text-red-600">Trainers</span></h2>
            <p className="text-zinc-400 font-light translate-y-[-5px]">Learn from the masters of the craft</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {TRAINERS.map((trainer, i) => (
              <motion.div
                key={trainer.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative overflow-hidden rounded-2xl aspect-[3/4]"
              >
                <img 
                  src={trainer.image} 
                  alt={trainer.name} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent" />
                <div className="absolute bottom-0 left-0 p-6 w-full">
                  <h3 className="text-xl md:text-2xl font-display font-bold uppercase">{trainer.name}</h3>
                  <p className="text-red-600 text-xs font-bold uppercase tracking-[0.2em]">{trainer.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Membership Plans */}
      <section id="pricing" className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4 uppercase tracking-tighter">Membership <span className="text-red-600">Levels</span></h2>
            <p className="text-zinc-400 font-light translate-y-[-5px]">Select the path that matches your ambition</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {PLANS.map((plan, i) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`glass p-10 rounded-3xl flex flex-col ${plan.popular ? "border-red-600/50 relative shadow-[0_0_50px_rgba(220,38,38,0.1)]" : "border-zinc-800"}`}
              >
                {plan.popular && (
                  <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-red-600 text-white text-[10px] font-bold uppercase tracking-widest px-4 py-1 rounded-full">
                    Most Popular
                  </span>
                )}
                <h3 className="text-2xl font-display font-bold mb-2 uppercase">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-8">
                  <span className="text-4xl font-display font-black text-white">{plan.price}</span>
                  <span className="text-zinc-500 text-sm font-medium uppercase">/ Month</span>
                </div>
                <div className="space-y-4 mb-10 flex-grow">
                  {plan.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-3 text-sm text-zinc-300">
                      <div className="w-5 h-5 rounded-full bg-red-600/20 flex items-center justify-center">
                        <Check className="w-3 h-3 text-red-600" />
                      </div>
                      {feature}
                    </div>
                  ))}
                </div>
                <button className={`w-full py-4 rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${plan.popular ? "bg-red-600 hover:bg-red-700 text-white" : "glass hover:bg-zinc-800 text-white"}`}>
                  Choose Plan
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-red-600 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none">
          <Dumbbell className="w-[500px] h-[500px] absolute -right-20 -top-20 -rotate-12" />
        </div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid md:grid-cols-4 gap-8">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="flex flex-col gap-4">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-white text-white" />)}
                </div>
                <p className="text-white text-xl font-display italic font-medium leading-relaxed tracking-tight">
                  “{t.text}”
                </p>
                <div className="h-px bg-white/20 w-12" />
                <span className="text-white/80 font-bold uppercase text-[10px] tracking-widest">{t.author}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-8 uppercase tracking-tight">Get in <span className="text-red-600">Touch</span></h2>
            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="w-14 h-14 glass rounded-2xl flex items-center justify-center shrink-0 border-zinc-800">
                  <MapPin className="text-red-600 w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-sm uppercase tracking-widest mb-1">Our Location</h4>
                  <p className="text-zinc-500 text-sm leading-relaxed max-w-xs font-light">
                    Titan Edge Fitness Club <br />
                    Linking Road, Bandra West, Mumbai, Maharashtra 400050
                  </p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-14 h-14 glass rounded-2xl flex items-center justify-center shrink-0 border-zinc-800">
                  <Phone className="text-red-600 w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-sm uppercase tracking-widest mb-1">Call Us</h4>
                  <p className="text-zinc-500 text-sm font-light">+91 98765 43210</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-14 h-14 glass rounded-2xl flex items-center justify-center shrink-0 border-zinc-800">
                  <Clock className="text-red-600 w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-sm uppercase tracking-widest mb-1">Working Hours</h4>
                  <p className="text-zinc-500 text-sm font-light">Mon - Sun: 5:00 AM - 12:00 AM</p>
                </div>
              </div>
            </div>
          </div>

          <div className="glass p-10 rounded-3xl border-zinc-800">
            <form className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                 <input type="text" placeholder="First Name" className="bg-zinc-950 border border-zinc-800 rounded-xl px-6 py-4 text-sm w-full focus:border-red-600 outline-none transition-all" />
                 <input type="text" placeholder="Last Name" className="bg-zinc-950 border border-zinc-800 rounded-xl px-6 py-4 text-sm w-full focus:border-red-600 outline-none transition-all" />
              </div>
              <input type="email" placeholder="Email Address" className="bg-zinc-950 border border-zinc-800 rounded-xl px-6 py-4 text-sm w-full focus:border-red-600 outline-none transition-all" />
              <textarea placeholder="Tell us your goals" rows={4} className="bg-zinc-950 border border-zinc-800 rounded-xl px-6 py-4 text-sm w-full focus:border-red-600 outline-none transition-all resize-none"></textarea>
              <button className="w-full bg-red-600 hover:bg-red-700 text-white py-4 rounded-xl text-xs font-bold uppercase tracking-widest transition-transform active:scale-95 shadow-xl shadow-red-900/20">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-zinc-950 border-t border-zinc-900 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-12 mb-12">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-red-600 rounded flex items-center justify-center transform rotate-45">
                <Trophy className="text-white w-6 h-6 -rotate-45" />
              </div>
              <span className="text-3xl font-display font-extrabold tracking-tighter">
                TITAN <span className="text-red-600 italic">EDGE</span>
              </span>
            </div>

            <div className="flex gap-8 text-xs font-bold uppercase tracking-widest text-zinc-500">
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-white transition-colors">Safety</a>
            </div>

            <div className="flex gap-4">
              {[Instagram, Facebook, Twitter].map((Social, i) => (
                <a key={i} href="#" className="w-10 h-10 glass rounded-lg flex items-center justify-center border-zinc-800 hover:text-red-600 transition-colors">
                  <Social className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
          
          <div className="text-center text-zinc-600 text-[10px] uppercase tracking-[0.4em] font-medium">
            © 2026 Titan Edge Fitness Club. All Rights Reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
