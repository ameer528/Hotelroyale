import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { motion } from 'framer-motion';
import { Menu, X, ArrowUpRight, ArrowRight, MapPin, Phone, Mail, Instagram, Facebook, ChevronDown, CalendarDays, Users, Sparkles } from 'lucide-react';
import './styles.css';

const PHONE = '2348029493969';
const phoneDisplay = '+234 802 949 3969';
const wa = (message) => `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;
const branches = [
  { name: 'Isheri', address: '18 Ogun River Street, Isheri, Lagos', note: 'Main location' },
  { name: 'Lagos branch two', address: 'Branch address to be confirmed', note: 'Additional location' },
  { name: 'Lagos branch three', address: 'Branch address to be confirmed', note: 'Additional location' }
];
const reveal = { hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0, transition: { duration: .7, ease: [0.22,1,0.36,1] } } };

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [booking, setBooking] = useState({ arrival:'', departure:'', guests:'2', room:'A comfortable stay' });
  const [sent, setSent] = useState(false);
  const [activeBranch, setActiveBranch] = useState(0);
  const [gallery, setGallery] = useState(0);

  const submitBooking = (e) => {
    e.preventDefault();
    const msg = `Hello Hotel Royale, I would like to make a reservation enquiry.%0AArrival: ${booking.arrival}%0ADeparture: ${booking.departure}%0AGuests: ${booking.guests}%0APreference: ${booking.room}%0APlease share availability and rates.`;
    window.open(`https://wa.me/${PHONE}?text=${msg}`, '_blank', 'noopener,noreferrer');
    setSent(true);
  };

  const nav = ['The experience','Stay','Dining','Experiences','Locations'];
  const closeMenu = () => setMenuOpen(false);

  return <div className="site-shell">
    <div className="announcement"><span>AN ADDRESS FOR THE EXCEPTIONAL</span><span className="announce-right">LAGOS, NIGERIA <i>✳</i> EST. IN HOSPITALITY</span></div>
    <header className="header">
      <a href="#top" className="brand" onClick={closeMenu}><span className="brand-mark">R<span>.</span></span><span className="brand-name">HOTEL <b>ROYALE</b><small>THE ART OF STAYING WELL</small></span></a>
      <nav className={menuOpen ? 'nav nav-open' : 'nav'}>{nav.map((n,i)=><a key={n} href={['#experience','#stay','#dining','#experiences','#locations'][i]} onClick={closeMenu}>{n}</a>)}</nav>
      <a className="header-cta" href="#reservations">RESERVE YOUR STAY <ArrowUpRight size={15}/></a>
      <button className="menu-toggle" aria-label="Toggle menu" onClick={()=>setMenuOpen(!menuOpen)}>{menuOpen?<X/>:<Menu/>}</button>
    </header>

    <main id="top">
      <section className="hero">
        <div className="hero-image"></div><div className="hero-shade"></div>
        <div className="hero-content">
          <motion.div initial="hidden" animate="show" variants={reveal}>
            <div className="eyebrow light"><span></span> A MORE CONSIDERED KIND OF HOSPITALITY</div>
            <h1>Arrive as you are.<br/><em>Leave renewed.</em></h1>
            <p>Discover a place where thoughtful details, warm service and considered comfort come together to make every stay feel personal.</p>
            <div className="hero-actions"><a href="#reservations" className="btn btn-gold">Plan your stay <ArrowUpRight size={16}/></a><a href="#experience" className="text-link light-link">Explore Hotel Royale <span>↓</span></a></div>
          </motion.div>
        </div>
        <div className="hero-bottom"><span>01 / A PLACE TO BELONG</span><span className="hero-scroll">SCROLL TO DISCOVER <span>↓</span></span><span>LAGOS · NIGERIA</span></div>
        <div className="vertical-note">HOSPITALITY, WITH INTENTION</div>
      </section>

      <section className="intro section-pad" id="experience">
        <div className="intro-kicker"><span className="eyebrow">WELCOME TO HOTEL ROYALE</span><span className="line"></span><span className="index">01 — 05</span></div>
        <div className="intro-grid">
          <h2>Not simply a place<br/>to stay. A place to <em>feel.</em></h2>
          <div className="intro-copy"><p className="lead">The best stays are remembered for how they make you feel.</p><p>At Hotel Royale, we believe hospitality lives in the details: a warm welcome, a restful room, a meal worth slowing down for and service that makes everything feel effortless.</p><a href="#stay" className="under-link">DISCOVER THE ROYALE EXPERIENCE <ArrowUpRight size={15}/></a></div>
        </div>
        <div className="intro-photo"><img src="https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=2000&q=85" alt="Calm, contemporary hotel bedroom"/><div className="photo-caption"><span>THE ROYALE FEELING</span><span>COMFORT IN EVERY DETAIL</span></div></div>
      </section>

      <section className="stay section-pad" id="stay">
        <div className="section-heading"><div><span className="eyebrow">YOUR SPACE TO UNWIND</span><h2>Stay a little <em>longer.</em></h2></div><p>Whether your visit is for business, a city escape or a special occasion, make room for a stay that feels just right.</p></div>
        <div className="stay-feature">
          <div className="stay-image"><img src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&q=85" alt="Elegant hotel suite interior"/></div>
          <div className="stay-card"><span className="eyebrow">THE ROYALE COLLECTION</span><div className="stay-number">01</div><h3>Rest, reimagined.</h3><p>Spaces designed around the essentials: a welcoming atmosphere, room to breathe and the comfort to make the most of every moment.</p><ul><li>Thoughtful room options</li><li>Comfort-led interiors</li><li>Personalised reservation support</li></ul><a href="#reservations" className="under-link">ENQUIRE ABOUT YOUR STAY <ArrowUpRight size={15}/></a></div>
        </div>
        <div className="stay-foot"><span>01 — ACCOMMODATION</span><span>ROOM DETAILS AND RATES AVAILABLE ON ENQUIRY</span></div>
      </section>

      <section className="quote-band"><div className="quote-bg"></div><div className="quote-inner"><span className="eyebrow light">THE ROYALE PHILOSOPHY</span><p>“Luxury is not just what you see.<br/><em>It is everything you feel.</em>”</p><span className="quote-rule"></span><small>THE ART OF STAYING WELL</small></div></section>

      <section className="dining section-pad" id="dining">
        <div className="dining-copy"><span className="eyebrow">A TASTE OF THE GOOD LIFE</span><h2>Gather around<br/>something <em>good.</em></h2><p>Good food has a way of turning an ordinary day into a moment worth remembering. Discover a welcoming dining experience at Hotel Royale.</p><a href="#reservations" className="under-link">ASK ABOUT DINING <ArrowUpRight size={15}/></a></div>
        <div className="dining-image"><img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1400&q=85" alt="Elegant restaurant dining table"/></div>
      </section>

      <section className="experiences section-pad" id="experiences">
        <div className="section-heading"><div><span className="eyebrow">MAKE THE MOST OF EVERY MOMENT</span><h2>More than a <em>stay.</em></h2></div><p>Every visit has its own rhythm. Let us help you make yours memorable.</p></div>
        <div className="experience-grid">
          <article className="experience-card exp-one"><img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=85" alt="Beautiful hotel pool"/><div className="exp-overlay"><span>01 / SLOW DOWN</span><h3>Time to unwind</h3><p>Make space for a little pause.</p></div></article>
          <article className="experience-card exp-two"><img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=85" alt="Warm restaurant interior"/><div className="exp-overlay"><span>02 / COME TOGETHER</span><h3>Moments around the table</h3><p>Share good food and better company.</p></div></article>
          <article className="experience-card exp-three"><img src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=85" alt="Refined modern lounge"/><div className="exp-overlay"><span>03 / FIND YOUR FLOW</span><h3>Work, without the rush</h3><p>A welcoming base for your city visit.</p></div></article>
        </div>
        <p className="disclaimer">Experience imagery is illustrative. Please contact the hotel to confirm available facilities and services.</p>
      </section>

      <section className="locations section-pad" id="locations">
        <div className="location-heading"><span className="eyebrow light">FIND YOUR ROYALE</span><h2>One name.<br/><em>More ways to arrive.</em></h2><p>Hotel Royale has three listed locations in Lagos. Connect with our team to confirm the right branch for your visit.</p></div>
        <div className="location-panel"><div className="location-tabs">{branches.map((b,i)=><button key={b.name} className={activeBranch===i?'location-tab active':'location-tab'} onClick={()=>setActiveBranch(i)}><span>0{i+1}</span>{b.name}<ArrowUpRight size={15}/></button>)}</div><div className="location-detail"><span className="eyebrow">LOCATION 0{activeBranch+1} · {branches[activeBranch].note.toUpperCase()}</span><h3>{branches[activeBranch].name}</h3><p><MapPin size={16}/>{branches[activeBranch].address}</p>{activeBranch===0?<a className="under-link light-link" target="_blank" rel="noreferrer" href="https://www.google.com/maps/search/?api=1&query=18+Ogun+River+Street+Isheri+Lagos">GET DIRECTIONS <ArrowUpRight size={15}/></a>:<span className="pending-note">Contact us to confirm this branch's address.</span>}</div></div>
      </section>

      <section className="gallery section-pad">
        <div className="gallery-top"><div><span className="eyebrow">A GLIMPSE OF THE POSSIBILITIES</span><h2>The feeling of <em>Royale.</em></h2></div><span className="gallery-count">01 — 04</span></div>
        <div className="gallery-grid">
          <img className="g-large" src="https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=85" alt="Hotel bedroom"/>
          <img src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=85" alt="Interior detail"/>
          <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=85" alt="Fine dining"/>
          <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=85" alt="Hotel pool"/>
        </div><p className="disclaimer">Photography is used as concept imagery and does not represent verified Hotel Royale facilities.</p>
      </section>

      <section className="reservation section-pad" id="reservations">
        <div className="reservation-left"><span className="eyebrow light">YOUR NEXT CHAPTER STARTS HERE</span><h2>Make it a stay<br/>to <em>remember.</em></h2><p>Tell us a little about your visit. Our team will help you with availability, room options and rates.</p><div className="reservation-contact"><span><Phone size={15}/> {phoneDisplay}</span><span><MapPin size={15}/> 18 Ogun River Street, Isheri, Lagos</span></div></div>
        <form className="booking-form" onSubmit={submitBooking}><div className="form-title"><span className="eyebrow">RESERVATION ENQUIRY</span><span className="form-icon"><CalendarDays size={20}/></span></div><div className="form-row"><label>ARRIVAL DATE<input type="date" required value={booking.arrival} onChange={e=>setBooking({...booking,arrival:e.target.value})}/></label><label>DEPARTURE DATE<input type="date" required min={booking.arrival||undefined} value={booking.departure} onChange={e=>setBooking({...booking,departure:e.target.value})}/></label></div><div className="form-row"><label>GUESTS<select value={booking.guests} onChange={e=>setBooking({...booking,guests:e.target.value})}><option value="1">1 guest</option><option value="2">2 guests</option><option value="3">3 guests</option><option value="4">4 guests</option><option value="5+">5+ guests</option></select></label><label>YOUR PREFERENCE<select value={booking.room} onChange={e=>setBooking({...booking,room:e.target.value})}><option>A comfortable stay</option><option>Business visit</option><option>Special occasion</option><option>Dining enquiry</option><option>Other</option></select></label></div><button className="btn btn-dark submit-btn" type="submit">SEND RESERVATION ENQUIRY <ArrowUpRight size={16}/></button><p className="form-note">{sent?'Your WhatsApp enquiry is opening. Our team can confirm availability and rates.':'Your request opens WhatsApp so our team can respond directly. No payment is taken on this website.'}</p></form>
      </section>
    </main>

    <footer className="footer"><div className="footer-main"><div className="footer-brand"><a href="#top" className="brand brand-footer"><span className="brand-mark">R<span>.</span></span><span className="brand-name">HOTEL <b>ROYALE</b><small>THE ART OF STAYING WELL</small></span></a><p>Thoughtful hospitality. Considered comfort. A stay that stays with you.</p></div><div className="footer-col"><span className="eyebrow">EXPLORE</span><a href="#experience">Our philosophy</a><a href="#stay">Accommodation</a><a href="#dining">Dining</a><a href="#experiences">Experiences</a></div><div className="footer-col"><span className="eyebrow">CONNECT</span><a href="#locations">Our locations</a><a href="#reservations">Reservations</a><a href={`tel:+${PHONE}`}>Call the hotel</a><a href={wa('Hello Hotel Royale, I would like to make an enquiry.')} target="_blank" rel="noreferrer">WhatsApp us</a></div><div className="footer-col footer-contact"><span className="eyebrow">SAY HELLO</span><a href={`tel:+${PHONE}`}>{phoneDisplay}</a><p>18 Ogun River Street,<br/>Isheri, Lagos, Nigeria</p><div className="socials"><a href="#top" aria-label="Instagram"><Instagram size={17}/></a><a href="#top" aria-label="Facebook"><Facebook size={17}/></a></div></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} HOTEL ROYALE LIMITED. ALL RIGHTS RESERVED.</span><span>MADE FOR THE ART OF STAYING WELL.</span><a href="#top">BACK TO TOP ↑</a></div></footer>
    <a className="floating-wa" href={wa('Hello Hotel Royale, I would like to make a reservation enquiry.')} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><Phone size={19}/><span>ENQUIRE ON WHATSAPP</span></a>
  </div>
}

createRoot(document.getElementById('root')).render(<App/>);
