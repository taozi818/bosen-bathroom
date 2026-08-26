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
    name: 'Spring Commercial Kitchen Faucet',
    type: 'Faucets',
    note: 'Modern single handle high-arch spring pre-rinse design with pull-down sprayer.',
    spec: '$146.90 USD',
    visual: 'faucet'
  },
  {
    name: 'Modern LED Waterfall Faucet',
    type: 'Faucets',
    note: 'Premium single handle design with built-in hydroelectric LED lights.',
    spec: '$99.98 USD',
    visual: 'faucet'
  },
  {
    name: 'Thermostatic Luxury Shower Mixer',
    type: 'Showers',
    note: 'Constant safe water temperature control with luxury overhead rain shower system.',
    spec: '$148.98 USD',
    visual: 'shower'
  },
  {
    name: 'Concealed Brass Basin Tap',
    type: 'Basins',
    note: 'Architectural minimalist wall-mounted bathroom basin faucet with solid brass body.',
    spec: '$145.90 USD',
    visual: 'basin'
  },
  {
    name: 'Bosen Brushed Gold Hardware Set',
    type: 'Hardware',
    note: 'Solid brass luxury gold finish towel bars, robe hooks, and toilet paper holder.',
    spec: '$89.00 USD',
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
          
          {/* Section 1: Hero Block */}
          <section className="hero-section text-center">
            <div className="hero-copy">
              <div className="eyebrow"><span className="eyebrow-dot" /> ✓ 100% Pressure Tested | Factory Certified</div>
              <h1>Factory-Direct Precision Faucets & Bathroom Goods — No Middlemen, No Markups</h1>
              <p className="hero-subtext">Brass-forged. Leak-proof tested. Delivered straight from Bosen's factory to your sink.</p>
              <div className="hero-actions justify-center">
                <a className="button primary" href="#products">Shop Retail Now <ArrowRight size={17} /></a>
                <a className="button outline" href="#contact" onClick={() => { window.location.hash = 'contact'; }}>Request Wholesale Pricing <MoveRight size={16} /></a>
              </div>
              
              {/* Aimadi Badges Strip */}
              <div className="badge-strip">
                <div className="badge-item">
                  <span className="badge-icon">🏭</span>
                  <div className="badge-text">
                    <h3>Direct from Manufacturer</h3>
                    <p>No middlemen markups</p>
                  </div>
                </div>
                <div className="badge-item">
                  <span className="badge-icon">✅</span>
                  <div className="badge-text">
                    <h3>100% Pressure Tested</h3>
                    <p>Every unit certified leak-proof</p>
                  </div>
                </div>
                <div className="badge-item">
                  <span className="badge-icon">🔩</span>
                  <div className="badge-text">
                    <h3>Lead-Free Brass</h3>
                    <p>Premium ceramic cartridges only</p>
                  </div>
                </div>
                <div className="badge-item">
                  <span className="badge-icon">🚚</span>
                  <div className="badge-text">
                    <h3>Fast Fulfillment</h3>
                    <p>On-time delivery guaranteed</p>
                  </div>
                </div>
                <div className="badge-item">
                  <span className="badge-icon">🔧</span>
                  <div className="badge-text">
                    <h3>OEM/ODM Available</h3>
                    <p>Custom designs & branding ready</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Section 2: Why Homeowners & Buyers Are Making the Switch */}
          <section className="switch-section" id="why-bosen">
            <div className="section-heading text-center">
              <span className="section-kicker">THE BOSEN SOLUTION</span>
              <h2>Why Homeowners & Buyers Are Making the Switch</h2>
              <p>We understand your frustrations. That's why we built a better factory-direct path.</p>
            </div>
            
            <div className="switch-grid">
              {/* B2C */}
              <div className="switch-column">
                <h3 className="column-title">For Homeowners & DIY (B2C)</h3>
                
                <div className="switch-card">
                  <div className="card-icon">💸</div>
                  <div className="card-detail">
                    <h4>Brand Markup Frustration</h4>
                    <p className="problem">⚠️ Big-box retailers add 200-400% markup on faucets. You're paying for advertising and retail overhead, not quality.</p>
                    <p className="solution">✓ <strong>Our Solution:</strong> Factory-direct pricing cuts out all middlemen. Premium quality at 50-70% less than retail brands.</p>
                  </div>
                </div>
                
                <div className="switch-card">
                  <div className="card-icon">😰</div>
                  <div className="card-detail">
                    <h4>Online Purchase Anxiety</h4>
                    <p className="problem">⚠️ Worried about leaks, peeling finishes, or cheap materials after just a few months of use.</p>
                    <p className="solution">✓ <strong>Our Solution:</strong> 100% ultra-high-pressure water testing + rigorous salt spray testing. Lead-free brass & ceramic cartridges guaranteed.</p>
                  </div>
                </div>
                
                <div className="switch-card">
                  <div className="card-icon">🔧</div>
                  <div className="card-detail">
                    <h4>Installation Intimidation</h4>
                    <p className="problem">⚠️ Complex installation instructions. Hiring a plumber costs $150-300+ per fixture.</p>
                    <p className="solution">✓ <strong>Our Solution:</strong> Comprehensive installation guides with video tutorials. All standard connections included. Most installs done in under 30 minutes.</p>
                  </div>
                </div>
              </div>
              
              {/* B2B */}
              <div className="switch-column">
                <h3 className="column-title">For Contractors & Trade (B2B)</h3>
                
                <div className="switch-card">
                  <div className="card-icon">📦</div>
                  <div className="card-detail">
                    <h4>Supply Chain Instability</h4>
                    <p className="problem">⚠️ Current suppliers have unpredictable delivery times, disrupting project timelines and causing costly delays.</p>
                    <p className="solution">✓ <strong>Our Solution:</strong> Ample production capacity + agile fulfillment system. Consistent on-time delivery with scalable volume support.</p>
                  </div>
                </div>
                
                <div className="switch-card">
                  <div className="card-icon">💰</div>
                  <div className="card-detail">
                    <h4>Margin Squeeze</h4>
                    <p className="problem">⚠️ Distributor markups eat into your profit margins. Competitors get better pricing, putting you at a disadvantage.</p>
                    <p className="solution">✓ <strong>Our Solution:</strong> Factory-direct wholesale pricing with volume discounts. Maximize your margins while staying competitive.</p>
                  </div>
                </div>
                
                <div className="switch-card">
                  <div className="card-icon">🔩</div>
                  <div className="card-detail">
                    <h4>After-Sales Nightmare</h4>
                    <p className="problem">⚠️ When products fail, replacement parts are impossible to source. Customer complaints damage your reputation.</p>
                    <p className="solution">✓ <strong>Our Solution:</strong> Comprehensive spare parts supply system. Direct manufacturer support ensures rapid resolution of any issues.</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Section 3: Featured Collection */}
          <section className="product-section" id="products">
            <div className="section-heading text-center">
              <span className="section-kicker">FEATURED COLLECTION</span>
              <h2>Premium Faucets, Beautifully Resolved</h2>
              <p>Discover Bosen's catalog of certified lead-free brass faucets and shower mixers direct from our production lines.</p>
            </div>
            
            <div className="filter-row" role="tablist" aria-label="Product categories">
              {filters.map((item) => (
                <button 
                  key={item} 
                  className={filter === item ? 'filter active' : 'filter'} 
                  onClick={() => setFilter(item)} 
                  role="tab" 
                  aria-selected={filter === item}
                >
                  {item}
                </button>
              ))}
            </div>
            
            <div className="product-grid">
              {visibleProducts.map((product) => (
                <article className="product-card" key={product.name}>
                  <ProductVisual variant={product.visual} />
                  <div className="product-card-body">
                    <span className="product-type">{product.type}</span>
                    <h3>{product.name}</h3>
                    <p>{product.note}</p>
                    <div className="product-meta">
                      <span className="product-price">{product.spec}</span>
                      <a href="#contact" aria-label={`Ask about ${product.name}`}><ArrowRight size={16} /></a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Section 4: From Our Factory to Your Sink */}
          <section className="steps-section">
            <div className="section-heading text-center">
              <span className="section-kicker">SIMPLE & DIRECT</span>
              <h2>From Our Factory to Your Sink</h2>
              <p>No complicated processes. No middlemen. Just straightforward quality delivery.</p>
            </div>
            
            <div className="steps-grid">
              {[
                { step: '1', title: 'Choose Your Design', icon: '🛒', desc: 'Browse our factory-direct collection. Select from premium designs crafted with lead-free brass and ceramic cartridges.' },
                { step: '2', title: 'Strict Factory QC', icon: '✅', desc: 'Every unit undergoes 100% ultra-high-pressure water testing and rigorous salt spray testing before secure packaging.' },
                { step: '3', title: 'Direct Shipment', icon: '🚚', desc: 'Fast, stable, and fully tracked fulfillment directly from our manufacturing facilities to your location.' },
                { step: '4', title: 'Easy DIY Installation', icon: '🔧', desc: 'Follow our video tutorials and detailed manuals. G 1/2 standard connections included for a hassle-free setup.' }
              ].map((item) => (
                <div className="step-card" key={item.step}>
                  <div className="step-badge">{item.step}</div>
                  <div className="step-icon">{item.icon}</div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Section 5: Precision Engineering */}
          <section className="quality-section">
            <div className="section-heading text-center">
              <span className="section-kicker">PRECISION ENGINEERING</span>
              <h2>Industrial-Grade Quality, Built for Life</h2>
              <p>Every Bosen product is forged, machined, and calibrated to meet or exceed rigorous global sanitary standards.</p>
            </div>
            
            <div className="quality-grid">
              {[
                { icon: '🔬', title: 'Brass Gravity Casting', desc: 'Advanced gravity casting technology creates dense, durable brass bodies with superior strength and corrosion resistance.' },
                { icon: '⚙️', title: 'Micron-Level CNC Machining', desc: 'Precision CNC machining ensures perfect tolerances at the micron level for smooth operation and leak-proof performance.' },
                { icon: '💧', title: 'Ultra-High-Pressure Testing', desc: 'Every unit tested at pressures exceeding normal household conditions to guarantee zero leaks under extreme use.' },
                { icon: '🛡️', title: 'Salt Spray Corrosion Testing', desc: 'Rigorous salt spray testing simulates years of exposure to ensure long-lasting finishes that resist tarnishing.' }
              ].map((item) => (
                <div className="quality-card" key={item.title}>
                  <div className="quality-icon">{item.icon}</div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              ))}
            </div>
            
            {/* Numbers Strip */}
            <div className="numbers-strip">
              <div className="number-item">
                <h3>500,000+</h3>
                <p>Flawless Operations Guaranteed</p>
              </div>
              <div className="number-item">
                <h3>100%</h3>
                <p>Factory QC Before Shipment</p>
              </div>
              <div className="number-item">
                <h3>0%</h3>
                <p>Lead-Free & Eco-Certified</p>
              </div>
            </div>
          </section>

          {/* Section 6: Dual Audience Block */}
          <section className="dual-segment-section">
            <div className="segment-card">
              <span className="segment-icon">🏠</span>
              <h2>For Homeowners & DIY Renovators</h2>
              <p>Premium faucets at factory-direct prices. No middleman markups. Just quality craftsmanship delivered straight to your door.</p>
              <ul className="segment-list">
                <li>Save 50-70% vs. retail brand prices</li>
                <li>Easy DIY installation with video guides</li>
                <li>100% quality tested before shipment</li>
                <li>Fast shipping directly from factory</li>
              </ul>
              <a className="button primary" href="#products">Shop Retail Now</a>
            </div>
            
            <div className="segment-card">
              <span className="segment-icon">🏢</span>
              <h2>For Contractors & Wholesale Buyers</h2>
              <p>Scale your business with factory-direct wholesale pricing. Reliable supply, consistent quality, and dedicated support for trade professionals.</p>
              <ul className="segment-list">
                <li>Volume discounts on bulk orders</li>
                <li>Stable supply with agile fulfillment</li>
                <li>OEM/ODM customization available</li>
                <li>Comprehensive spare parts support</li>
              </ul>
              <a className="button dark" href="#contact" onClick={() => { window.location.hash = 'contact'; }}>Get Wholesale Pricing</a>
            </div>
          </section>

          {/* Section 7: Testimonials */}
          <section className="testimonials-section">
            <div className="section-heading text-center">
              <span className="section-kicker">TESTIMONIALS</span>
              <h2>Trusted by Homeowners & Trade Professionals</h2>
              <p>Join thousands of satisfied customers who made the switch to Bosen's factory-direct quality.</p>
            </div>
            
            <div className="testimonials-grid">
              {[
                { name: 'Sarah Martinez', role: 'Homeowner', text: 'I was skeptical about buying a faucet online, but Bosen exceeded all expectations. The quality is outstanding—feels just as solid as the $300 brand name I almost bought. Saved over $200 and couldn\'t be happier!' },
                { name: 'James Chen', role: 'DIY Renovator', text: 'As a DIY plumber, I\'ve installed dozens of faucets. Bosen is engineered better than most \'premium\' brands. The brass feels substantial, the cartridge is buttery smooth, and the finish is flawless.' },
                { name: 'Emily Parker', role: 'Homeowner', text: 'After dealing with a leaky big-box store faucet for months, I found Bosen. The difference is night and day. No drips, smooth operation, and the waterfall design is stunning. Should\'ve gone factory-direct from the start!' }
              ].map((item) => (
                <div className="testimonial-card" key={item.name}>
                  <div className="rating">★★★★★</div>
                  <p className="testimonial-text">"{item.text}"</p>
                  <h4>{item.name}</h4>
                  <span className="testimonial-meta">{item.role} | Verified Purchase</span>
                </div>
              ))}
            </div>
          </section>

          {/* Section 8: B2B Success Stories */}
          <section className="b2b-stories-section">
            <div className="section-heading text-center">
              <span className="section-kicker">PARTNER SUCCESS</span>
              <h2>Wholesale Partner Success Stories</h2>
              <p>How we help contractors and distributors maximize their operational margins.</p>
            </div>
            
            <div className="stories-grid">
              <div className="story-card">
                <span className="story-badge">SUMMIT PROPERTY MANAGEMENT</span>
                <p className="story-desc">Multi-Unit Residential Contractor</p>
                <div className="story-stats">
                  <div>
                    <h4>450+</h4>
                    <p>Units Upgraded</p>
                  </div>
                  <div>
                    <h4>35%</h4>
                    <p>Cost Savings</p>
                  </div>
                </div>
                <p className="story-quote">"Switching to Bosen for our apartment upgrades was a game-changer. Consistent quality, reliable delivery schedules, and pricing that finally makes sense. Their wholesale support team understands contractor needs."</p>
              </div>
              
              <div className="story-card">
                <span className="story-badge">RIVERSIDE PLUMBING SUPPLY</span>
                <p className="story-desc">Regional Hardware Distributor</p>
                <div className="story-stats">
                  <div>
                    <h4>2,000+</h4>
                    <p>Units Sold</p>
                  </div>
                  <div>
                    <h4>42%</h4>
                    <p>Margin Increase</p>
                  </div>
                </div>
                <p className="story-quote">"Bosen's factory-direct model transformed our faucet category. We offer customers premium quality at competitive prices while improving our margins. Their spare parts support eliminated our biggest headache."</p>
              </div>
            </div>
          </section>

          {/* Section 9: FAQ Section */}
          <section className="faq-section" id="faq">
            <div className="faq-intro text-center">
              <span className="section-kicker">GOOD TO KNOW</span>
              <h2>Frequently Asked Questions</h2>
              <p>Everything you need to know about our products, customization, and wholesale pipelines.</p>
            </div>
            <div className="faq-list">
              {faqs.map(([question, answer], index) => (
                <div className={openFaq === index ? 'faq-item open' : 'faq-item'} key={question}>
                  <button onClick={() => setOpenFaq(openFaq === index ? -1 : index)} aria-expanded={openFaq === index}>
                    <span>{question}</span>
                    {openFaq === index ? <X size={18} /> : <ChevronDown size={18} />}
                  </button>
                  {openFaq === index && <p>{answer}</p>}
                </div>
              ))}
            </div>
          </section>

          {/* Section 10: Contact / Inquiry Block */}
          <section className="contact-section" id="contact">
            <div>
              <span className="section-kicker">CONTACT FACTORY</span>
              <h2>Start Sourcing with Bosen</h2>
              <p>Ready to discuss wholesale pricing, custom OEM/ODM requests, or secure replacement parts? Start an inquiry with our team below.</p>
            </div>
            <a className="button primary" href="#top">Submit Inquiry <ArrowRight size={17} /></a>
          </section>
          
        </main>
      ) : (
        <SupportPage setCurrentPage={setCurrentPage} />
      )}

      <footer className="site-footer"><div className="footer-brand"><a className="brand" href="#top" onClick={() => { setCurrentPage('support'); window.location.hash = ''; }}><span className="brand-mark"><Droplets size={18} /></span><span>BOSEN</span></a><p>Bathroom solutions for considered spaces.</p></div><div className="footer-links"><div><span>Explore</span><a href="#products" onClick={() => { setCurrentPage('home'); window.location.hash = 'products'; }}>Products</a><a href="#why-bosen" onClick={() => { setCurrentPage('home'); window.location.hash = 'why-bosen'; }}>Our approach</a></div><div><span>Support</span><a href="#support" onClick={() => { setCurrentPage('support'); window.location.hash = ''; }}>Support</a><a href="#faq" onClick={() => { setCurrentPage('home'); window.location.hash = 'faq'; }}>FAQ</a><a href="#contact" onClick={() => { setCurrentPage('home'); window.location.hash = 'contact'; }}>Contact</a></div><div><span>Project</span><p className="pending">Domain: bosen666.com<br />Business details pending</p></div></div><div className="footer-bottom"><span>© 2026 Bosen. Product information pending confirmation.</span><span>Built for better bathroom decisions.</span></div></footer>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
