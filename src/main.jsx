import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowRight,
  Check,
  ChevronDown,
  Droplets,
  Menu,
  MoveRight,
  ShieldCheck,
  Sparkles,
  X,
  Play,
  ArrowUp,
  Wrench,
  Cpu,
  Video,
  Download,
  Plus
} from 'lucide-react';
import './styles.css';

const products = [
  {
    name: 'Bosen Basin Collection',
    type: 'Basins',
    note: 'Clean silhouettes for calm, contemporary bathrooms.',
    spec: 'Product details pending',
    visual: 'basin'
  },
  {
    name: 'Bosen Shower Systems',
    type: 'Showers',
    note: 'Complete shower solutions designed for daily comfort.',
    spec: 'Product details pending',
    visual: 'shower'
  },
  {
    name: 'Bosen Faucet Series',
    type: 'Faucets',
    note: 'Precise water control with a refined architectural finish.',
    spec: 'Product details pending',
    visual: 'faucet'
  },
  {
    name: 'Bosen Bathroom Hardware',
    type: 'Hardware',
    note: 'Quietly considered details that finish the room.',
    spec: 'Product details pending',
    visual: 'hardware'
  }
];

const faqs = [
  ['Which bathroom products does Bosen supply?', 'Our current product range is being prepared for this website. Share the categories, models, and specifications you want to feature and we will replace these placeholders with verified product information.'],
  ['Can you support OEM or ODM projects?', 'OEM and ODM availability, MOQ, lead time, and packaging options are pending confirmation. Use the inquiry CTA to start a conversation with your team.'],
  ['Which markets do you serve?', 'Target markets and export capabilities are pending confirmation. We will publish the supported regions and buyer requirements once the business information is provided.'],
  ['How can I request a catalogue or quotation?', 'Select “Start an inquiry” and provide the products, quantities, destination market, and timeline you are evaluating.']
];

function ProductVisual({ variant }) {
  return (
    <div className={`product-visual ${variant}`} aria-hidden="true">
      <div className="product-glow" />
      <div className="product-shape" />
      <span className="product-label">BOSEN / SAMPLE</span>
    </div>
  );
}

