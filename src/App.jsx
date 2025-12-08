import emailjs from "@emailjs/browser";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Factory,
  Leaf,
  Lightbulb,
  Mail,
  MapPin,
  Menu,
  Package,
  Phone,
  ShieldCheck,
  Truck,
  X
} from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import BoiteDecoupes from "./assets/boite_decoupes.jpg";
import pomariaImg from "./assets/pomaria.jpg";
import Rouleaux from "./assets/rouleaux.jpg";


// =======================================================================
// SECTION 1: SHARED UI COMPONENTS
// =======================================================================

/**
 * Custom Button Component
 */
const Button = ({ children, variant = "primary", className = "", ...props }) => {
  const baseStyles =
    "px-6 py-3 rounded-full font-medium transition-all duration-300 transform hover:-translate-y-1 shadow-lg flex items-center gap-2 justify-center";

  const variants = {
    primary: "bg-[#D97736] text-white hover:bg-[#b7652d]",
    secondary: "bg-gray-200 text-[#3E2B20] hover:bg-gray-300",
  };

  return (
    <button className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

/**
 * Section Title Component
 */
const SectionTitle = ({ title, subtitle, align = 'center' }) => (
  <div className={`mb-12 ${align === 'center' ? 'text-center' : 'text-left'}`}>
    {subtitle && (
      <span className="text-[#D97736] font-bold uppercase tracking-wider text-sm mb-2 block">
        {subtitle}
      </span>
    )}
    <h2 className="text-3xl md:text-4xl font-extrabold text-[#3E2B20]">
      {title}
    </h2>
    <div className={`h-1 w-24 bg-[#D97736] mt-4 rounded-full ${align === 'center' ? 'mx-auto' : ''}`} />
  </div>
);


/**
 * Feature Card Component (for Services)
 */
const FeatureCard = ({ icon: Icon, title, description }) => (
  <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow border-b-4 border-[#D97736] group h-full">
    <div className="w-14 h-14 bg-[#FFF4EC] rounded-full flex items-center justify-center mb-4 group-hover:bg-[#D97736] transition-colors duration-300">
      <Icon className="w-7 h-7 text-[#D97736] group-hover:text-white transition-colors" />
    </div>
    <h3 className="text-xl font-bold text-[#3E2B20] mb-2">{title}</h3>
    <p className="text-gray-600 leading-relaxed">{description}</p>
  </div>
);


/**
 * Product Card Component
 */
const ProductCard = ({ title, desc, image, type }) => (
  <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group flex flex-col h-full border border-gray-100">
    <div className="h-64 overflow-hidden relative bg-gray-100 flex items-center justify-center">
      <div className="absolute inset-0 bg-[#3E2B20]/5 group-hover:bg-[#3E2B20]/0 transition-colors z-10" />
      {image ? (
        <img src={image} alt={title} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" />
      ) : (
        <Package className="w-24 h-24 text-gray-300" />
      )}
      <span className="absolute top-4 right-4 bg-white/95 backdrop-blur text-[#3E2B20] text-xs font-bold px-3 py-1 rounded-full z-20 shadow-sm border border-gray-100">
        {type}
      </span>
    </div>
    <div className="p-6 flex-1 flex flex-col">
      <h3 className="text-xl font-bold text-[#3E2B20] mb-3 group-hover:text-[#D97736] transition-colors">
        {title}
      </h3>
      <p className="text-gray-600 text-sm mb-6 flex-1 leading-relaxed">
        {desc}
      </p>
      <button className="text-[#D97736] font-bold text-sm flex items-center hover:gap-2 transition-all mt-auto uppercase tracking-wide">
        Fiche Technique <ArrowRight className="w-4 h-4 ml-1" />
      </button>
    </div>
  </div>
);


/**
 * Stat Number Component
 */
const StatNumber = ({ number, label }) => (
  <div className="text-center p-4">
    <div className="text-4xl md:text-5xl font-extrabold text-[#D97736] mb-2">{number}</div>
    <div className="text-[#FDFBF7] font-medium uppercase text-sm tracking-wider">{label}</div>
  </div>
);

// --- Layout Components (Navbar and Footer) ---

const navLinks = [
  { id: 'home', label: 'Accueil' },
  { id: 'about', label: 'L\'Entreprise' },
  { id: 'services', label: 'Savoir-Faire' },
  { id: 'products', label: 'Nos Produits' },
  { id: 'contact', label: 'Contact' },
];

const Navbar = ({ activeTab, scrollToSection }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  const handleScrollAndClose = (id) => {
    scrollToSection(id);
    setIsMenuOpen(false);
  }

  return (
    <nav 
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-xl py-3' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center gap-3 cursor-pointer group" onClick={() => handleScrollAndClose('home')}>
          <div className="w-12 h-12 bg-[#D97736] rounded-lg text-white flex items-center justify-center shadow-lg transform group-hover:rotate-3 transition-transform">
            <Package className="w-7 h-7" />
          </div>
          <div className={`flex flex-col ${scrolled ? 'text-[#3E2B20]' : 'text-white'}`}>
            <span className="font-extrabold text-xl leading-none tracking-tight">EURL POMARIA</span>
            <span className="text-[10px] uppercase tracking-[0.2em] opacity-80 mt-1">Transformation du Papier</span>
          </div>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleScrollAndClose(link.id)}
              className={`text-sm font-bold uppercase tracking-wide transition-all hover:-translate-y-0.5 ${
                scrolled 
                  ? (activeTab === link.id ? 'text-[#D97736]' : 'text-[#3E2B20] hover:text-[#D97736]') 
                  : (activeTab === link.id ? 'text-[#D97736]' : 'text-white/90 hover:text-white')
              }`}
            >
              {link.label}
            </button>
          ))}
          <Button 
            variant={scrolled ? 'primary' : 'primary'} 
            className="ml-4 py-2 px-6 text-sm shadow-xl shadow-[#D97736]/20"
            onClick={() => handleScrollAndClose('contact')}
          >
            Devis Gratuit
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className={`md:hidden p-2 rounded-lg ${scrolled ? 'text-[#3E2B20] bg-gray-100' : 'text-white bg-white/10 backdrop-blur'}`}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-2xl border-t border-gray-100 md:hidden flex flex-col p-6 animate-in slide-in-from-top-5 z-50">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleScrollAndClose(link.id)}
              className="py-4 text-left font-bold text-[#3E2B20] border-b border-gray-100 last:border-0 hover:text-[#D97736] hover:pl-2 transition-all"
            >
              {link.label}
            </button>
          ))}
          <div className="mt-6">
            <Button variant="primary" className="w-full justify-center" onClick={() => handleScrollAndClose('contact')}>
              Demander un Devis
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
};



