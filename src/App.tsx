import { useState, useEffect, type FormEvent } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import {
  Menu,
  X,
  ArrowUpRight,
  ArrowDown,
  Crown,
  Sparkles,
  Check,
} from "lucide-react";

const INSTAGRAM_URL = "https://www.instagram.com/luxecorentals_htx/";

const InstagramIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

type GalleryPhoto = {
  id: string;
  title: string;
  caption: string;
  aspect: "portrait" | "landscape";
  image: string;
};

const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "Rentals", href: "#rentals" },
  { label: "Event Collections", href: "#collections" },
  { label: "Gallery", href: "#gallery" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const RENTAL_CATEGORIES = [
  {
    num: "01",
    title: "LUXURY TABLES",
    desc: "Beautiful table setups that become the centerpiece of your event.",
    image:
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1100&q=85",
  },
  {
    num: "02",
    title: "ELEGANT CHAIRS",
    desc: "Stylish seating designed to complement your celebration.",
    image:
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1100&q=85",
  },
  {
    num: "03",
    title: "EVENT TABLE SETTINGS",
    desc: "Beautifully coordinated event presentation and styling inspiration.",
    image:
      "https://images.unsplash.com/photo-1478146896981-b80fe463b330?auto=format&fit=crop&w=1100&q=85",
  },
  {
    num: "04",
    title: "CELEBRATION SETUPS",
    desc: "Visual inspiration for birthdays, baby showers, weddings, and other celebrations.",
    image:
      "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1100&q=85",
  },
];

const FEATURED_SHOWCASE = [
  {
    title: "The Luxe Table Collection",
    note: "Visual inspiration showcase",
    desc: "Refined dining silhouettes proportioned for intimate dinners and statement receptions.",
    image:
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=950&q=85",
  },
  {
    title: "The Signature Chair Collection",
    note: "Visual inspiration showcase",
    desc: "Sculpted seating curated to anchor cohesive celebration aesthetics.",
    image:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=950&q=85",
  },
  {
    title: "The Elegant Celebration Setup",
    note: "Visual inspiration showcase",
    desc: "Harmonized table styling, linen tones, and warm ambient layering.",
    image:
      "https://images.unsplash.com/photo-1478146896981-b80fe463b330?auto=format&fit=crop&w=950&q=85",
  },
  {
    title: "The Modern Event Collection",
    note: "Visual inspiration showcase",
    desc: "Contemporary architectural pairings for Houston private gatherings.",
    image:
      "https://images.unsplash.com/photo-1505236858219-8359eb29e329?auto=format&fit=crop&w=950&q=85",
  },
];

const EVENT_COLLECTIONS = [
  {
    num: "01",
    title: "BIRTHDAYS",
    desc: "Celebrate another beautiful year with an elevated event setup.",
    span: "lg:col-span-6 aspect-[4/5]",
    image:
      "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1200&q=85",
  },
  {
    num: "02",
    title: "BABY SHOWERS",
    desc: "Create a beautiful setting for life's sweetest new beginnings.",
    span: "lg:col-span-6 aspect-[4/5] lg:mt-16",
    image:
      "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1200&q=85",
  },
  {
    num: "03",
    title: "WEDDINGS",
    desc: "Bring elegance and sophistication to your most meaningful celebration.",
    span: "lg:col-span-10 lg:col-start-2 aspect-[16/9]",
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1500&q=85",
  },
];

const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "l1",
    title: "Champagne Dining Table",
    caption: "Table arrangement inspiration",
    aspect: "portrait",
    image:
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: "l2",
    title: "Reception Seating Study",
    caption: "Wedding reception seating",
    aspect: "landscape",
    image:
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1100&q=85",
  },
  {
    id: "l3",
    title: "Neutral Shower Styling",
    caption: "Baby shower event styling",
    aspect: "portrait",
    image:
      "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: "l4",
    title: "Candlelit Place Settings",
    caption: "Sophisticated dining arrangement",
    aspect: "landscape",
    image:
      "https://images.unsplash.com/photo-1478146896981-b80fe463b330?auto=format&fit=crop&w=1100&q=85",
  },
  {
    id: "l5",
    title: "Celebration Tablescape",
    caption: "Birthday celebration tables",
    aspect: "portrait",
    image:
      "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: "l6",
    title: "Evening Banquet Details",
    caption: "Event styling details",
    aspect: "landscape",
    image:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1100&q=85",
  },
];

