"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import gsap from "gsap";
import { Scissors, MapPin, Clock, Menu, X, Instagram } from "lucide-react";
import SpotlightCard from "@/components/SpotlightCard";
import LightRays from "@/components/LightRays";
import Squares from "@/components/Squares";
import Dots from "@/components/Dots";

const pricingData = [
  {
    category: "Corte",
    services: [
      { name: "Corte degradado", price: "14,00 €", duration: "30min" },
      { name: "Corte Vip", price: "23,00 €", duration: "30min" },
      { name: "Corte de pelo jubilado", price: "9,00 €", duration: "30min" },
      { name: "Corte niño", price: "10,00 €", duration: "30min" },
      { name: "Rapado de cabeza", price: "8,00 €", duration: "30min" },
    ]
  },
  {
    category: "Corte y Barba",
    services: [
      { name: "Recorte + Perfilado de Barba", price: "8,00 €", duration: "15min" },
      { name: "Corte de pelo + barba", price: "18,00 €", duration: "30min" },
      { name: "Barba Premium", price: "12,00 €", duration: "30min" },
    ]
  },
  {
    category: "Color",
    services: [
      { name: "Mechas", price: "40,00 €", duration: "30min" },
      { name: "Corte + mechas", price: "50,00 €", duration: "30min" },
      { name: "Tinte", price: "60,00 €", duration: "30min" },
      { name: "Tinte + Corte", price: "70,00 €", duration: "40min" },
    ]
  }
];

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  
  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };
  
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      const sections = ['home', 'pricing', 'booking', 'location', 'about'];
      let current = 'home';
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          // Select when the top of the section crosses 30% of the viewport height
          if (rect.top <= window.innerHeight * 0.3) {
            current = section;
          }
        }
      }
      setActiveSection(current);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const heroRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (textRef.current) {
      gsap.fromTo(
        textRef.current,
        { opacity: 0, y: 80 },
        { opacity: 1, y: 0, duration: 1.5, ease: "power4.out", delay: 0.1 }
      );
    }
    if (buttonsRef.current) {
      gsap.fromTo(
        buttonsRef.current.children,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 1, stagger: 0.2, ease: "power3.out", delay: 0.6 }
      );
    }
  }, []);

  const { scrollYProgress } = useScroll();
  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  return (
    <div className="bg-black text-white selection:bg-white selection:text-black min-h-screen">
      <nav className={`fixed top-0 left-0 w-full z-50 flex items-center px-6 md:px-10 transition-all duration-500 ${isScrolled || isMobileMenuOpen ? "py-4 bg-black/90 backdrop-blur-lg" : "py-6 bg-transparent"}`}>
        <div className="flex-1 flex items-center gap-3 relative z-[60]">
          <div className="relative w-4 h-10 shadow-[0_0_15px_rgba(255,255,255,0.1)] rounded-full border border-white/20 overflow-hidden flex-shrink-0 bg-white">
            <div className="absolute inset-0 w-[200%] h-[200%]"
                 style={{ 
                   backgroundImage: 'repeating-linear-gradient(-45deg, #e32636 0, #e32636 6px, #ffffff 6px, #ffffff 12px, #0052a5 12px, #0052a5 18px, #ffffff 18px, #ffffff 24px)',
                   animation: 'poleSpin 1.5s linear infinite',
                   backgroundSize: '34px 34px'
                 }}
            />
            {/* Sombras internas para darle volumen 3D al cilindro */}
            <div className="absolute inset-0 shadow-[inset_3px_0_4px_rgba(0,0,0,0.4),inset_-3px_0_4px_rgba(0,0,0,0.4)] pointer-events-none rounded-full" />
            <style>{`
              @keyframes poleSpin {
                0% { transform: translateY(0); }
                100% { transform: translateY(-34px); }
              }
            `}</style>
          </div>
          <h1 className="text-xl font-bold uppercase tracking-widest text-white">
            Lorenzo&apos;s <span className="font-light">Barber Studio</span>
          </h1>
        </div>
        <ul className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 space-x-12 text-sm lowercase tracking-widest hidden lg:flex z-[60]">
          <li><a href="#home" onClick={(e) => scrollTo(e, 'home')} className={`transition-all duration-300 pb-1 border-b ${activeSection === 'home' ? 'text-white border-white' : 'text-gray-500 border-transparent hover:text-white'}`}>Home</a></li>
          <li><a href="#pricing" onClick={(e) => scrollTo(e, 'pricing')} className={`transition-all duration-300 pb-1 border-b ${activeSection === 'pricing' ? 'text-white border-white' : 'text-gray-500 border-transparent hover:text-white'}`}>Servicios</a></li>
          <li><a href="#booking" onClick={(e) => scrollTo(e, 'booking')} className={`transition-all duration-300 pb-1 border-b ${activeSection === 'booking' ? 'text-white border-white' : 'text-gray-500 border-transparent hover:text-white'}`}>Reserva tu cita</a></li>
          <li><a href="#location" onClick={(e) => scrollTo(e, 'location')} className={`transition-all duration-300 pb-1 border-b ${activeSection === 'location' ? 'text-white border-white' : 'text-gray-500 border-transparent hover:text-white'}`}>Ubicación</a></li>
          <li><a href="#about" onClick={(e) => scrollTo(e, 'about')} className={`transition-all duration-300 pb-1 border-b ${activeSection === 'about' ? 'text-white border-white' : 'text-gray-500 border-transparent hover:text-white'}`}>Equipo</a></li>
        </ul>

        {/* Mobile Hamburger Button Container */}
        <div className="flex-1 flex justify-end relative z-[60]">
          <button 
            className="lg:hidden text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        <div className={`absolute top-full left-0 w-full bg-black border-b border-white/10 flex flex-col items-center transition-all duration-300 lg:hidden overflow-hidden ${isMobileMenuOpen ? "max-h-[400px] py-8 opacity-100 visible" : "max-h-0 py-0 opacity-0 invisible"}`}>
          <ul className="flex flex-col space-y-6 text-sm font-bold uppercase tracking-widest text-center w-full">
            <li><a href="#home" onClick={(e) => scrollTo(e, 'home')} className="block hover:text-gray-400 transition-colors py-2">Home</a></li>
            <li><a href="#pricing" onClick={(e) => scrollTo(e, 'pricing')} className="block hover:text-gray-400 transition-colors py-2">Servicios</a></li>
            <li><a href="#booking" onClick={(e) => scrollTo(e, 'booking')} className="block hover:text-gray-400 transition-colors py-2">Reserva tu cita</a></li>
            <li><a href="#location" onClick={(e) => scrollTo(e, 'location')} className="block hover:text-gray-400 transition-colors py-2">Ubicación</a></li>
            <li><a href="#about" onClick={(e) => scrollTo(e, 'about')} className="block hover:text-gray-400 transition-colors py-2">Equipo</a></li>
          </ul>
        </div>
      </nav>

      {/* HERO */}
      <section id="home" ref={heroRef} className="relative h-screen flex flex-col items-center justify-center overflow-hidden">
        <motion.div className="absolute inset-0 z-0 bg-black/80" style={{ y: yBg }}>
          <div className="w-full h-[120%] bg-cover bg-center opacity-15" style={{ backgroundImage: "url('/fondo.png')" }} />
        </motion.div>
        
        <div className="relative z-10 text-center flex flex-col items-center mt-20 px-4">
          <Scissors className="w-12 h-12 mb-8 opacity-80" strokeWidth={1} />
          <h2 ref={textRef} className="text-6xl md:text-8xl lg:text-9xl font-black uppercase tracking-tighter shiny-text">
            Lorenzo&apos;s<br /> Barber Studio
          </h2>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2, duration: 2 }} className="mt-6 text-lg md:text-xl tracking-widest font-medium uppercase text-gray-200 drop-shadow-md">
            El que se pela, se estrena
          </motion.p>
          
          <div ref={buttonsRef} className="flex flex-col sm:flex-row gap-6 mt-16 z-20">
            <a 
                href="https://booksy.com/es-es/117102_lorenzos-barber-studio_barberia_53172_urbanizacion-el-bosque?do=invite&_branch_match_id=920662538396341726&utm_medium=profile_share_from_profile&_branch_referrer=H4sIAAAAAAAAA8soKSkottLXT07J0UvKz88urtRLzs%2FV90i3DIvyd81w80%2ByrytKTUstKsrMS49PKsovL04tsnXOKMrPTQUAZlD5LTwAAAA%3D" 
                target="_blank" rel="noopener noreferrer"
                className="group relative px-10 py-5 bg-white text-black font-bold uppercase tracking-widest text-xs flex items-center justify-center overflow-hidden w-full sm:w-64"
              >
                <span className="relative z-10">Reserva tu cita</span>
                <div className="absolute inset-0 bg-gray-300 translate-y-[100%] group-hover:translate-y-[0%] transition-transform duration-300 ease-out z-0"></div>
              </a>
            <a 
                href="#location"
                onClick={(e) => scrollTo(e, 'location')}
                className="group relative px-10 py-5 border border-white text-white font-bold uppercase tracking-widest text-xs flex items-center justify-center overflow-hidden w-full sm:w-64 cursor-pointer"
              >
                <span className="relative z-10 group-hover:text-black transition-colors duration-300">Ubicación</span>
                <div className="absolute inset-0 bg-white translate-y-[100%] group-hover:translate-y-[0%] transition-transform duration-300 ease-out z-0"></div>
              </a>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="py-32 px-5 md:px-10 bg-[#050505] min-h-screen flex flex-col items-center justify-center relative overflow-hidden">
        <div style={{ width: '100%', height: '100%', position: 'absolute', top: 0, left: 0 }}>
          <LightRays
            raysOrigin="top-center"
            raysColor="#ffffff"
            raysSpeed={1}
            lightSpread={0.5}
            rayLength={3}
            followMouse={true}
            mouseInfluence={0.1}
            noiseAmount={0}
            distortion={0}
            className="custom-rays"
            pulsating={false}
            fadeDistance={1}
            saturation={1}
          />
        </div>
        <div className="max-w-7xl w-full space-y-20 relative z-10">
          <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 1 }} viewport={{ once: true }} className="text-center space-y-4">
            <h3 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-white">Nuestra Tarifa</h3>
            <p className="text-gray-500 tracking-widest text-sm uppercase pt-4">Calidad y Servicio Premium</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16 xl:gap-20">
            {pricingData.map((category, idx) => (
              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.2, duration: 0.8 }} viewport={{ once: true }} key={idx} className="space-y-8">
                <h4 className="text-2xl font-bold uppercase tracking-widest text-white border-b border-gray-800 pb-4">{category.category}</h4>
                <ul className="space-y-6">
                  {category.services.map((item, i) => (
                    <li key={i} className="flex flex-col sm:flex-row sm:justify-between sm:items-end group cursor-crosshair">
                      <div className="flex flex-col">
                        <span className="text-lg font-light text-gray-300 group-hover:text-white group-hover:translate-x-2 transition-all duration-300">{item.name}</span>
                        <span className="text-xs tracking-widest text-gray-600 uppercase mt-1">{item.duration}</span>
                      </div>
                      <div className="flex items-center gap-4 mt-2 sm:mt-0">
                        <div className="h-px border-b border-dashed border-gray-700 flex-grow min-w-[50px] hidden lg:block opacity-50 group-hover:border-white/50 transition-colors"></div>
                        <span className="text-xl font-bold text-white whitespace-nowrap">{item.price}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* BOOKING WITH REACTBITS STYLE EFFECTS */}
      <section id="booking" className="relative py-40 w-full flex flex-col items-center justify-center overflow-hidden bg-black min-h-screen border-t border-white/5">
        
        {/* Abstract Grid background */}
        <div className="absolute inset-0 z-0 opacity-40">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_80%_60%_at_50%_40%,#000_60%,transparent_100%)]" />
        </div>
        
        {/* Pure CSS Parallax Scrolling Text (Ticker) */}
        <div className="absolute inset-0 flex flex-col items-center justify-center opacity-[0.03] select-none z-0 overflow-hidden pointer-events-none">
          <motion.div animate={{ x: ["0%", "-50%"] }} transition={{ repeat: Infinity, ease: "linear", duration: 25 }} className="flex w-max text-[18vw] font-black uppercase tracking-tighter text-white whitespace-nowrap">
            <div className="flex gap-16 pr-16 items-center">
              <span>LORENZO&apos;S BARBER STUDIO</span><span>+</span><span>PREMIUM EXPERIENCES</span><span>+</span>
            </div>
            <div className="flex gap-16 pr-16 items-center">
              <span>LORENZO&apos;S BARBER STUDIO</span><span>+</span><span>PREMIUM EXPERIENCES</span><span>+</span>
            </div>
          </motion.div>
          
          <motion.div animate={{ x: ["-50%", "0%"] }} transition={{ repeat: Infinity, ease: "linear", duration: 30 }} className="flex w-max text-[18vw] py-10 font-black uppercase tracking-tighter text-transparent whitespace-nowrap" style={{ WebkitTextStroke: "2px white" }}>
             <div className="flex gap-16 pr-16 items-center">
              <span>NO DEJES QUE TE LO CUENTEN</span><span>•</span><span>ELEVA TU ESTILO</span><span>•</span>
            </div>
            <div className="flex gap-16 pr-16 items-center">
              <span>NO DEJES QUE TE LO CUENTEN</span><span>•</span><span>ELEVA TU ESTILO</span><span>•</span>
            </div>
          </motion.div>
        </div>

        {/* Spotlight Card from ReactBits */}
        <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 1 }} viewport={{ once: true }} className="w-full max-w-4xl px-5 z-10">
          <SpotlightCard className="w-full p-12 md:p-24 flex flex-col items-center text-center shadow-2xl">
            <h3 className="text-4xl md:text-7xl font-black uppercase tracking-tighter text-white mb-6 leading-none">
              Asegura <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-500 to-white shiny-text mb-4 inline-block">tu hueco</span>
            </h3>
            <p className="text-gray-400 text-lg md:text-xl font-light tracking-wider mb-14 max-w-xl text-balance">
              Tu imagen en las mejores manos. Reserva tu cita y disfruta de un servicio donde cada detalle cuenta.
            </p>
            <a 
                href="https://booksy.com/es-es/117102_lorenzos-barber-studio_barberia_53172_urbanizacion-el-bosque?do=invite&_branch_match_id=920662538396341726&utm_medium=profile_share_from_profile&_branch_referrer=H4sIAAAAAAAAA8soKSkottLXT07J0UvKz88urtRLzs%2FV90i3DIvyd81w80%2ByrytKTUstKsrMS49PKsovL04tsnXOKMrPTQUAZlD5LTwAAAA%3D"
                target="_blank" rel="noopener noreferrer"
                className="group relative px-12 py-6 bg-white text-black font-extrabold uppercase tracking-widest text-sm inline-flex items-center justify-center overflow-hidden transition-all duration-500 hover:scale-[1.03] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)]"
              >
                <span className="relative z-10 flex items-center transition-transform duration-500 group-hover:-translate-x-3">
                  Reservar ahora
                </span>
                <svg className="absolute right-8 w-5 h-5 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
              </a>
          </SpotlightCard>
        </motion.div>
      </section>

      {/* LOCATION & SCHEDULE */}
      <section id="location" className="py-32 px-5 md:px-10 bg-[#020202] flex items-center justify-center relative overflow-hidden">
        <Dots />
        <div className="relative z-10 w-full flex justify-center">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 1 }} viewport={{ once: true }} className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-0 bg-[#0a0a0a] border border-white/10 overflow-hidden rounded-xl">
          <div className="p-10 md:p-16 flex flex-col justify-center space-y-16">
            <div className="space-y-6">
              <div className="flex items-center gap-4 text-white">
                <MapPin className="w-8 h-8 opacity-80" strokeWidth={1.5} />
                <h4 className="text-2xl font-bold uppercase tracking-widest">Ubicación</h4>
              </div>
              <div className="text-gray-400 font-light leading-relaxed text-lg">
                <p className="text-white font-bold mb-1 tracking-widest uppercase text-sm">Lorenzo’s Barber Studio</p>
                <p>Calle Federico Latorre, 5</p>
                <p>Local duplex N2</p>
                <p>28670, Villaviciosa de Odón</p>
              </div>
            </div>
            <div className="space-y-6">
              <div className="flex items-center gap-4 text-white">
                <Clock className="w-8 h-8 opacity-80" strokeWidth={1.5} />
                <h4 className="text-2xl font-bold uppercase tracking-widest">Horario</h4>
              </div>
              <ul className="text-gray-400 font-light space-y-4 w-full text-lg">
                <li className="flex justify-between items-end border-b border-white/5 pb-3 hover:text-white transition-colors">
                  <span>Lunes a Viernes</span><span className="text-right text-base font-medium">10:00 - 14:30<br/>16:00 - 20:30</span>
                </li>
                <li className="flex justify-between items-end border-b border-white/5 pb-3 hover:text-white transition-colors">
                  <span>Sábado</span><span className="text-base font-medium">10:00 - 16:00</span>
                </li>
                <li className="flex justify-between items-end pb-2 text-gray-600">
                  <span>Domingo</span><span className="text-base tracking-widest uppercase text-xs font-bold bg-white/10 px-3 py-1 rounded-sm">Cerrado</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="h-[500px] lg:h-auto min-h-[400px] w-full relative">
            <div className="absolute inset-0 bg-black/20 mix-blend-overlay pointer-events-none"></div>
            <iframe src="https://maps.google.com/maps?q=Calle%20Federico%20Latorre,%205,%20Villaviciosa%20de%20Odon&t=&z=16&ie=UTF8&iwloc=&output=embed" width="100%" height="100%" frameBorder="0" style={{ border: 0 }} allowFullScreen aria-hidden="false" tabIndex={0}></iframe>
          </div>
        </motion.div>
        </div>
      </section>

      {/* ABOUT / TEAM */}
      <section id="about" className="py-40 px-5 md:px-10 bg-[#050505] min-h-screen flex items-center justify-center relative border-t border-white/5 overflow-hidden">
        <Squares />
        <div className="max-w-7xl w-full mx-auto flex flex-col gap-20">
          <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 1 }} viewport={{ once: true }} className="text-center space-y-6 max-w-3xl mx-auto">
            <h3 className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-white shiny-text">Nuestra Esencia</h3>
            <p className="text-gray-500 leading-relaxed font-light text-lg text-balance mt-4">La visión de convertir el corte de cabello en un arte minimalista y sublime. En Lorenzo&apos;s Barber Studio, fusionamos las técnicas más puras con una estética vanguardista. Menos es más, pero cada detalle es todo.</p>
            <a href="https://www.instagram.com/lorenzo_barberst/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 mt-8 text-white uppercase tracking-widest text-xs font-bold border border-white/20 px-6 py-3 rounded-full hover:bg-white hover:text-black transition-colors duration-300">
              <Instagram className="w-4 h-4" /> Instagram Oficial
            </a>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-5xl mx-auto">
            {/* Samuel */}
            <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 1 }} viewport={{ once: true }} className="group relative h-[550px] w-full max-w-[450px] mx-auto overflow-hidden flex items-end p-6 rounded-2xl">
              <div className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 opacity-80 group-hover:opacity-100" style={{ backgroundImage: "url('/samu.png')" }} />
              <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 to-transparent transition-opacity duration-500" />
              <div className="relative z-10 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <a href="https://www.instagram.com/samuel_sn16/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 mt-auto w-max group/ig hover:text-gray-300 transition-colors"><h4 className="text-3xl font-bold uppercase tracking-widest text-white drop-shadow-md">Samuel Lorenzo</h4><Instagram className="w-6 h-6 text-white/50 group-hover/ig:text-white transition-colors" /></a>
                <p className="text-gray-300 mt-2 tracking-widest text-xs uppercase font-bold group-hover:text-white transition-colors duration-500 drop-shadow-md flex items-center">Master Barber & Founder <span className="mx-2 text-white/40">|</span> <svg className="w-[18px] h-[13px] mx-1.5 inline-block rounded-[2px] shadow-sm" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200"><rect width="100" height="200" fill="#ffffff"/><rect x="100" width="100" height="200" fill="#0071c6"/><rect x="200" width="100" height="200" fill="#ffc926"/></svg> Canarias</p>
              </div>
            </motion.div>
            {/* Nahuel */}
            <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2, duration: 1 }} viewport={{ once: true }} className="group relative h-[550px] w-full max-w-[450px] mx-auto overflow-hidden flex items-end p-6 rounded-2xl">
              <div className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 opacity-80 group-hover:opacity-100" style={{ backgroundImage: "url('/nahuel.png')" }} />
              <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 to-transparent transition-opacity duration-500" />
              <div className="relative z-10 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <a href="https://www.instagram.com/nahuel_mrtnz/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 mt-auto w-max group/ig hover:text-gray-300 transition-colors"><h4 className="text-3xl font-bold uppercase tracking-widest text-white drop-shadow-md">Nahuel Martínez</h4><Instagram className="w-6 h-6 text-white/50 group-hover/ig:text-white transition-colors" /></a>
                <p className="text-gray-300 mt-2 tracking-widest text-xs uppercase font-bold group-hover:text-white transition-colors duration-500 drop-shadow-md flex items-center">Barber Experto <span className="mx-2 text-white/40">|</span> <svg className="w-[18px] h-[13px] mx-1.5 inline-block rounded-[2px] shadow-sm" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200"><rect width="100" height="200" fill="#ffffff"/><rect x="100" width="100" height="200" fill="#0071c6"/><rect x="200" width="100" height="200" fill="#ffc926"/></svg> Canarias</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      
      <footer className="py-12 px-5 md:px-10 bg-black border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-xs uppercase tracking-widest text-gray-600 font-bold">
        <p>© 2026 Lorenzo&apos;s Barber Studio.</p>
        <p className="text-[10px] text-gray-500 text-center md:text-right">
          Desarrollado y diseñado por{' '}
          <a 
            href="https://www.linkedin.com/in/adriangutierrezsegovia/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-white hover:text-gray-300 transition-colors border-b border-white/30 hover:border-white pb-0.5"
          >
            Adrián Gutiérrez
          </a>
        </p>
      </footer>
    </div>
  );
}
