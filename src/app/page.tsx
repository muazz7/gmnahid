'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, useInView, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { FaFacebookF, FaInstagram, FaWhatsapp, FaArrowDown, FaMapMarkerAlt, FaUniversity, FaBriefcase } from 'react-icons/fa';
import Image from 'next/image';

/* ────────────────────────────────────────────────────────
   Scroll-triggered reveal wrapper
   ──────────────────────────────────────────────────────── */
function Reveal({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 44 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ────────────────────────────────────────────────────────
   Animated counter
   ──────────────────────────────────────────────────────── */
function Counter({ end, suffix = '' }: { end: number; suffix?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 2000;
    const step = (timestamp: number, startTime: number) => {
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * end));
      if (progress < 1) requestAnimationFrame((t) => step(t, startTime));
    };
    requestAnimationFrame((t) => step(t, t));
  }, [isInView, end]);
  return <span ref={ref}>{count}{suffix}</span>;
}

/* ────────────────────────────────────────────────────────
   Navigation
   ──────────────────────────────────────────────────────── */
function Nav({ onShowGallery }: { onShowGallery: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  // Lock body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const handleNavClick = useCallback((href: string) => {
    setMenuOpen(false);
    if (href === '#gallery') {
      onShowGallery();
      setTimeout(() => {
        document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  }, [onShowGallery]);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
          scrolled
            ? 'portfolio-nav-scrolled'
            : 'portfolio-nav-transparent'
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="#hero" className="portfolio-logo-text">NAHID</a>
          <div className="hidden md:flex items-center gap-8">
            {['About', 'Journey', 'Gallery', 'Contact'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="portfolio-nav-link">
                {item}
              </a>
            ))}
          </div>
          <a href="#contact" className="portfolio-nav-cta hidden md:inline-flex">
            Let&apos;s Connect
          </a>
          {/* Hamburger button — mobile only */}
          <button
            className="portfolio-hamburger md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span className={`portfolio-hamburger-line ${menuOpen ? 'open' : ''}`} />
            <span className={`portfolio-hamburger-line ${menuOpen ? 'open' : ''}`} />
            <span className={`portfolio-hamburger-line ${menuOpen ? 'open' : ''}`} />
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="portfolio-mobile-overlay"
            onClick={() => setMenuOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Mobile menu drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="portfolio-mobile-menu"
          >
            <div className="portfolio-mobile-menu-inner">
              {['About', 'Journey', 'Gallery', 'Contact'].map((item, i) => (
                <motion.a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="portfolio-mobile-menu-link"
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.06, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => handleNavClick(`#${item.toLowerCase()}`)}
                >
                  {item}
                </motion.a>
              ))}
              <motion.a
                href="#contact"
                className="portfolio-mobile-menu-cta"
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => setMenuOpen(false)}
              >
                Let&apos;s Connect
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* ════════════════════════════════════════════════════════
   MAIN PORTFOLIO PAGE
   ════════════════════════════════════════════════════════ */
export default function PortfolioPage() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const [galleryVisible, setGalleryVisible] = useState(false);

  return (
    <div className="portfolio-page">
      <Nav onShowGallery={() => setGalleryVisible(true)} />

      {/* ─── HERO ─── */}
      <section id="hero" ref={heroRef} className="portfolio-hero">
        {/* Background image with parallax */}
        <motion.div className="portfolio-hero-bg" style={{ y: heroY }}>
          <Image
            src="/photos/nahid-4.png"
            alt="GM Nahid"
            fill
            priority
            className="object-cover object-center portfolio-hero-img"
            sizes="100vw"
          />
          <div className="portfolio-hero-overlay" />
        </motion.div>

        <motion.div
          style={{ opacity: heroOpacity }}
          className="portfolio-hero-content"
        >
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="portfolio-hero-greeting">Welcome to the world of</p>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="portfolio-hero-name"
          >
            GM Nahid
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="portfolio-hero-tagline"
          >
            Entrepreneur · Student · Visionary
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="portfolio-hero-scroll"
          >
            <a href="#about" aria-label="Scroll down">
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
              >
                <FaArrowDown className="text-gold/60 text-xl" />
              </motion.div>
            </a>
          </motion.div>
        </motion.div>
      </section>

      {/* ─── ABOUT ─── */}
      <section id="about" className="portfolio-section">
        <div className="max-w-6xl mx-auto px-6">
          <Reveal>
            <p className="portfolio-section-label">Introduction</p>
            <h2 className="portfolio-section-heading">The Man Behind the Name</h2>
          </Reveal>

          {/* Mobile: image + lead side by side */}
          <div className="portfolio-about-mobile-row md:hidden mt-12">
            <Reveal>
              <div className="portfolio-about-mobile-flex">
                <div className="portfolio-about-mobile-img">
                  <Image
                    src="/photos/nahid-3.jpg"
                    alt="GM Nahid portrait"
                    width={160}
                    height={200}
                    className="portfolio-about-image"
                    style={{ width: '100%', height: 'auto', borderRadius: '14px' }}
                  />
                </div>
                <p className="portfolio-about-lead portfolio-about-mobile-lead">
                  A man of quiet ambition and relentless drive, <strong>GM Nahid</strong> carries the
                  rare combination of academic discipline and entrepreneurial instinct that defines
                  the leaders of tomorrow.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="portfolio-about-text">
                <p className="portfolio-about-body">
                  Currently pursuing his undergraduate degree at <strong>Stamford University, Bangladesh</strong>,
                  Nahid balances the rigor of higher education with the demands of real-world business
                  leadership — a testament to his unwavering commitment to excellence.
                </p>
                <p className="portfolio-about-body">
                  Rooted in the cultural richness of <strong>Satkhira</strong> and now navigating the
                  vibrant pace of <strong>Dhaka</strong>, he embodies the bridge between tradition and
                  modernity — carrying forward a legacy while forging new paths.
                </p>
                <div className="portfolio-about-details">
                  <div className="portfolio-detail-item">
                    <FaMapMarkerAlt className="portfolio-detail-icon" />
                    <div>
                      <span className="portfolio-detail-label">Based in</span>
                      <span className="portfolio-detail-value">Dhaka, Bangladesh</span>
                    </div>
                  </div>
                  <div className="portfolio-detail-item">
                    <FaUniversity className="portfolio-detail-icon" />
                    <div>
                      <span className="portfolio-detail-label">Education</span>
                      <span className="portfolio-detail-value">Stamford University</span>
                    </div>
                  </div>
                  <div className="portfolio-detail-item">
                    <FaBriefcase className="portfolio-detail-icon" />
                    <div>
                      <span className="portfolio-detail-label">Role</span>
                      <span className="portfolio-detail-value">COO, RPI</span>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Desktop: original 2-column grid */}
          <div className="hidden md:grid md:grid-cols-2 gap-16 items-center mt-16">
            <Reveal delay={0.15}>
              <div className="portfolio-about-image-wrapper">
                <Image
                  src="/photos/nahid-3.jpg"
                  alt="GM Nahid portrait"
                  width={520}
                  height={650}
                  className="portfolio-about-image"
                  style={{ width: '100%', height: 'auto' }}
                />
                <div className="portfolio-about-image-frame" />
              </div>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="portfolio-about-text">
                <p className="portfolio-about-lead">
                  A man of quiet ambition and relentless drive, <strong>GM Nahid</strong> carries the
                  rare combination of academic discipline and entrepreneurial instinct that defines
                  the leaders of tomorrow.
                </p>
                <p className="portfolio-about-body">
                  Currently pursuing his undergraduate degree at <strong>Stamford University, Bangladesh</strong>,
                  Nahid balances the rigor of higher education with the demands of real-world business
                  leadership — a testament to his unwavering commitment to excellence.
                </p>
                <p className="portfolio-about-body">
                  Rooted in the cultural richness of <strong>Satkhira</strong> and now navigating the
                  vibrant pace of <strong>Dhaka</strong>, he embodies the bridge between tradition and
                  modernity — carrying forward a legacy while forging new paths.
                </p>

                <div className="portfolio-about-details">
                  <div className="portfolio-detail-item">
                    <FaMapMarkerAlt className="portfolio-detail-icon" />
                    <div>
                      <span className="portfolio-detail-label">Based in</span>
                      <span className="portfolio-detail-value">Dhaka, Bangladesh</span>
                    </div>
                  </div>
                  <div className="portfolio-detail-item">
                    <FaUniversity className="portfolio-detail-icon" />
                    <div>
                      <span className="portfolio-detail-label">Education</span>
                      <span className="portfolio-detail-value">Stamford University</span>
                    </div>
                  </div>
                  <div className="portfolio-detail-item">
                    <FaBriefcase className="portfolio-detail-icon" />
                    <div>
                      <span className="portfolio-detail-label">Role</span>
                      <span className="portfolio-detail-value">COO, RPI</span>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ─── JOURNEY / BUSINESS ─── */}
      <section id="journey" className="portfolio-section portfolio-section-dark">
        <div className="max-w-6xl mx-auto px-6">
          <Reveal>
            <p className="portfolio-section-label-light">Enterprise</p>
            <h2 className="portfolio-section-heading-light">Rony Plywood Industries</h2>
            <p className="portfolio-journey-subtitle">
              Where Vision Meets Craftsmanship
            </p>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-8 mt-16">
            {[
              {
                number: '01',
                title: 'Chief Operating Officer',
                desc: 'Steering the operational backbone of RPI with precision and strategic foresight — ensuring every process runs with the efficiency it deserves.',
              },
              {
                number: '02',
                title: 'Business Legacy',
                desc: 'Rony Plywood Industries stands as a cornerstone in the plywood sector, built on decades of trust, quality, and an unwavering dedication to the craft.',
              },
              {
                number: '03',
                title: 'Future Forward',
                desc: 'Blending academic knowledge with hands-on experience, Nahid is positioning RPI for its next chapter — one defined by innovation and sustainable growth.',
              },
            ].map((item, i) => (
              <Reveal key={i} delay={0.15 * i}>
                <div className="portfolio-journey-card">
                  <span className="portfolio-journey-number">{item.number}</span>
                  <h3 className="portfolio-journey-title">{item.title}</h3>
                  <p className="portfolio-journey-desc">{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Stats */}
          <Reveal delay={0.2}>
            <div className="portfolio-stats">
              {[
                { value: 100, suffix: '+', label: 'Team Members' },
                { value: 15, suffix: '+', label: 'Years of Legacy' },
                { value: 3, suffix: '', label: 'Business Verticals' },
              ].map((stat, i) => (
                <div key={i} className="portfolio-stat-item">
                  <span className="portfolio-stat-number">
                    <Counter end={stat.value} suffix={stat.suffix} />
                  </span>
                  <span className="portfolio-stat-label">{stat.label}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ─── GALLERY ─── */}
      <section id="gallery" className={`portfolio-section portfolio-gallery-section ${galleryVisible ? 'portfolio-gallery-force-show' : ''}`}>
        <div className="max-w-6xl mx-auto px-6">
          <Reveal>
            <p className="portfolio-section-label">Gallery</p>
            <h2 className="portfolio-section-heading">Moments That Define</h2>
          </Reveal>

          <div className="portfolio-gallery mt-16">
            {[
              { src: '/photos/nahid-1.jpg', caption: 'In His Element' },
              { src: '/photos/nahid-2.jpg', caption: 'The Explorer' },
              { src: '/photos/nahid-3.jpg', caption: 'Grounded & Ambitious' },
            ].map((photo, i) => (
              <Reveal key={i} delay={0.12 * i} className="portfolio-gallery-item">
                <div className="portfolio-gallery-img-wrapper" style={{ position: 'relative' }}>
                  <Image
                    src={photo.src}
                    alt={photo.caption}
                    fill
                    className="object-cover transition-transform duration-700 ease-out hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="portfolio-gallery-caption">
                    <span>{photo.caption}</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CONTACT ─── */}
      <section id="contact" className="portfolio-section portfolio-section-dark">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <Reveal>
            <p className="portfolio-section-label-light">Connect</p>
            <h2 className="portfolio-section-heading-light">Get in Touch</h2>
            <p className="portfolio-contact-subtitle">
              Whether it&apos;s a conversation, a collaboration, or simply a connection —
              the door is always open.
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="portfolio-contact-links">
              <a
                href="https://www.facebook.com/share/1BSBQEGHnj/?mibextid=wwXIfr"
                target="_blank"
                rel="noopener noreferrer"
                className="portfolio-contact-card"
              >
                <FaFacebookF className="portfolio-contact-icon" />
                <span className="portfolio-contact-platform">Facebook</span>
                <span className="portfolio-contact-handle">@GM Nahid</span>
              </a>

              <a
                href="https://www.instagram.com/nah1d.04?igsh=MWdjeGc2YXJrcWt3ZA=="
                target="_blank"
                rel="noopener noreferrer"
                className="portfolio-contact-card"
              >
                <FaInstagram className="portfolio-contact-icon" />
                <span className="portfolio-contact-platform">Instagram</span>
                <span className="portfolio-contact-handle">@nah1d.04</span>
              </a>

              <a
                href="https://wa.me/+8801797752175"
                target="_blank"
                rel="noopener noreferrer"
                className="portfolio-contact-card"
              >
                <FaWhatsapp className="portfolio-contact-icon" />
                <span className="portfolio-contact-platform">WhatsApp</span>
                <span className="portfolio-contact-handle">+880 1797 752175</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="portfolio-footer">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="portfolio-footer-logo">GM Nahid</span>
          <span className="portfolio-footer-copy">
            © {new Date().getFullYear()} · Crafted with purpose by{' '}
            <a href="https://muaz.pro" target="_blank" rel="noopener noreferrer" className="portfolio-footer-credit">
              @MUAZ
            </a>
          </span>
        </div>
      </footer>
    </div>
  );
}