const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#3E2B20] text-white pt-14 pb-8">
      <div className="max-w-7xl mx-auto px-4 md:px-8">

        {/* Logo + Description */}
        <div className="text-center mb-10">
          <div className="flex justify-center items-center gap-2 mb-4">
            <div className="w-12 h-12 bg-[#D97736] rounded-lg text-white flex items-center justify-center font-extrabold text-2xl">
              P
            </div>
            <span className="font-extrabold text-3xl tracking-tight">EURL POMARIA</span>
          </div>

          <p className="text-gray-300 max-w-xl mx-auto text-sm leading-relaxed">
            Transformateur expert en carton ondulé en Algérie.  
            Nous façonnons vos idées en solutions d’emballage durables.
          </p>
        </div>

        {/* CONTACT */}
        <div className="flex flex-col md:flex-row justify-center items-center gap-6 text-gray-300 text-sm mb-10">
          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-[#D97736]" />
            <span>Zone Industrielle, Sidi Bel Abbès, Algérie</span>
          </div>

          <div className="flex items-center gap-2">
            <Phone className="w-5 h-5 text-[#D97736]" />
            <a href="tel:+2134855xxxx" className="hover:text-white transition">+213 (0) 48 55 XX XX</a>
          </div>

          <div className="flex items-center gap-2">
            <Mail className="w-5 h-5 text-[#D97736]" />
            <a href="mailto:contact@pomaria-dz.com" className="hover:text-white transition">
              contact@pomaria-dz.com
            </a>
          </div>
        </div>

        {/* COPYRIGHT */}
        <p className="text-center text-gray-400 text-xs">
          © {currentYear} EURL Pomaria — Tous droits réservés.
        </p>

      </div>
    </footer>
  );
};