const RESERVE_STEPS = [
  {
    step: "01",
    title: "EXPLORE",
    desc: "Browse our rental inspiration and discover the look you love.",
  },
  {
    step: "02",
    title: "CONNECT",
    desc: "Send us a direct message through Instagram with your event details.",
  },
  {
    step: "03",
    title: "RESERVE",
    desc: "Discuss rental availability, pricing, and reservation details directly with Luxe Co Rentals.",
  },
];

type InquiryForm = {
  fullName: string;
  instagram: string;
  email: string;
  eventType: string;
  eventDate: string;
  location: string;
  guests: string;
  requirements: string;
  details: string;
};

const INITIAL_INQUIRY: InquiryForm = {
  fullName: "",
  instagram: "",
  email: "",
  eventType: "Weddings",
  eventDate: "",
  location: "Houston, TX",
  guests: "",
  requirements: "Tables & Chairs",
  details: "",
};

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [lightbox, setLightbox] = useState<GalleryPhoto | null>(null);
  const [form, setForm] = useState<InquiryForm>(INITIAL_INQUIRY);
  const [errors, setErrors] = useState<Partial<Record<keyof InquiryForm, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 900], [0, 100]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 56);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen || lightbox ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen, lightbox]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next: Partial<Record<keyof InquiryForm, string>> = {};
    if (!form.fullName.trim()) next.fullName = "Please enter your full name.";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = "Please enter a valid email address.";
    }
    if (!form.eventDate.trim()) next.eventDate = "Please enter your event date.";
    if (!form.location.trim()) next.location = "Please enter your event city or location.";
    setErrors(next);
    if (Object.keys(next).length === 0) setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-ivory text-charcoal font-sans">
      {/* 3. Navigation */}
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-ivory/95 backdrop-blur-md text-charcoal border-b border-champagne/50 py-4 shadow-sm"
            : "bg-transparent text-white py-6"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 flex items-center justify-between">
          <a href="#home" className="leading-none group">
            <span className="font-serif text-xl sm:text-2xl tracking-[0.2em] font-medium flex items-center gap-1.5">
              <Crown
                className={`w-4 h-4 ${scrolled ? "text-gold" : "text-champagne"}`}
                aria-hidden="true"
              />
              LUXE CO
            </span>
            <span
              className={`text-[10px] tracking-[0.28em] uppercase block mt-1 ${
                scrolled ? "text-gold" : "text-champagne"
              }`}
            >
              RENTALS
            </span>
          </a>

          <nav className="hidden xl:flex items-center gap-8" aria-label="Primary">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-xs uppercase tracking-[0.2em] hover:text-gold transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden sm:flex items-center gap-4">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Luxe Co Rentals on Instagram"
              className="hover:text-gold transition-colors"
            >
              <InstagramIcon className="w-5 h-5" />
            </a>
            <a
              href="#contact"
              className={`text-xs uppercase tracking-[0.2em] px-5 py-2.5 border transition-colors ${
                scrolled
                  ? "border-charcoal text-charcoal hover:bg-charcoal hover:text-ivory"
                  : "border-champagne/80 text-white hover:bg-champagne hover:text-obsidian"
              }`}
            >
              RESERVE YOUR RENTALS
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            className="xl:hidden p-2 hover:text-gold transition-colors"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* Full-Screen Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-obsidian text-ivory flex flex-col justify-between px-8 py-10"
          >
            <div className="flex items-center justify-between">
              <div className="leading-none">
                <span className="font-serif text-2xl tracking-[0.2em] flex items-center gap-2">
                  <Crown className="w-5 h-5 text-champagne" />
                  LUXE CO
                </span>
                <span className="text-[10px] tracking-[0.28em] uppercase text-champagne">
                  RENTALS
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="p-2 text-champagne hover:text-white"
              >
                <X className="w-7 h-7" />
              </button>
            </div>

            <nav className="flex flex-col gap-5 my-auto">
              {NAV_ITEMS.map((item, idx) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="font-serif text-4xl sm:text-5xl hover:text-champagne transition-colors flex items-baseline gap-4"
                >
                  <span className="text-xs font-sans tracking-[0.24em] text-gold">
                    0{idx + 1}
                  </span>
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center justify-between border-t border-white/15 pt-6 text-sm text-ivory/75">
              <span>Houston, TX &amp; surrounding areas</span>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-champagne underline"
              >
                @luxecorentals_htx
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        {/* 4. Hero Section */}
        <section
          id="home"
          className="relative min-h-screen flex items-end overflow-hidden bg-obsidian text-white"
        >
          <motion.div style={{ y: heroY }} className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1900&q=85"
              alt="Luxury event tables, chairs, champagne accents, and floral styling"
              className="w-full h-[115%] object-cover object-center scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-obsidian/45 to-obsidian/35" />
          </motion.div>

          <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 md:px-12 pb-12 pt-36">
            <div className="max-w-4xl space-y-6">
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                className="text-xs uppercase tracking-[0.3em] text-champagne"
              >
                HOUSTON, TEXAS · LUXURY EVENT RENTALS
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.1 }}
                className="font-serif text-5xl sm:text-7xl lg:text-[5.5rem] leading-[0.98] uppercase font-normal"
              >
                MAKE EVERY
                <br />
                CELEBRATION
                <br />
                <span className="italic font-light text-champagne">FEEL LUXE.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.22 }}
                className="text-base sm:text-lg text-ivory/85 max-w-xl font-light leading-relaxed"
              >
                Beautifully curated table and chair rentals designed to elevate your celebrations
                and create unforgettable moments.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.32 }}
                className="flex flex-wrap items-center gap-4 pt-2"
              >
                <a
                  href="#rentals"
                  className="inline-flex items-center gap-2 bg-ivory text-obsidian px-8 py-4 text-xs uppercase tracking-[0.22em] font-medium hover:bg-champagne transition-colors"
                >
                  EXPLORE OUR RENTALS
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 border border-champagne/80 text-white px-8 py-4 text-xs uppercase tracking-[0.22em] hover:bg-white/10 transition-colors"
                >
                  LET&apos;S PLAN YOUR EVENT
                </a>
              </motion.div>
            </div>

            <div className="mt-16 pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[11px] uppercase tracking-[0.26em] text-ivory/75">
              <span>BIRTHDAYS · BABY SHOWERS · WEDDINGS</span>
              <a
                href="#experience"
                className="inline-flex items-center gap-2 hover:text-champagne transition-colors"
              >
                SCROLL TO DISCOVER
                <ArrowDown className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </section>

        {/* 5. Brand Introduction */}
        <section id="experience" className="py-24 lg:py-36 bg-ivory">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12 grid lg:grid-cols-12 gap-14 items-center">
            <div className="lg:col-span-5 space-y-6">
              <p className="text-xs uppercase tracking-[0.28em] text-gold">THE LUXE EXPERIENCE</p>
              <div className="w-14 h-px bg-champagne" />
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.08] font-normal">
                Every Detail Deserves to Make a Statement.
              </h2>
              <p className="text-base text-charcoal/80 leading-relaxed font-light">
                At Luxe Co Rentals, we believe the right details transform an event. From
                beautiful table arrangements to elegant seating, we help create spaces that make
                every celebration feel special.
              </p>
              <p className="font-serif italic text-xl sm:text-2xl text-gold border-l border-champagne pl-5">
                YOUR EVENT. YOUR VISION. THE LUXE TOUCH.
              </p>
            </div>

            <div className="lg:col-span-7 relative">
              <div className="overflow-hidden aspect-[16/11] bg-beige">
                <img
                  src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1400&q=85"
                  alt="Styled event table and seating arrangement"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="hidden sm:block w-56 lg:w-64 aspect-[4/5] overflow-hidden border-8 border-ivory shadow-xl -mt-32 ml-auto mr-6 relative z-10 bg-beige">
                <img
                  src="https://images.unsplash.com/photo-1478146896981-b80fe463b330?auto=format&fit=crop&w=900&q=80"
                  alt="Close-up of luxury place setting"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 6. Rental Collections */}
        <section id="rentals" className="py-24 lg:py-36 bg-beige/65 border-y border-champagne/40">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div className="space-y-2">
                <p className="text-xs uppercase tracking-[0.28em] text-gold">
                  Beautiful pieces. Elevated celebrations.
                </p>
                <h2 className="font-serif text-4xl sm:text-6xl font-normal">
                  THE RENTAL COLLECTION
                </h2>
              </div>
              <p className="text-xs text-charcoal/70 max-w-sm leading-relaxed">
                Tables and chairs are our core rental specialties; additional styling groupings are
                presented as visual inspiration.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {RENTAL_CATEGORIES.map((cat) => (
                <article
                  key={cat.num}
                  className="group bg-ivory border border-champagne/50 overflow-hidden flex flex-col"
                >
                  <div className="overflow-hidden aspect-[16/10] bg-beige">
                    <img
                      src={cat.image}
                      alt={cat.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="p-8 space-y-3 flex-1 flex flex-col">
                    <span className="text-xs uppercase tracking-[0.25em] text-gold">
                      {cat.num}
                    </span>
                    <h3 className="font-serif text-3xl font-normal">{cat.title}</h3>
                    <p className="text-sm text-charcoal/75 leading-relaxed flex-1">{cat.desc}</p>
                    <a
                      href={INSTAGRAM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-charcoal border-b border-champagne pb-1 hover:text-gold transition-colors self-start pt-2"
                    >
                      Explore Collection <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Featured Rental Showcase */}
        <section className="py-24 lg:py-36 bg-ivory">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12">
            <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
              <p className="text-xs uppercase tracking-[0.28em] text-gold">Editorial Catalog</p>
              <h2 className="font-serif text-4xl sm:text-6xl font-normal">
                THE DETAILS MAKE THE DIFFERENCE.
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7">
              {FEATURED_SHOWCASE.map((item) => (
                <article
                  key={item.title}
                  className="group bg-white border border-champagne/45 overflow-hidden flex flex-col"
                >
                  <div className="overflow-hidden aspect-[4/5] bg-beige">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-1 space-y-3">
                    <span className="text-[10px] uppercase tracking-[0.24em] text-gold">
                      {item.note}
                    </span>
                    <h3 className="font-serif text-2xl leading-snug">{item.title}</h3>
                    <p className="text-sm text-charcoal/75 leading-relaxed flex-1">{item.desc}</p>
                    <div className="pt-3 flex flex-col gap-2">
                      <a
                        href="#gallery"
                        className="text-center text-xs uppercase tracking-[0.2em] border border-champagne py-2.5 hover:bg-beige/60 transition-colors"
                      >
                        View Details
                      </a>
                      <a
                        href={INSTAGRAM_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-center text-xs uppercase tracking-[0.2em] bg-obsidian text-ivory py-2.5 hover:bg-charcoal transition-colors"
                      >
                        Request Availability
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 8. Event Collections */}
        <section id="collections" className="py-24 lg:py-36 bg-beige/50 border-y border-champagne/35">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12">
            <div className="max-w-2xl mb-16 space-y-3">
              <p className="text-xs uppercase tracking-[0.28em] text-gold">Occasions</p>
              <h2 className="font-serif text-4xl sm:text-6xl font-normal">
                DESIGNED FOR EVERY CELEBRATION.
              </h2>
            </div>

            <div className="grid lg:grid-cols-12 gap-8 items-start">
              {EVENT_COLLECTIONS.map((ev) => (
                <article
                  key={ev.num}
                  className={`group relative overflow-hidden bg-obsidian ${ev.span}`}
                >
                  <img
                    src={ev.image}
                    alt={ev.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/25 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-8 sm:p-10 text-white space-y-2">
                    <span className="text-xs uppercase tracking-[0.26em] text-champagne">
                      {ev.num}
                    </span>
                    <h3 className="font-serif text-4xl sm:text-5xl">{ev.title}</h3>
                    <p className="text-sm sm:text-base text-ivory/85 max-w-lg">{ev.desc}</p>
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-champagne pt-2 hover:text-white"
                    >
                      Explore Event Inspiration <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 9. Signature Gallery */}
        <section id="gallery" className="py-24 lg:py-36 bg-ivory">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div className="space-y-2">
                <p className="text-xs uppercase tracking-[0.28em] text-gold">
                  Spaces thoughtfully styled. Moments beautifully celebrated.
                </p>
                <h2 className="font-serif text-4xl sm:text-6xl font-normal">
                  A GLIMPSE OF THE LUXE EXPERIENCE.
                </h2>
              </div>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-obsidian text-ivory px-7 py-3.5 text-xs uppercase tracking-[0.22em] hover:bg-charcoal transition-colors self-start md:self-auto"
              >
                <InstagramIcon className="w-4 h-4" />
                VIEW MORE ON INSTAGRAM
              </a>
            </div>

            <div className="columns-1 md:columns-2 lg:columns-3 gap-7 space-y-7">
              {GALLERY_PHOTOS.map((photo) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setLightbox(photo)}
                  className={`group relative block w-full overflow-hidden bg-obsidian ${
                    photo.aspect === "portrait" ? "aspect-[3/4]" : "aspect-[4/3]"
                  }`}
                >
                  <img
                    src={photo.image}
                    alt={photo.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 text-left text-white">
                    <p className="text-[10px] uppercase tracking-[0.24em] text-champagne">
                      {photo.caption}
                    </p>
                    <p className="font-serif text-2xl">{photo.title}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 10. Why Luxe Co Rentals? */}
        <section className="py-20 bg-white border-y border-champagne/40">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12 grid md:grid-cols-3 gap-8">
            {[
              {
                num: "01",
                title: "ELEVATED PRESENTATION",
                desc: "Thoughtfully selected event rentals that help create a beautiful atmosphere.",
              },
              {
                num: "02",
                title: "CELEBRATION READY",
                desc: "Beautiful rental inspiration for birthdays, baby showers, weddings, and special occasions.",
              },
              {
                num: "03",
                title: "YOUR VISION, YOUR STYLE",
                desc: "Explore different looks and create a celebration that reflects your personal style.",
              },
            ].map((card) => (
              <div
                key={card.num}
                className="bg-ivory border border-champagne/50 p-9 space-y-4 hover:border-gold transition-colors"
              >
                <div className="flex items-center justify-between text-gold">
                  <Crown className="w-5 h-5" />
                  <span className="font-serif italic text-2xl">{card.num}</span>
                </div>
                <h3 className="font-serif text-2xl text-charcoal">{card.title}</h3>
                <p className="text-sm text-charcoal/75 leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 11. The Luxe Difference */}
        <section className="relative py-32 lg:py-44 overflow-hidden bg-obsidian text-white">
          <img
            src="https://images.unsplash.com/photo-1505236858219-8359eb29e329?auto=format&fit=crop&w=1800&q=80"
            alt="Luxury reception lighting and styled tables"
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover opacity-35"
          />
          <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-12 text-center space-y-6">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.75 }}
              className="font-serif text-4xl sm:text-6xl lg:text-7xl uppercase leading-[1.03]"
            >
              IT&apos;S NOT JUST ABOUT THE DETAILS.
              <br />
              <span className="italic font-light text-champagne">
                IT&apos;S ABOUT HOW THEY MAKE YOU FEEL.
              </span>
            </motion.h2>
            <p className="text-base sm:text-lg text-ivory/80 max-w-2xl mx-auto font-light">
              From intimate gatherings to unforgettable celebrations, the right setting helps turn
              special occasions into beautiful memories.
            </p>
          </div>
        </section>

        {/* 12. How to Reserve */}
        <section className="py-24 bg-beige/60 border-b border-champagne/40">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12 space-y-14">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-2">
                <p className="text-xs uppercase tracking-[0.28em] text-gold">Booking Process</p>
                <h2 className="font-serif text-4xl sm:text-6xl font-normal">
                  YOUR EVENT STARTS HERE.
                </h2>
              </div>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-obsidian text-ivory px-7 py-4 text-xs uppercase tracking-[0.22em] hover:bg-charcoal transition-colors self-start md:self-auto"
              >
                <InstagramIcon className="w-4 h-4" />
                RESERVE THROUGH INSTAGRAM
              </a>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {RESERVE_STEPS.map((s) => (
                <div key={s.step} className="bg-ivory border border-champagne/50 p-8 space-y-3">
                  <span className="font-serif italic text-4xl text-gold">{s.step}</span>
                  <h3 className="text-xs uppercase tracking-[0.25em] font-semibold text-charcoal">
                    {s.title}
                  </h3>
                  <p className="text-sm text-charcoal/75 leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 13. About Luxe Co Rentals */}
        <section id="about" className="py-24 lg:py-36 bg-ivory">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12 grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6 overflow-hidden aspect-[4/5] bg-beige">
              <img
                src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=85"
                alt="Luxury table and seating setup in Houston"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs uppercase tracking-[0.28em] text-gold">
                THE STORY BEHIND THE LUXE
              </p>
              <div className="w-12 h-px bg-champagne" />
              <h2 className="font-serif text-4xl sm:text-6xl font-normal leading-tight">
                Creating Unforgettable Events, One Detail at a Time.
              </h2>
              <p className="text-base sm:text-lg text-charcoal/80 leading-relaxed font-light">
                Luxe Co Rentals is a Houston-based luxury table and chair rental brand focused on
                helping customers create beautiful event experiences. From birthdays and baby
                showers to weddings, our goal is to bring an elevated touch to every celebration.
              </p>
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-gold pt-2">
                <Sparkles className="w-4 h-4" />
                Houston, TX &amp; surrounding areas
              </div>
            </div>
          </div>
        </section>

        {/* 14. Event Inquiry Section */}
        <section id="contact" className="py-24 lg:py-36 bg-ivory border-t border-champagne/40">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12 grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5 space-y-6">
              <p className="text-xs uppercase tracking-[0.28em] text-gold">Event Inquiries</p>
              <h2 className="font-serif text-4xl sm:text-5xl uppercase leading-tight">
                LET&apos;S MAKE YOUR NEXT EVENT UNFORGETTABLE.
              </h2>
              <p className="text-base text-charcoal/80 font-light leading-relaxed">
                Have a celebration coming up? Tell us about your vision and let&apos;s explore the
                perfect rental options.
              </p>
              <p className="text-sm text-charcoal/70">
                Service area: Houston, TX and surrounding areas. Direct booking happens via
                Instagram DM.
              </p>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-obsidian text-ivory px-7 py-4 text-xs uppercase tracking-[0.22em] hover:bg-charcoal transition-colors"
              >
                <InstagramIcon className="w-4 h-4" />
                DM US ON INSTAGRAM
              </a>
            </div>

            <div className="lg:col-span-7 bg-white border border-champagne/60 p-8 sm:p-12 shadow-sm">
              {submitted ? (
                <div className="py-10 text-center space-y-4">
                  <div className="w-12 h-12 mx-auto rounded-full bg-beige flex items-center justify-center text-charcoal">
                    <Check className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif text-3xl sm:text-4xl">Inquiry Preview Saved</h3>
                  <p className="text-sm text-charcoal/75 max-w-md mx-auto leading-relaxed">
                    Frontend-only preview — no inquiry has been transmitted to a server. To check
                    availability and reserve, DM{" "}
                    <a
                      href={INSTAGRAM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline text-charcoal font-medium"
                    >
                      @luxecorentals_htx
                    </a>{" "}
                    on Instagram.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setForm(INITIAL_INQUIRY);
                    }}
                    className="text-xs uppercase tracking-[0.22em] border border-charcoal px-6 py-3 hover:bg-charcoal hover:text-ivory transition-colors"
                  >
                    Reset Form
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs uppercase tracking-[0.18em] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        className="w-full bg-ivory/60 border border-champagne px-4 py-3 text-sm focus:outline-none focus:border-charcoal"
                      />
                      {errors.fullName && (
                        <p className="text-xs text-red-700 mt-1">{errors.fullName}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-[0.18em] mb-1.5">
                        Instagram Username
                      </label>
                      <input
                        type="text"
                        value={form.instagram}
                        onChange={(e) => setForm({ ...form, instagram: e.target.value })}
                        placeholder="@yourhandle"
                        className="w-full bg-ivory/60 border border-champagne px-4 py-3 text-sm focus:outline-none focus:border-charcoal"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs uppercase tracking-[0.18em] mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full bg-ivory/60 border border-champagne px-4 py-3 text-sm focus:outline-none focus:border-charcoal"
                      />
                      {errors.email && (
                        <p className="text-xs text-red-700 mt-1">{errors.email}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-[0.18em] mb-1.5">
                        Event Type
                      </label>
                      <select
                        value={form.eventType}
                        onChange={(e) => setForm({ ...form, eventType: e.target.value })}
                        className="w-full bg-ivory/60 border border-champagne px-4 py-3 text-sm focus:outline-none focus:border-charcoal"
                      >
                        <option>Birthdays</option>
                        <option>Baby Showers</option>
                        <option>Weddings</option>
                        <option>Special Celebrations</option>
                        <option>Private Events</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-3 gap-5">
                    <div>
                      <label className="block text-xs uppercase tracking-[0.18em] mb-1.5">
                        Event Date *
                      </label>
                      <input
                        type="date"
                        value={form.eventDate}
                        onChange={(e) => setForm({ ...form, eventDate: e.target.value })}
                        className="w-full bg-ivory/60 border border-champagne px-4 py-3 text-sm focus:outline-none focus:border-charcoal"
                      />
                      {errors.eventDate && (
                        <p className="text-xs text-red-700 mt-1">{errors.eventDate}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-[0.18em] mb-1.5">
                        Event Location / City *
                      </label>
                      <input
                        type="text"
                        value={form.location}
                        onChange={(e) => setForm({ ...form, location: e.target.value })}
                        className="w-full bg-ivory/60 border border-champagne px-4 py-3 text-sm focus:outline-none focus:border-charcoal"
                      />
                      {errors.location && (
                        <p className="text-xs text-red-700 mt-1">{errors.location}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-[0.18em] mb-1.5">
                        Estimated Guest Count
                      </label>
                      <input
                        type="number"
                        min="1"
                        value={form.guests}
                        onChange={(e) => setForm({ ...form, guests: e.target.value })}
                        className="w-full bg-ivory/60 border border-champagne px-4 py-3 text-sm focus:outline-none focus:border-charcoal"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-[0.18em] mb-1.5">
                      Rental Requirements
                    </label>
                    <input
                      type="text"
                      value={form.requirements}
                      onChange={(e) => setForm({ ...form, requirements: e.target.value })}
                      className="w-full bg-ivory/60 border border-champagne px-4 py-3 text-sm focus:outline-none focus:border-charcoal"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-[0.18em] mb-1.5">
                      Additional Details
                    </label>
                    <textarea
                      rows={3}
                      value={form.details}
                      onChange={(e) => setForm({ ...form, details: e.target.value })}
                      className="w-full bg-ivory/60 border border-champagne px-4 py-3 text-sm focus:outline-none focus:border-charcoal"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto bg-obsidian text-ivory px-9 py-4 text-xs uppercase tracking-[0.24em] hover:bg-charcoal transition-colors"
                  >
                    REQUEST RENTAL INFORMATION
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>

        {/* 15. Social Media Section */}
        <section className="py-24 bg-beige/65 border-t border-champagne/40">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12 space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-2">
                <h2 className="font-serif text-4xl sm:text-5xl font-normal">
                  FOLLOW THE LUXE EXPERIENCE.
                </h2>
                <p className="text-charcoal/75 max-w-lg">
                  Discover event inspiration, beautiful rental setups, and moments worth celebrating.
                </p>
              </div>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-obsidian text-ivory px-7 py-3.5 text-xs uppercase tracking-[0.22em] hover:bg-charcoal transition-colors self-start md:self-auto"
              >
                <InstagramIcon className="w-4 h-4" />
                @luxecorentals_htx
              </a>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {GALLERY_PHOTOS.map((p) => (
                <a
                  key={p.id}
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group aspect-square overflow-hidden bg-ivory border border-champagne/40"
                >
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* 16. Footer */}
      <footer className="bg-charcoal text-champagne/90 pt-20 pb-10">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 grid md:grid-cols-12 gap-12 pb-14 border-b border-champagne/15">
          <div className="md:col-span-5 space-y-3">
            <span className="font-serif text-3xl tracking-[0.2em] text-white block">
              LUXE CO RENTALS
            </span>
            <p className="font-serif italic text-champagne text-lg">
              &ldquo;Elevating celebrations. Creating unforgettable experiences.&rdquo;
            </p>
            <p className="text-sm text-ivory/75">Houston, Texas</p>
          </div>

          <div className="md:col-span-4 space-y-2.5 text-sm text-ivory/85">
            <p className="text-xs uppercase tracking-[0.24em] text-champagne mb-3">Navigation</p>
            <ul className="space-y-2">
              <li><a href="#home" className="hover:text-champagne">Home</a></li>
              <li><a href="#rentals" className="hover:text-champagne">Rentals</a></li>
              <li><a href="#collections" className="hover:text-champagne">Event Collections</a></li>
              <li><a href="#gallery" className="hover:text-champagne">Gallery</a></li>
              <li><a href="#about" className="hover:text-champagne">About</a></li>
              <li><a href="#contact" className="hover:text-champagne">Contact</a></li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3 text-sm text-ivory/85">
            <p className="text-xs uppercase tracking-[0.24em] text-champagne">Connect</p>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-champagne"
            >
              <InstagramIcon className="w-4 h-4" />
              Instagram
            </a>
          </div>
        </div>

        <div className="max-w-[1440px] mx-auto px-6 md:px-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] uppercase tracking-[0.22em] text-ivory/65">
          <p>© 2026 Luxe Co Rentals. All Rights Reserved.</p>
          <p className="text-champagne">MAKE IT BEAUTIFUL. MAKE IT LUXE.</p>
        </div>
      </footer>

      {/* Gallery Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-[70] bg-obsidian/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-ivory text-charcoal max-w-3xl w-full overflow-hidden shadow-2xl"
            >
              <div className="aspect-[4/3] bg-obsidian">
                <img
                  src={lightbox.image}
                  alt={lightbox.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.24em] text-gold">
                    {lightbox.caption}
                  </p>
                  <h3 className="font-serif text-3xl">{lightbox.title}</h3>
                </div>
                <div className="flex items-center gap-3">
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-obsidian text-ivory px-5 py-2.5 text-xs uppercase tracking-[0.2em]"
                  >
                    DM to Inquire
                  </a>
                  <button
                    type="button"
                    onClick={() => setLightbox(null)}
                    aria-label="Close lightbox"
                    className="p-2 text-charcoal/70 hover:text-charcoal"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}