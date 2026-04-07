import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Utensils, Calendar, Info, Phone, MapPin, Clock, Menu as MenuIcon, X, ChevronRight, Star } from "lucide-react";
import { MenuItem, Reservation } from "./types";

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Menu", href: "#menu" },
    { name: "About", href: "#about" },
    { name: "Reservations", href: "#reservations" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${isScrolled ? "bg-white/90 backdrop-blur-md py-4 shadow-sm" : "bg-transparent py-6"}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#home" className={`text-2xl font-serif tracking-tighter transition-colors ${isScrolled ? "text-stone-900" : "text-white"}`}>
          L'ARTISTE
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-sm uppercase tracking-widest font-medium transition-colors hover:opacity-70 ${isScrolled ? "text-stone-900" : "text-white"}`}
            >
              {link.name}
            </a>
          ))}
          <a
            href="#reservations"
            className={`px-6 py-2 rounded-full text-xs uppercase tracking-widest font-bold transition-all ${
              isScrolled ? "bg-stone-900 text-white hover:bg-stone-800" : "bg-white text-stone-900 hover:bg-stone-100"
            }`}
          >
            Book a Table
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? (
            <X className={isScrolled ? "text-stone-900" : "text-white"} />
          ) : (
            <MenuIcon className={isScrolled ? "text-stone-900" : "text-white"} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white shadow-xl py-8 px-6 flex flex-col space-y-6 md:hidden"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-stone-900 text-lg font-serif"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#reservations"
              onClick={() => setIsMobileMenuOpen(false)}
              className="bg-stone-900 text-white py-4 rounded-xl text-center font-bold uppercase tracking-widest text-sm"
            >
              Book a Table
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=2070"
          alt="Restaurant Interior"
          className="w-full h-full object-cover scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      <div className="relative z-10 text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <span className="text-white/80 uppercase tracking-[0.4em] text-xs mb-6 block">Est. 1994 • Paris</span>
          <h1 className="text-6xl md:text-9xl font-serif text-white mb-8 tracking-tighter leading-none">
            The Art of <br /> <span className="italic">Fine Dining</span>
          </h1>
          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            <a
              href="#menu"
              className="px-10 py-4 bg-white text-stone-900 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-stone-100 transition-all flex items-center gap-2"
            >
              Explore Menu <ChevronRight size={14} />
            </a>
            <a
              href="#reservations"
              className="px-10 py-4 border border-white/30 text-white rounded-full font-bold uppercase tracking-widest text-xs hover:bg-white/10 transition-all"
            >
              Reservations
            </a>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-widest">Scroll to discover</span>
        <div className="w-px h-12 bg-white/20 relative overflow-hidden">
          <motion.div
            animate={{ y: [0, 48] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
            className="absolute top-0 left-0 w-full h-1/2 bg-white"
          />
        </div>
      </motion.div>
    </section>
  );
};

const MenuSection = ({ items }: { items: MenuItem[] }) => {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const categories = ["All", ...new Set(items.map((item) => item.category))];

  const filteredItems = activeCategory === "All" ? items : items.filter((item) => item.category === activeCategory);

  return (
    <section id="menu" className="py-32 bg-stone-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <span className="text-stone-400 uppercase tracking-[0.3em] text-[10px] mb-4 block">Gastronomy</span>
          <h2 className="text-5xl font-serif text-stone-900 mb-6">Seasonal Menu</h2>
          <div className="flex flex-wrap justify-center gap-4 mt-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full text-[10px] uppercase tracking-widest font-bold transition-all ${
                  activeCategory === cat ? "bg-stone-900 text-white" : "bg-white text-stone-400 hover:text-stone-900 border border-stone-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group"
              >
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl mb-6">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-stone-900">
                    ${item.price}
                  </div>
                </div>
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-serif text-stone-900">{item.name}</h3>
                  <span className="text-[10px] uppercase tracking-widest text-stone-400 mt-1">{item.category}</span>
                </div>
                <p className="text-stone-500 text-sm leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

const ReservationSection = () => {
  const [formData, setFormData] = useState<Reservation>({
    name: "",
    email: "",
    date: "",
    time: "",
    guests: 2,
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", date: "", time: "", guests: 2, message: "" });
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        setStatus("error");
      }
    } catch (err) {
      setStatus("error");
    }
  };

  return (
    <section id="reservations" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div>
          <span className="text-stone-400 uppercase tracking-[0.3em] text-[10px] mb-4 block">Experience</span>
          <h2 className="text-5xl font-serif text-stone-900 mb-8">Book Your Table</h2>
          <p className="text-stone-500 mb-12 leading-relaxed max-w-md">
            Join us for an unforgettable culinary journey. We recommend booking at least 48 hours in advance for weekend
            dinners.
          </p>

          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-stone-50 flex items-center justify-center text-stone-900">
                <Phone size={20} />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest text-stone-400">Call Us</p>
                <p className="text-stone-900 font-medium">+33 1 23 45 67 89</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-stone-50 flex items-center justify-center text-stone-900">
                <Clock size={20} />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest text-stone-400">Opening Hours</p>
                <p className="text-stone-900 font-medium">Tue - Sun: 18:00 - 23:00</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-stone-50 p-8 md:p-12 rounded-3xl border border-stone-100">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-stone-400 font-bold">Name</label>
                <input
                  required
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-white border border-stone-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-stone-900/5 transition-all"
                  placeholder="John Doe"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-stone-400 font-bold">Email</label>
                <input
                  required
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-white border border-stone-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-stone-900/5 transition-all"
                  placeholder="john@example.com"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-stone-400 font-bold">Date</label>
                <input
                  required
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full bg-white border border-stone-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-stone-900/5 transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-stone-400 font-bold">Time</label>
                <input
                  required
                  type="time"
                  value={formData.time}
                  onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                  className="w-full bg-white border border-stone-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-stone-900/5 transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-stone-400 font-bold">Guests</label>
                <select
                  value={formData.guests}
                  onChange={(e) => setFormData({ ...formData, guests: parseInt(e.target.value) })}
                  className="w-full bg-white border border-stone-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-stone-900/5 transition-all"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? "Guest" : "Guests"}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-stone-400 font-bold">Special Requests</label>
              <textarea
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full bg-white border border-stone-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-stone-900/5 transition-all h-24 resize-none"
                placeholder="Allergies, special occasions..."
              />
            </div>

            <button
              disabled={status === "loading"}
              type="submit"
              className={`w-full py-4 rounded-xl text-xs uppercase tracking-widest font-bold transition-all ${
                status === "success" ? "bg-green-600 text-white" : "bg-stone-900 text-white hover:bg-stone-800"
              }`}
            >
              {status === "loading" ? "Processing..." : status === "success" ? "Table Reserved!" : "Confirm Reservation"}
            </button>
            {status === "error" && <p className="text-red-500 text-[10px] text-center uppercase tracking-widest">Something went wrong. Please try again.</p>}
          </form>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer id="contact" className="bg-stone-900 text-white py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-3xl font-serif mb-6 tracking-tighter">L'ARTISTE</h2>
            <p className="text-stone-400 max-w-sm leading-relaxed mb-8">
              A culinary sanctuary where tradition meets innovation. We believe every plate is a canvas and every meal
              an experience.
            </p>
            <div className="flex space-x-4">
              {["Instagram", "Facebook", "Twitter"].map((social) => (
                <a key={social} href="#" className="text-[10px] uppercase tracking-widest text-stone-500 hover:text-white transition-colors">
                  {social}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-[10px] uppercase tracking-[0.3em] text-stone-500 mb-6 font-bold">Location</h4>
            <p className="text-stone-300 text-sm leading-relaxed">
              12 Rue de la Paix<br />
              75002 Paris, France
            </p>
          </div>

          <div>
            <h4 className="text-[10px] uppercase tracking-[0.3em] text-stone-500 mb-6 font-bold">Contact</h4>
            <p className="text-stone-300 text-sm leading-relaxed">
              hello@lartiste.com<br />
              +33 1 23 45 67 89
            </p>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:grid md:grid-cols-2 gap-6 items-center">
          <p className="text-stone-600 text-[10px] uppercase tracking-widest">© 2026 L'Artiste. All rights reserved.</p>
          <div className="flex space-x-8 md:justify-self-end">
            <a href="#" className="text-stone-600 text-[10px] uppercase tracking-widest hover:text-stone-400">Privacy Policy</a>
            <a href="#" className="text-stone-600 text-[10px] uppercase tracking-widest hover:text-stone-400">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  const [menu, setMenu] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const res = await fetch("/api/menu");
        const data = await res.json();
        setMenu(data);
      } catch (err) {
        console.error("Failed to fetch menu:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchMenu();
  }, []);

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-stone-900 selection:text-white">
      <Navbar />
      <Hero />
      
      <section id="about" className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="aspect-[4/5] rounded-3xl overflow-hidden"
            >
              <img
                src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=1974"
                alt="Chef at work"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-stone-900 rounded-3xl p-8 hidden md:flex flex-col justify-end">
              <Star className="text-stone-400 mb-4" size={32} />
              <p className="text-white text-lg font-serif italic">"Cooking is an art, but all art is a kind of cooking."</p>
            </div>
          </div>
          
          <div>
            <span className="text-stone-400 uppercase tracking-[0.3em] text-[10px] mb-4 block">Our Story</span>
            <h2 className="text-5xl font-serif text-stone-900 mb-8 leading-tight">Crafting Memories <br /> Since 1994</h2>
            <div className="space-y-6 text-stone-500 leading-relaxed">
              <p>
                Founded in the heart of Paris, L'Artiste began as a small family bistro with a simple vision: to treat every ingredient with the respect it deserves.
              </p>
              <p>
                Over the decades, we have evolved into a destination for those who appreciate the finer details. Our kitchen is led by Chef Julian Marc, whose philosophy blends classical French techniques with modern global influences.
              </p>
              <p>
                Every dish that leaves our kitchen is a testament to our commitment to quality, seasonality, and the pure joy of eating well.
              </p>
            </div>
            <div className="mt-12 flex items-center gap-8">
              <div>
                <p className="text-3xl font-serif text-stone-900">30+</p>
                <p className="text-[10px] uppercase tracking-widest text-stone-400">Years of Excellence</p>
              </div>
              <div className="w-px h-12 bg-stone-100" />
              <div>
                <p className="text-3xl font-serif text-stone-900">12</p>
                <p className="text-[10px] uppercase tracking-widest text-stone-400">Michelin Stars</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {!loading && <MenuSection items={menu} />}
      
      <ReservationSection />
      <Footer />
    </div>
  );
}