function SupportPage({ setCurrentPage }) {
  const [openFaq, setOpenFaq] = useState(0);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const supportFaqs = [
    [
      "How do I determine the cartridge model for my Bosen faucet?",
      "To find the exact ceramic cartridge model, turn off the water supply under the sink, unscrew the handle lever, remove the cap with a hex wrench, and extract the cartridge. You can reference the model number engraved on its base, or start an inquiry on our contact section to request the original Bosen spare parts catalogue."
    ],
    [
      "What should I do if my pull-out kitchen spray tap does not retract?",
      "Most hose retraction issues are caused by improper weight alignment beneath the sink. Ensure that the plastic lead weight is clamped onto the designated 'weight scale' mark on the black hose. Verify there are no adjacent water supply lines or cabinet drawers obstructing the hose's vertical pathway."
    ],
    [
      "Can I install the wall-mounted shower mixer valve by myself?",
      "Our concealed shower mixer systems are engineered for both easy assembly and maximum security. They include built-in bubble levels and standard G 1/2 connection interfaces. However, to maintain the product lifetime warranty and comply with local plumbing regulations, we highly recommend professional plumbing installation."
    ]
  ];

  const supportVideos = [
    { title: "Faucet Cartridge Replacement Guide", duration: "2:45", tag: "Faucets" },
    { title: "Concealed Shower Valve Installation", duration: "4:15", tag: "Showers" },
    { title: "Basin Pop-Up Drain Assembly Tutorial", duration: "1:55", tag: "Basins" },
    { title: "Thermostatic Mixer Temp Calibration", duration: "3:10", tag: "Showers" },
    { title: "Kitchen Pull-Out Hose Fitting", duration: "2:20", tag: "Faucets" },
    { title: "Standard Tap Aerator Decalcification", duration: "1:15", tag: "Basins" },
    { title: "Wall-Hung Toilet Frame Setup", duration: "6:30", tag: "Hardware" },
    { title: "Automatic Sensor Faucet Setup", duration: "2:05", tag: "Faucets" },
    { title: "Angle Valve Wall Connection", duration: "1:40", tag: "Hardware" },
    { title: "Dual-Flush Cistern Valve Tuning", duration: "2:50", tag: "Hardware" },
    { title: "Floor-Mounted Freestanding Bath Filler", duration: "3:45", tag: "Faucets" },
    { title: "Toilet Handheld Bidet Spray Assembly", duration: "1:50", tag: "Hardware" }
  ];

  return (
    <div className="support-page">
      <div className="support-container">
        
        {/* Title Block */}
        <div className="support-title-block">
          <span className="section-kicker"><Wrench size={12} style={{ marginRight: '6px', display: 'inline-block', verticalAlign: 'middle' }} /> BOSEN SUPPORT</span>
          <h1>Repair, Installation & Support</h1>
          <p>Access step-by-step videos, official manuals, and quick technical guides for every Bosen bathroom and kitchen solution.</p>
        </div>

        {/* Section 1: Hero Installation Guide */}
        <section className="support-split-section">
          <div className="support-split-media">
            <div className="video-player-mock">
              <div className="support-play-overlay" aria-label="Play installation guide">
                <Play size={24} fill="currentColor" />
              </div>
              <div className="hero-faucet" style={{ opacity: 0.15 }} />
            </div>
          </div>
          <div className="support-split-copy">
            <span className="section-kicker">FEATURED GUIDE</span>
            <h2>How to Install the Bosen Wall-Mounted Mixer Valve</h2>
            <p>Our complete walk-through covers wall-box prep, G 1/2 copper adapter connection, pressure-balance flushing, and front plate securement. Ensure a perfect, leak-free seal on your first project.</p>
            <div className="support-btn-group">
              <button className="support-btn primary"><Video size={15} /> Watch Guide</button>
              <button className="support-btn outline"><Download size={15} /> Download Manual (PDF)</button>
            </div>
          </div>
        </section>

        {/* Section 2: Video Library */}
        <section className="support-video-section">
          <div className="support-title-block" style={{ marginBottom: '40px' }}>
            <span className="section-kicker">TUTORIAL DATABASE</span>
            <h2>Repair & Maintenance Library</h2>
            <p>Select your category and browse video guides for fixing drips, replacing parts, and custom fittings.</p>
          </div>
          
          <div className="support-video-grid">
            {supportVideos.map((video, idx) => (
              <article className="support-video-card" key={idx}>
                <div className="support-video-thumbnail">
                  <div className="play-button-small">
                    <Play size={16} fill="currentColor" />
                  </div>
                  <span className="support-video-duration">{video.duration}</span>
                </div>
                <div className="support-video-info">
                  <h3>{video.title}</h3>
                  <span className="support-video-tag">{video.tag}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Section 3: Repeating Structure - Detailed Setup */}
        <section className="support-split-section" style={{ marginTop: '100px' }}>
          <div className="support-split-copy">
            <span className="section-kicker">PRECISE ALIGNMENT</span>
            <h2>Step-by-Step Pop-up Waste Setup</h2>
            <p>Avoid pooling or leakage under your basin. Learn how to configure the clicker spring mechanism, align seal gaskets, and connect to universal siphon assemblies in under five minutes.</p>
            <div className="support-btn-group">
              <button className="support-btn primary"><Video size={15} /> Watch Tutorial</button>
              <button className="support-btn outline"><Download size={15} /> Spec Sheet (PDF)</button>
            </div>
          </div>
          <div className="support-split-media">
            <div className="video-player-mock">
              <div className="support-play-overlay" aria-label="Play waste setup tutorial">
                <Play size={24} fill="currentColor" />
              </div>
              <div className="hero-faucet" style={{ opacity: 0.15, transform: 'rotate(45deg)' }} />
            </div>
          </div>
        </section>

        {/* Section 4: Troubleshooting FAQ */}
        <section className="support-faq-container">
          <div className="support-title-block" style={{ marginBottom: '32px' }}>
            <span className="section-kicker">TECHNICAL HELP</span>
            <h2>Troubleshooting FAQs</h2>
            <p>Quick answers to common questions about plumbing fitting tolerances and accessory updates.</p>
          </div>
          
          <div className="support-faq-list">
            {supportFaqs.map(([question, answer], index) => (
              <div className={openFaq === index ? 'support-faq-item open' : 'support-faq-item'} key={index}>
                <button 
                  className="support-faq-trigger" 
                  onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                  aria-expanded={openFaq === index}
                >
                  <span>{question}</span>
                  <div className="support-faq-icon">
                    <Plus size={18} style={{ transform: openFaq === index ? 'rotate(45deg)' : 'none', transition: 'transform 0.2s' }} />
                  </div>
                </button>
                <div className="support-faq-content">
                  <p>{answer}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 5: Featured Tutorial */}
        <section className="support-split-section" style={{ marginTop: '100px', marginBottom: '0' }}>
          <div className="support-split-media">
            <div className="video-player-mock">
              <div className="support-play-overlay" aria-label="Play control box replacement guide">
                <Play size={24} fill="currentColor" />
              </div>
              <div className="hero-faucet" style={{ opacity: 0.15 }} />
            </div>
          </div>
          <div className="support-split-copy">
            <span className="section-kicker"><Cpu size={14} style={{ marginRight: '4px', display: 'inline-block', verticalAlign: 'middle' }} /> DIGITAL HARDWARE</span>
            <h2>Replacing the Digital Control Box</h2>
            <p>For smart and sensor taps, this guide demonstrates how to safely isolate power, swap battery compartments, secure IP67-rated waterproof connections, and run calibration test sequences.</p>
            <div className="support-btn-group">
              <button className="support-btn primary"><Video size={15} /> Watch Calibration</button>
              <button className="support-btn outline"><Download size={15} /> Wiring Diagram</button>
            </div>
          </div>
        </section>

      </div>

      {/* Floating Scroll to Top button */}
      <button 
        className={showScrollTop ? 'back-to-top show' : 'back-to-top'} 
        onClick={scrollToTop}
        aria-label="Back to top"
      >
        <ArrowUp size={20} />
      </button>

    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState('support');
  const [filter, setFilter] = useState('All');
  const [openFaq, setOpenFaq] = useState(0);
  const filters = ['All', 'Basins', 'Showers', 'Faucets', 'Hardware'];
  const visibleProducts = filter === 'All' ? products : products.filter((product) => product.type === filter);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash === '' || hash === '#support' || hash === '#top') {
        setCurrentPage('support');
      } else {
        setCurrentPage('home');
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    handleHashChange(); // Run on mount
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return (
    <div className="site-shell">
      <div className="announcement"><Sparkles size={15} /> Bathroom details, made calmer. <a href="#contact" onClick={() => { setCurrentPage('home'); window.location.hash = 'contact'; }}>Start an inquiry <ArrowRight size={13} /></a></div>
      <header className="site-header">
        <a className="brand" href="#top" onClick={() => { setCurrentPage('support'); window.location.hash = ''; }} aria-label="Bosen home"><span className="brand-mark"><Droplets size={18} /></span><span>BOSEN</span></a>
        <nav className={menuOpen ? 'main-nav open' : 'main-nav'} aria-label="Primary navigation">
          <a href="#products" onClick={() => { setCurrentPage('home'); window.location.hash = 'products'; setMenuOpen(false); }}>Products</a>
          <a href="#why-bosen" onClick={() => { setCurrentPage('home'); window.location.hash = 'why-bosen'; setMenuOpen(false); }}>Why Bosen</a>
          <a href="#faq" onClick={() => { setCurrentPage('home'); window.location.hash = 'faq'; setMenuOpen(false); }}>FAQ</a>
          <a href="#support" onClick={() => { setCurrentPage('support'); window.location.hash = ''; setMenuOpen(false); }} className={currentPage === 'support' ? 'active-nav' : ''}>Support</a>
          <a href="#contact" onClick={() => { setCurrentPage('home'); window.location.hash = 'contact'; setMenuOpen(false); }}>Contact</a>
        </nav>
        <a className="header-cta" href="#contact" onClick={() => { setCurrentPage('home'); window.location.hash = 'contact'; }}>Request a quote <MoveRight size={16} /></a>
        <button className="menu-button" onClick={() => setMenuOpen((value) => !value)} aria-label="Toggle menu">
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </header>

      {currentPage === 'home' ? (
        <main id="top">
          <section className="hero-section">
            <div className="hero-copy">
              <div className="eyebrow"><span className="eyebrow-dot" /> Bathroom solutions for considered spaces</div>
              <h1>Make room for <em>better</em> water.</h1>
              <p>Thoughtful bathroom products for homes, hospitality, and projects that care about every daily detail.</p>
              <div className="hero-actions">
                <a className="button primary" href="#products">Explore products <ArrowRight size={17} /></a>
                <a className="text-link" href="#why-bosen">Why Bosen <MoveRight size={16} /></a>
              </div>
              <div className="hero-proof"><span><Check size={15} /> Product catalogue in progress</span><span><Check size={15} /> OEM / ODM enquiries welcome</span></div>
            </div>
            <div className="hero-art" aria-label="Abstract bathroom product composition">
              <div className="hero-card hero-card-back"><span>FORM / FUNCTION</span></div>
              <div className="hero-card hero-card-main"><div className="hero-faucet" /><span>WATER, REFINED</span></div>
              <div className="hero-orb orb-one" /><div className="hero-orb orb-two" />
              <div className="hero-note">BOSEN<br /><strong>Bathroom goods</strong></div>
            </div>
          </section>

          <section className="value-strip" id="why-bosen">
            <div><span className="strip-kicker">THE BOSEN APPROACH</span><h2>Small details. A better room.</h2></div>
            <p>We are shaping a bathroom range around clear forms, reliable materials, and a buying experience that makes product decisions easier.</p>
            <a className="circle-arrow" href="#contact" aria-label="Learn about Bosen"><ArrowRight size={20} /></a>
          </section>

          <section className="product-section" id="products">
            <div className="section-heading"><div><span className="section-kicker">THE COLLECTION</span><h2>Bathroom essentials, <em>beautifully</em> resolved.</h2></div><p>Discover the range currently being prepared for Bosen. Product names, images, and specifications will be replaced with your verified catalogue.</p></div>
            <div className="filter-row" role="tablist" aria-label="Product categories">
              {filters.map((item) => <button key={item} className={filter === item ? 'filter active' : 'filter'} onClick={() => setFilter(item)} role="tab" aria-selected={filter === item}>{item}</button>)}
            </div>
            <div className="product-grid">
              {visibleProducts.map((product) => <article className="product-card" key={product.name}>
                <ProductVisual variant={product.visual} />
                <div className="product-card-body"><span className="product-type">{product.type}</span><h3>{product.name}</h3><p>{product.note}</p><div className="product-meta"><span>{product.spec}</span><a href="#contact" aria-label={`Ask about ${product.name}`}><ArrowRight size={16} /></a></div></div>
              </article>)}
            </div>
          </section>

          <section className="guide-section">
            <div className="guide-art"><div className="guide-ring"><Droplets size={54} strokeWidth={1.2} /></div><span>FROM FIRST LOOK<br />TO FINAL DETAIL</span></div>
            <div className="guide-copy"><span className="section-kicker">NEED A SHORTLIST?</span><h2>Find the right fit for your next bathroom project.</h2><p>Tell us what you are sourcing, the market you serve, and the details that matter. We will help you shape the next step.</p><a className="button dark" href="#contact">Start an inquiry <ArrowRight size={17} /></a></div>
          </section>

          <section className="category-section">
            <div className="section-heading compact"><div><span className="section-kicker">FOR EVERY SPACE</span><h2>Designed around the way <em>people live.</em></h2></div></div>
            <div className="category-row">
              {[['Residential', 'Warm, practical details for everyday rituals.', 'category-residential'], ['Hospitality', 'Quiet confidence for guest-facing spaces.', 'category-hospitality'], ['Project Supply', 'Clear specifications for considered builds.', 'category-project']].map(([title, copy, className]) => <a className={`category-card ${className}`} href="#contact" key={title}><span className="category-index">0{['Residential', 'Hospitality', 'Project Supply'].indexOf(title) + 1}</span><div><h3>{title}</h3><p>{copy}</p><span className="category-link">Explore the fit <MoveRight size={15} /></span></div></a>)}
            </div>
          </section>

          <section className="faq-section" id="faq">
            <div className="faq-intro"><span className="section-kicker">GOOD TO KNOW</span><h2>Questions, <em>answered.</em></h2><p>More product and export details will be added as the Bosen catalogue is confirmed.</p></div>
            <div className="faq-list">{faqs.map(([question, answer], index) => <div className={openFaq === index ? 'faq-item open' : 'faq-item'} key={question}><button onClick={() => setOpenFaq(openFaq === index ? -1 : index)} aria-expanded={openFaq === index}><span>{question}</span>{openFaq === index ? <X size={18} /> : <ChevronDown size={18} />}</button>{openFaq === index && <p>{answer}</p>}</div>)}</div>
          </section>

          <section className="contact-section" id="contact"><div><span className="section-kicker">LET'S TALK</span><h2>Build a better bathroom <em>with Bosen.</em></h2><p>Product details and contact information are waiting for your input. This section is ready for your sales email, WhatsApp, catalogue link, or enquiry workflow.</p></div><a className="button primary" href="#top">Request a quote <ArrowRight size={17} /></a></section>
        </main>
      ) : (
        <SupportPage setCurrentPage={setCurrentPage} />
      )}

      <footer className="site-footer"><div className="footer-brand"><a className="brand" href="#top" onClick={() => { setCurrentPage('support'); window.location.hash = ''; }}><span className="brand-mark"><Droplets size={18} /></span><span>BOSEN</span></a><p>Bathroom solutions for considered spaces.</p></div><div className="footer-links"><div><span>Explore</span><a href="#products" onClick={() => { setCurrentPage('home'); window.location.hash = 'products'; }}>Products</a><a href="#why-bosen" onClick={() => { setCurrentPage('home'); window.location.hash = 'why-bosen'; }}>Our approach</a></div><div><span>Support</span><a href="#support" onClick={() => { setCurrentPage('support'); window.location.hash = ''; }}>Support</a><a href="#faq" onClick={() => { setCurrentPage('home'); window.location.hash = 'faq'; }}>FAQ</a><a href="#contact" onClick={() => { setCurrentPage('home'); window.location.hash = 'contact'; }}>Contact</a></div><div><span>Project</span><p className="pending">Domain: bosen666.com<br />Business details pending</p></div></div><div className="footer-bottom"><span>© 2026 Bosen. Product information pending confirmation.</span><span>Built for better bathroom decisions.</span></div></footer>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
