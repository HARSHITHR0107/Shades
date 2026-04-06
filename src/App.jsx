import { useEffect, useState, useRef } from 'react'
import './App.css'

/* ─── Icon Components ─── */
const ArrowRight = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
)

const CheckCircle = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <polyline points="22 4 12 14.01 9 11.01" />
  </svg>
)

const Star = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
)

const Shield = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
)

const Clock = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
  </svg>
)

const Palette = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="13.5" cy="6.5" r=".5" /><circle cx="17.5" cy="10.5" r=".5" /><circle cx="8.5" cy="7.5" r=".5" /><circle cx="6.5" cy="12" r=".5" />
    <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" />
  </svg>
)

const Heart = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
)

const DollarSign = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
  </svg>
)

const Instagram = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
)

const Phone = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
)

const Mail = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" />
  </svg>
)

/* ─── Main App ─── */
function App() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  // Scroll-triggered reveal
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handleScroll)

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
        }
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' })

    document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale').forEach((el) => {
      observer.observe(el)
    })

    return () => {
      window.removeEventListener('scroll', handleScroll)
      observer.disconnect()
    }
  }, [])

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const marqueeItems = [
    'bespoke', 'modular kitchens', 'wardrobes', 'TV units',
    'shoe racks', 'wall art', 'feature walls', 'bespoke',
    'modular kitchens', 'wardrobes', 'TV units', 'shoe racks',
    'wall art', 'feature walls'
  ]

  const advantages = [
    { icon: <DollarSign size={20} />, title: 'Transparent Pricing', desc: 'Clear and honest pricing — no hidden fees' },
    { icon: <Heart size={20} />, title: 'Complete Comfort', desc: 'The complete interior design experience in one place' },
    { icon: <Palette size={20} />, title: 'Custom 3D Designs', desc: 'Get custom home designs with realistic 3D previews' },
    { icon: <Clock size={20} />, title: '45-Day Installation', desc: 'Get it done fast — installations in just 45 days' },
    { icon: <Star size={20} />, title: 'Premium Quality', desc: 'Premium-grade materials backed by 45-step quality checks' },
    { icon: <Shield size={20} />, title: '10 Year Warranty', desc: 'Up to 10 years warranty for complete confidence' },
    { icon: <CheckCircle size={20} />, title: 'Ongoing Support', desc: 'Free doorstep quality checks every 6 months' },
  ]

  return (
    <>
      {/* ─── Navbar ─── */}
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="logo">
          <span className="logo-dot"></span>
          <div className="logo-text">
            SHADES
            <span className="logo-subtitle">Interior Design Studio</span>
          </div>
        </div>

        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
          <a href="#process" onClick={() => setMenuOpen(false)}>Process</a>
          <a href="#materials" onClick={() => setMenuOpen(false)}>Materials</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </div>

        <button className="nav-cta" onClick={() => window.location.href = '#contact'}>
          Get Quote <ArrowRight size={14} />
        </button>

        <button className={`menu-toggle ${menuOpen ? 'active' : ''}`} onClick={() => setMenuOpen(!menuOpen)}>
          <span></span><span></span><span></span>
        </button>
      </nav>

      {/* ─── Hero ─── */}
      <section id="home" className="hero">
        <div className="hero-content">
          <h1 className="hero-title reveal delay-1">
            shades
          </h1>
          <p className="hero-subtitle reveal delay-1">Interior Design Studio</p>

          <p className="hero-desc reveal delay-2">
            We deliver end-to-end interior solutions that combine creativity,
            modern aesthetics and practical design — crafted to reflect your
            unique personality.
          </p>

          <button className="hero-btn reveal delay-3" onClick={() => window.location.href = '#services'}>
            explore <ArrowRight size={18} />
          </button>
        </div>

        <div className="hero-image-wrapper reveal-scale delay-2">
          <img src="/hero_living.png" alt="Modern luxury living room by SHADES" />
          <div className="hero-badge">
            <div className="hero-badge-icon">
              <Star size={16} />
            </div>
            <span>Bangalore's Finest</span>
          </div>
        </div>
      </section>

      {/* ─── Marquee ─── */}
      <div className="marquee">
        <div className="marquee-track">
          {marqueeItems.map((item, i) => (
            <div className="marquee-item" key={i}>
              <span className="marquee-dot"></span>
              {item}
            </div>
          ))}
        </div>
      </div>

      {/* ─── Stats Section ─── */}
      <section className="stats-section">
        <div className="stats-grid">
          <div className="stat-item reveal delay-1">
            <h3 className="stat-number">3+</h3>
            <p className="stat-label">Years of Excellence</p>
          </div>
          <div className="stat-item reveal delay-2">
            <h3 className="stat-number">50+</h3>
            <p className="stat-label">Projects Catered</p>
          </div>
          <div className="stat-item reveal delay-3">
            <h3 className="stat-number">300+</h3>
            <p className="stat-label">Clients Served</p>
          </div>
          <div className="stat-item reveal delay-4">
            <h3 className="stat-number">100%</h3>
            <p className="stat-label">Client Satisfaction</p>
          </div>
        </div>
      </section>

      {/* ─── Introduction ─── */}
      <section id="about" className="intro">
        <div className="intro-image reveal-left">
          <img src="/kitchen_modern.png" alt="Modern kitchen designed by SHADES" />
        </div>
        <div className="intro-content">
          <h2 className="reveal-right">Introduction</h2>
          <p className="intro-subtitle reveal-right delay-1">Enhancing Spaces for Better Living</p>
          <p className="intro-text reveal-right delay-2">
            Shades Interior Design Studio is a Bangalore-based design firm dedicated
            to creating functional, beautiful, and personalized spaces. With over two
            years of industry experience, we specialize in delivering end-to-end interior
            solutions that combine creativity, modern aesthetics, and practical design.
            Our team focuses on understanding each client's lifestyle and vision,
            ensuring that every project reflects their unique personality while
            maintaining comfort and quality.
          </p>
        </div>
      </section>

      {/* ─── Framework / Services ─── */}
      <section id="services" className="framework">
        <div className="section-header">
          <div className="section-label reveal">
            <span className="section-label-line"></span>
            What We Offer
            <span className="section-label-line"></span>
          </div>
          <h2 className="section-heading reveal delay-1">Our Framework</h2>
        </div>

        <div className="framework-grid">
          <div className="framework-text">
            <p className="reveal delay-2">
              We create customized solutions for all your interior needs — from shoe racks
              and modular kitchens to wardrobes, TV units, wall art, and living room feature
              walls. Explore our collection to find designs that match your taste and bring
              your unique style to life.
            </p>
            <p className="reveal delay-3">
              We offer designs for every type of home at affordable prices. Each piece can
              be tailored to fit your space and features high-quality finishes and modern
              aesthetics.
            </p>
          </div>
          <div className="framework-image reveal-right delay-2">
            <img src="/kitchen_modern.png" alt="SHADES kitchen design project" />
          </div>
        </div>

        {/* Collection Grid */}
        <div className="collection-grid">
          <div className="collection-card reveal-scale delay-1">
            <img src="/hero_living.png" alt="Living Room" />
            <div className="collection-overlay">
              <span>Residential</span>
              <h3>Living Room</h3>
            </div>
          </div>
          <div className="collection-card reveal-scale delay-2">
            <img src="/kitchen_modern.png" alt="Modular Kitchen" />
            <div className="collection-overlay">
              <span>Modular</span>
              <h3>Kitchen</h3>
            </div>
          </div>
          <div className="collection-card reveal-scale delay-3">
            <img src="/bedroom_luxury.png" alt="Bedroom" />
            <div className="collection-overlay">
              <span>Luxury</span>
              <h3>Bedroom</h3>
            </div>
          </div>
          <div className="collection-card reveal-scale delay-4">
            <img src="/wardrobe_design.png" alt="Wardrobe" />
            <div className="collection-overlay">
              <span>Custom</span>
              <h3>Wardrobe</h3>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Project Plan ─── */}
      <section id="process" className="project-plan">
        <div className="section-header">
          <div className="section-label reveal">
            <span className="section-label-line"></span>
            How We Work
            <span className="section-label-line"></span>
          </div>
          <h2 className="section-heading reveal delay-1">Project Plan</h2>
        </div>

        <div className="plan-grid">
          <div className="plan-card reveal delay-1">
            <div className="plan-number">01</div>
            <h3 className="plan-title">Free Design Consultation</h3>
            <ul className="plan-list">
              <li>Assigned experienced senior Interior Designer</li>
              <li>Suggestions & discussions</li>
              <li>Get an instant quote</li>
            </ul>
          </div>

          <div className="plan-card reveal delay-2">
            <div className="plan-number">02</div>
            <h3 className="plan-title">After Booking Order</h3>
            <ul className="plan-list">
              <li>Site visit</li>
              <li>Design phase</li>
              <li>Site marking</li>
              <li>Quality check & design changes</li>
              <li>Agreement / works contract signing</li>
            </ul>
          </div>

          <div className="plan-card reveal delay-3">
            <div className="plan-number">03</div>
            <h3 className="plan-title">Contract Signing</h3>
            <ul className="plan-list">
              <li>QC checks each step at the factory</li>
              <li>45 days handover begins</li>
              <li>Production in our factory</li>
              <li>German & Italian software and machines</li>
              <li>Packaging and ready for dispatch</li>
            </ul>
          </div>

          <div className="plan-card reveal delay-4">
            <div className="plan-number">04</div>
            <h3 className="plan-title">Ready for Installation</h3>
            <ul className="plan-list">
              <li>Assembly of products</li>
              <li>Installation under PM & IM supervision</li>
              <li>Project handover to the client</li>
              <li>Handover document to mark project end</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ─── Materials Section ─── */}
      <section id="materials" className="materials">
        <div className="section-header">
          <div className="section-label reveal">
            <span className="section-label-line"></span>
            Premium Quality
            <span className="section-label-line"></span>
          </div>
          <h2 className="section-heading reveal delay-1">Core Materials</h2>
        </div>

        <div className="materials-grid">
          <div className="material-group reveal-left delay-1">
            <h3>Plywood</h3>
            <div className="material-item">
              <h4>MR (Moisture Resistance)</h4>
              <p>ISI 303 Grade Plywood</p>
            </div>
            <div className="material-item">
              <h4>BWR (Boiling Water Resistant)</h4>
              <p>Boiling water-resistant plywood</p>
            </div>
            <div className="material-item">
              <h4>BWP (Boiling Waterproof)</h4>
              <p>ISI 710 Grade Plywood</p>
            </div>
          </div>

          <div className="material-group reveal-right delay-2">
            <h3>Fiber Board</h3>
            <div className="material-item">
              <h4>Particle Board</h4>
              <p>Cost-effective composite material</p>
            </div>
            <div className="material-item">
              <h4>WPC Board</h4>
              <p>Wood Plastic Composite board</p>
            </div>
            <div className="material-item">
              <h4>MDF (Medium Density Fiber)</h4>
              <p>Smooth, uniform density panel</p>
            </div>
            <div className="material-item">
              <h4>HDHMR</h4>
              <p>High Density High Moisture Resistance fiber</p>
            </div>
          </div>
        </div>


      </section>

      {/* ─── Advantages ─── */}
      <section className="advantages">
        <div className="section-header">
          <div className="section-label reveal">
            <span className="section-label-line"></span>
            Why Choose Us
            <span className="section-label-line"></span>
          </div>
          <h2 className="section-heading reveal delay-1">Shades Advantages</h2>
        </div>

        <div className="advantages-grid">
          {advantages.map((adv, i) => (
            <div className={`advantage-item reveal delay-${(i % 4) + 1}`} key={i}>
              <div className="advantage-icon">{adv.icon}</div>
              <div className="advantage-content">
                <h4>{adv.title}</h4>
                <p>{adv.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── Footer ─── */}
      <footer id="contact" className="footer">
        <div className="footer-grid">
          <div>
            <div className="footer-brand reveal">
              <span className="logo-dot" style={{ display: 'inline-block', marginRight: '0.4rem' }}></span>
              <div className="logo-text" style={{ display: 'inline-flex' }}>
                SHADES
                <span className="logo-subtitle" style={{ color: 'rgba(250, 249, 246, 0.4)' }}>Interior Design Studio</span>
              </div>
            </div>
            <p className="footer-desc reveal delay-1">
              Transforming spaces into beautiful experiences.
              Bangalore-based design firm crafting functional,
              personalized interiors since 2023.
            </p>
          </div>

          <div className="footer-col reveal delay-2">
            <h4>Quick Links</h4>
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#process">Process</a>
          </div>

          <div className="footer-col reveal delay-3">
            <h4>Services</h4>
            <a href="#services">Modular Kitchen</a>
            <a href="#services">Wardrobes</a>
            <a href="#services">TV Units</a>
            <a href="#services">Living Room</a>
          </div>

          <div className="footer-col reveal delay-4">
            <h4>Contact</h4>
            <a href="#">Bangalore, India</a>
            <a href="tel:+918050614967">+91 80506 14967</a>
            <a href="tel:+919036163771">+91 90361 63771</a>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">
            &copy; {new Date().getFullYear()} SHADES Interior Design Studio. All rights reserved.
          </p>
          <div className="footer-socials">
            <a href="#" aria-label="Instagram"><Instagram size={18} /></a>
            <a href="#" aria-label="Phone"><Phone size={18} /></a>
            <a href="#" aria-label="Email"><Mail size={18} /></a>
          </div>
        </div>
      </footer>
    </>
  )
}

export default App