// =======================================================================
// SECTION 2: PAGE SECTIONS (Content)
// =======================================================================

/**
 * Hero Section
 */
const HeroSection = ({ scrollToSection }) => (
  <section id="home" className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
    {/* Background Image with Overlay */}
    <div className="absolute inset-0 z-0">
      <img 
        src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070&auto=format&fit=crop" 
        alt="Cardboard Factory Warehouse" 
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#3E2B20] via-[#3E2B20]/80 to-[#3E2B20]/30"></div>
    </div>

    {/* Content */}
    {/* MODIFIED: Changed pt-20 to pt-48 to move the content down as requested */}
    <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 pt-48 w-full">
      <div className="max-w-3xl">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#D97736]/20 text-[#D97736] border border-[#D97736]/50 text-xs font-bold uppercase tracking-widest mb-8 backdrop-blur-md">
          <span className="w-2 h-2 rounded-full bg-[#D97736] animate-pulse"></span>
          Leader à Sidi Bel Abbès
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-8 drop-shadow-lg">
          L'Art de <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D97736] to-[#F2A365]">Transformer</span> le Carton
        </h1>
        
        <p className="text-lg md:text-xl text-gray-200 mb-12 leading-relaxed max-w-2xl font-light border-l-4 border-[#D97736] pl-6">
          Transformateur spécialisé dans l'emballage industriel. Nous convertissons le carton ondulé en solutions robustes, écologiques et sur mesure pour votre entreprise.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-5 mb-20">
          <Button variant="primary" onClick={() => scrollToSection('products')}>
            Voir Nos Produits
          </Button>
          <Button variant="secondary" onClick={() => scrollToSection('about')}>
            Notre Atelier
          </Button>
        </div>

        {/* Badges */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 border-t border-white/10">
          <div className="flex items-center gap-3">
            <Factory className="w-8 h-8 text-[#D97736]" />
            <div>
              <h4 className="text-white font-bold text-sm">Atelier Local</h4>
              <p className="text-gray-400 text-xs">Transformation DZ</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-[#D97736]" />
            <div>
              <h4 className="text-white font-bold text-sm">Qualité ISO</h4>
              <p className="text-gray-400 text-xs">Normes respectées</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Truck className="w-8 h-8 text-[#D97736]" />
            <div>
              <h4 className="text-white font-bold text-sm">Livraison</h4>
              <p className="text-gray-400 text-xs">Sur tout l'Ouest</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);


/**
 * About Section
 */
const AboutSection = () => (
  <section id="about" className="py-24 bg-white relative">
    <div className="max-w-7xl mx-auto px-4 md:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="relative">
          <div className="absolute -top-4 -left-4 w-24 h-24 bg-[#D97736]/10 rounded-full z-0"></div>
          <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-[#3E2B20]/5 rounded-full z-0"></div>
          <img 
            src={pomariaImg}
            alt="Atelier de production" 
            className="relative z-10 rounded-2xl shadow-2xl w-full h-[500px] object-cover"
          />
          <div className="absolute bottom-10 -right-8 bg-white p-6 rounded-xl shadow-xl z-20 max-w-xs border-l-4 border-[#D97736] hidden md:block">
            <p className="font-bold text-[#3E2B20] text-lg">"La qualité n'est pas un acte, c'est une habitude."</p>
            <p className="text-sm text-gray-500 mt-2">— La Direction</p>
          </div>
        </div>
        
        <div>
          <SectionTitle align="left" title="Qui Sommes-Nous ?" subtitle="Transformateur de Carton" />
          <p className="text-gray-600 mb-6 text-lg leading-relaxed">
            Située au cœur de la zone industrielle de <span className="font-bold text-[#3E2B20]">Sidi Bel Abbès</span>, EURL POMARIA est un acteur clé dans la <strong>transformation</strong> de carton ondulé.
          </p>
          <p className="text-gray-600 mb-8 leading-relaxed">
            Nous ne nous contentons pas de vendre des boîtes, nous transformons la matière première pour créer des solutions d'emballage qui protègent vos produits. Notre parc machines moderne assure une découpe et un assemblage précis pour les petites comme les grandes séries.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            {[
              "Découpe sur mesure",
              "Impression Flexographique",
              "Assemblage & Collage",
              "Études de formes"
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#D97736]" />
                <span className="font-medium text-[#3E2B20]">{item}</span>
              </div>
            ))}
          </div>

          <Button variant="outline" onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}>Découvrir l'Atelier</Button>
        </div>
      </div>
    </div>
  </section>
);


