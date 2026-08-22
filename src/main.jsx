import React, { useState } from 'react';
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
  X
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

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState('All');
  const [openFaq, setOpenFaq] = useState(0);
  const filters = ['All', 'Basins', 'Showers', 'Faucets', 'Hardware'];
  const visibleProducts = filter === 'All' ? products : products.filter((product) => product.type === filter);

  return (
    <div className="site-shell">
      <div className="announcement"><Sparkles size={15} /> Bathroom details, made calmer. <a href="#contact">Start an inquiry <ArrowRight size={13} /></a></div>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Bosen home"><span className="brand-mark"><Droplets size={18} /></span><span>BOSEN</span></a>
        <nav className={menuOpen ? 'main-nav open' : 'main-nav'} aria-label="Primary navigation">
          <a href="#products" onClick={() => setMenuOpen(false)}>Products</a>
          <a href="#why-bosen" onClick={() => setMenuOpen(false)}>Why Bosen</a>
          <a href="#faq" onClick={() => setMenuOpen(false)}>FAQ</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </nav>
        <a className="header-cta" href="#contact">Request a quote <MoveRight size={16} /></a>
        <button className="menu-button" onClick={() => setMenuOpen((value) => !value)} aria-label="Toggle menu">
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </header>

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

      <footer className="site-footer"><div className="footer-brand"><a className="brand" href="#top"><span className="brand-mark"><Droplets size={18} /></span><span>BOSEN</span></a><p>Bathroom solutions for considered spaces.</p></div><div className="footer-links"><div><span>Explore</span><a href="#products">Products</a><a href="#why-bosen">Our approach</a></div><div><span>Support</span><a href="#faq">FAQ</a><a href="#contact">Contact</a></div><div><span>Project</span><p className="pending">Domain: bosen666.com<br />Business details pending</p></div></div><div className="footer-bottom"><span>© 2026 Bosen. Product information pending confirmation.</span><span>Built for better bathroom decisions.</span></div></footer>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