/**
 * Stats Section
 */
const StatsSection = () => (
  <section className="py-16 bg-[#3E2B20] text-white">
    <div className="max-w-7xl mx-auto px-4 md:px-8">
      <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10">
        <StatNumber number="15+" label="Années d'Expérience" />
        <StatNumber number="500+" label="Clients Satisfaits" />
        <StatNumber number="24h" label="Réponse Devis" />
        <StatNumber number="100%" label="Recyclable" />
      </div>
    </div>
  </section>
);


/**
 * Services Section
 */
const ServicesSection = () => (
  <section id="services" className="py-24 bg-[#FDFBF7]">
    <div className="max-w-7xl mx-auto px-4 md:px-8">
      <SectionTitle title="Pourquoi Nous Choisir ?" subtitle="Notre Savoir-Faire" />
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <FeatureCard 
          icon={Leaf}
          title="Éco-Transformation"
          description="Nous transformons des matières premières recyclées. Nos processus de découpe visent à minimiser les chutes et le gaspillage."
        />
        <FeatureCard 
          icon={ShieldCheck}
          title="Robustesse Garantie"
          description="Nos emballages transformés sont testés pour résister aux chocs et à l'empilement. La sécurité de vos produits est assurée."
        />
        <FeatureCard 
          icon={Lightbulb}
          title="Conception Sur Mesure"
          description="Notre bureau d'études dessine des formes spécifiques que nous découpons ensuite pour s'adapter parfaitement à vos produits."
        />
      </div>
    </div>
  </section>
);


/**
 * Products Section
 */
const ProductsSection = ({ scrollToSection }) => (
  <section id="products" className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-4 md:px-8">
      <SectionTitle title="Nos Produits Phares" subtitle="Catalogue" />
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        <ProductCard 
          title="Caisses Américaines" 
          type="Standard"
          image="https://images.unsplash.com/photo-1605647540924-852290f6b0d5?q=80&w=2037&auto=format&fit=crop"
          desc="La solution standard pour le transport et le stockage. Disponible en simple, double ou triple cannelure selon vos besoins de résistance."
        />
        <ProductCard 
          title="Boîtes Découpées" 
          type="Sur Mesure"
          image={BoiteDecoupes}
          desc="Emballages auto-montants, boîtes à pizza, coffrets cadeaux. Une découpe précise pour une présentation impeccable de vos produits."
        />
        <ProductCard 
          title="Rouleaux Carton" 
          type="Industriel"
          image={Rouleaux}
          desc="Rouleaux de carton ondulé pour la protection de surfaces, le calage ou l'emballage de produits aux formes irrégulières."
        />
        <ProductCard 
          title="PLV & Présentoirs" 
          type="Marketing"
          image="https://images.unsplash.com/photo-1598620617377-3bfb505b4384?q=80&w=2070&auto=format&fit=crop"
          desc="Présentoirs de comptoir ou de sol en carton pour mettre en valeur vos produits en magasin. Entièrement personnalisables."
        />
        <ProductCard 
          title="Cornières & Calages" 
          type="Protection"
          image="https://plus.unsplash.com/premium-photo-1663100234079-5e7da53b5894?q=80&w=2070&auto=format&fit=crop"
          desc="Éléments de protection d'angles et séparateurs intérieurs pour sécuriser vos palettes et organiser vos cartons."
        />
         <ProductCard 
          title="Sacherie Papier" 
          type="Alimentaire"
          image="https://images.unsplash.com/photo-1594910080894-33290b0d96d9?q=80&w=1974&auto=format&fit=crop"
          desc="Sacs en papier kraft résistants et écologiques pour le commerce de détail, la boulangerie et la restauration rapide."
        />
      </div>

      <div className="mt-16 text-center">
        <p className="text-gray-500 mb-6">Vous ne trouvez pas ce que vous cherchez ?</p>
        <Button variant="outline" onClick={() => scrollToSection('contact')}>Contacter le Bureau d'Études</Button>
      </div>
    </div>
  </section>
);


/**
 * Contact Section
 */
const ContactSection = () => {
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus("loading");

    emailjs
      .send(
        "service_v5cpysp",       // ex: service_123abc
        "template_lfgxol9",      // ex: template_xxx
        form,
        "h9x0PpZ0hmANt51ja"         // ex: Qz3Hk8pL0ABCDE
      )
      .then(
        () => {
          setStatus("success");
          setForm({
            name: "",
            company: "",
            email: "",
            phone: "",
            message: "",
          });
        },
        () => {
          setStatus("error");
        }
      );
  };

  return (
    <section id="contact" className="py-24 bg-[#FFF4EC]">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <SectionTitle title="Contactez-Nous" subtitle="Parlons de votre projet" />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* INFO GAUCHE */}
          <div className="bg-[#3E2B20] p-10 text-white flex flex-col justify-between">
            {/* (ta partie info reste identique) */}
            <div className="bg-[#3E2B20] p-10 text-white flex flex-col justify-between">
  <div>
    <h3 className="text-2xl font-bold mb-6">Informations</h3>
    <p className="text-gray-300 mb-8">
      Notre équipe commerciale est à votre disposition pour étudier vos besoins
      et vous proposer la meilleure solution technique et économique.
    </p>

    <div className="space-y-6">
      
      <div className="flex items-start gap-4">
        <MapPin className="w-6 h-6 text-[#D97736] mt-1" />
        <div>
          <p className="font-bold text-sm uppercase tracking-wider text-gray-400">
            Adresse
          </p>
          <p>Zone Industrielle, Lot N°45</p>
          <p>Sidi Bel Abbès, 22000, Algérie</p>
        </div>
      </div>

      <div className="flex items-start gap-4">
        <Phone className="w-6 h-6 text-[#D97736] mt-1" />
        <div>
          <p className="font-bold text-sm uppercase tracking-wider text-gray-400">
            Téléphone
          </p>
          <p>+213 (0) 48 55 XX XX</p>
          <p>+213 (0) 661 XX XX XX</p>
        </div>
      </div>

      <div className="flex items-start gap-4">
        <Mail className="w-6 h-6 text-[#D97736] mt-1" />
        <div>
          <p className="font-bold text-sm uppercase tracking-wider text-gray-400">
            Email
          </p>
          <p>contact@pomaria-dz.com</p>
          <p>commercial@pomaria-dz.com</p>
        </div>
      </div>

      <div className="flex items-start gap-4">
        <Clock className="w-6 h-6 text-[#D97736] mt-1" />
        <div>
          <p className="font-bold text-sm uppercase tracking-wider text-gray-400">
            Horaires
          </p>
          <p>Dim - Jeu : 08h00 - 16h30</p>
        </div>
      </div>

    </div>
  </div>

  <div className="mt-12">
    <div className="flex gap-4">
      <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#D97736] transition-colors cursor-pointer">
        <span className="font-bold">fb</span>
      </div>
      <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#D97736] transition-colors cursor-pointer">
        <span className="font-bold">in</span>
      </div>
    </div>
  </div>
</div>

          </div>

          {/* FORMULAIRE */}
          <div className="lg:col-span-2 p-10">
            <h3 className="text-2xl font-bold text-[#3E2B20] mb-6">Envoyez-nous un message</h3>

            <form className="space-y-6" onSubmit={sendEmail}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    Nom Complet
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 
                    focus:border-[#D97736] focus:ring-1 focus:ring-[#D97736] outline-none transition-all"
                    placeholder="Votre nom"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    Entreprise
                  </label>
                  <input
                    type="text"
                    name="company"
                    value={form.company}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 
                    focus:border-[#D97736] focus:ring-1 focus:ring-[#D97736]"
                    placeholder="Nom de votre société"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 
                    focus:border-[#D97736] focus:ring-1 focus:ring-[#D97736]"
                    placeholder="exemple@email.com"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Téléphone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 
                    focus:border-[#D97736] focus:ring-1 focus:ring-[#D97736]"
                    placeholder="05 XX XX XX XX"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Message</label>
                <textarea
                  rows="4"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 
                  focus:border-[#D97736] focus:ring-1 focus:ring-[#D97736] resize-none"
                  placeholder="Décrivez votre besoin en emballage..."
                  required
                ></textarea>
              </div>

              <div className="flex justify-end">
                <Button type="submit" variant="primary" className="w-full md:w-auto">
                  Envoyer le Message
                </Button>
              </div>

              {/* Messages de feedback */}
              {status === "success" && (
                <p className="text-green-600 mt-4">Message envoyé avec succès 🎉</p>
              )}
              {status === "error" && (
                <p className="text-red-600 mt-4">Erreur d’envoi. Veuillez réessayer.</p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};


// =======================================================================
// SECTION 3: MAIN APPLICATION COMPONENT (App.jsx)
// =======================================================================

export default function App() {
  const [activeTab, setActiveTab] = useState('home');

  // Utility function to scroll and set the active tab
  const scrollToSection = useCallback((id) => {
    const element = document.getElementById(id);
    if (element) {
      // Offset for fixed header
      const y = element.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top: y, behavior: 'smooth' });
      // Minor delay to let smooth scroll start before updating tab
      setTimeout(() => setActiveTab(id), 500);
    }
  }, []);

  // Observes the scroll position to update the active section in the Navbar
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setActiveTab(entry.target.id);
          }
        });
      },
      {
        root: null,
        rootMargin: '-50% 0px -50% 0px', // Center of the viewport sensitivity
        threshold: 0,
      }
    );

    // Attach observer to all main sections
    ['home', 'about', 'services', 'products', 'contact'].forEach(id => {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => {
      // Clean up the observer when the component unmounts
      ['home', 'about', 'services', 'products', 'contact'].forEach(id => {
        const element = document.getElementById(id);
        if (element) {
          observer.unobserve(element);
        }
      });
    };
  }, []);


  return (
    <div className="font-sans text-gray-800 bg-[#FDFBF7] min-h-screen selection:bg-[#D97736] selection:text-white">
      
      <Navbar 
        activeTab={activeTab} 
        scrollToSection={scrollToSection} 
      />

      <main>
        {/* All "HomePage" sections are grouped here */}
        <HeroSection scrollToSection={scrollToSection} />
        <AboutSection />
        <StatsSection /> 
        <ServicesSection />
        <ProductsSection scrollToSection={scrollToSection} />
        <ContactSection />
      </main>

      <Footer />

    </div>
  );
}