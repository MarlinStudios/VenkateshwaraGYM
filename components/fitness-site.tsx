'use client'

import { useEffect, useState, type FormEvent } from 'react'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Dumbbell, Menu, MoveUpRight, Phone, X } from 'lucide-react'

const photos = {
  hero: '/assets/herosection.jpeg.webp',
  location: '/assets/location.jpeg.webp',
  train1: '/assets/train1.jpeg.webp',
  train2: '/assets/train2.jpeg.webp',
  train3: '/assets/train3.jpeg.webp',
  train4: '/assets/train4.jpeg.webp',
  coach1: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=900&q=85',
  coach2: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=900&q=85',
  coach3: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=900&q=85',
  training: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1200&q=85',
  group: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=85',
  recovery: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1200&q=85',
  gym: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1400&q=85',
}

const programs = [
  { no: '01', title: 'PERSONAL TRAINING', text: 'One-on-one coaching built around your goals, schedule and starting point.', image: photos.train1, tag: 'COACHING' },
  { no: '02', title: 'STRENGTH & CONDITIONING', text: 'Build real-world strength with progressive, coach-led training.', image: photos.train2, tag: 'STRENGTH' },
  { no: '03', title: 'GROUP WORKOUTS', text: 'Train together, stay accountable and bring more energy to every session.', image: photos.train3, tag: 'COMMUNITY' },
  { no: '04', title: 'FITNESS FOR EVERY LEVEL', text: 'A welcoming plan for beginners, returners and experienced athletes.', image: photos.train4, tag: 'ALL LEVELS' },
]

type Coach = {
  no: string
  name: string
  role: string
  phone: string
  tel: string
  image: string
  featured?: boolean
}

// Replace each placeholder image URL with the trainer's real photo in public/trainers/ when ready.
const coaches: Coach[] = [
  {
    no: '01',
    name: 'SHIVPRASAD SATPUTE',
    role: 'OWNER & PERSONAL TRAINER (P.T)',
    phone: '+91 84211 09812',
    tel: '+918421109812',
    image: photos.coach1,
    featured: true,
  },
  { no: '02', name: 'KIRAN MANE', role: 'GYM TRAINER', phone: '+91 73046 06082', tel: '+917304606082', image: photos.coach3 },
  { no: '03', name: 'AZHAR DESAI', role: 'GYM TRAINER', phone: '+91 76669 71434', tel: '+917666971434', image: photos.training },
  { no: '04', name: 'VAIBHAV SATPUTE', role: 'GYM TRAINER', phone: '+91 80556 02007', tel: '+918055602007', image: photos.group },
  { no: '05', name: 'ASHWINI SATPUTE', role: 'GYM TRAINER', phone: '+91 90750 74431', tel: '+919075074431', image: photos.coach2 },
  { no: '06', name: 'SOHAM SATHE', role: 'GYM TRAINER', phone: '+91 89832 61838', tel: '+918983261838', image: photos.recovery },
  { no: '07', name: 'GANESH GAIKWAD', role: 'ZUMBA MASTER', phone: '+91 97664 44205', tel: '+919766444205', image: photos.gym, featured: true },
]

const feePlans = [
  {
    kicker: 'MEMBERSHIP / BOYS',
    name: "BOY'S FEES",
    subtitle: 'Full gym floor access during morning and evening sessions.',
    plans: [
      { duration: 'MONTHLY', price: '₹2,200' },
      { duration: '3 MONTHS', price: '₹5,500' },
      { duration: '6 MONTHS', price: '₹6,500' },
      { duration: 'YEARLY', price: '₹10,000', best: true },
    ],
  },
  {
    kicker: 'MEMBERSHIP / GIRLS',
    name: "GIRL'S FEES",
    subtitle: 'Full gym floor access during morning and evening sessions.',
    featured: true,
    plans: [
      { duration: 'MONTHLY', price: '₹1,800' },
      { duration: '3 MONTHS', price: '₹4,500' },
      { duration: '6 MONTHS', price: '₹5,500' },
      { duration: '1 YEAR', price: '₹8,000', best: true },
    ],
  },
]

const gymHours = [
  { label: 'MORNING', time: '5:00 AM – 12:00 PM' },
  { label: 'EVENING', time: '5:00 PM – 10:30 PM' },
]

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="eyebrow"><span />{children}</p>
}

function WhatsAppIcon() {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  )
}

export function FitnessSite() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [selectedTrainer, setSelectedTrainer] = useState<Coach | null>(null)
  const [submissionState, setSubmissionState] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [submissionMessage, setSubmissionMessage] = useState('')

  useEffect(() => {
    if (!selectedTrainer) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setSelectedTrainer(null)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [selectedTrainer])

  async function handleContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const values = Object.fromEntries(new FormData(form).entries())
    setSubmissionState('sending')
    setSubmissionMessage('')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      })

      if (!response.ok) {
        setSubmissionState('error')
        setSubmissionMessage(
          response.status === 503
            ? 'Email delivery is not configured. Add GMAIL_USER and GMAIL_APP_PASSWORD to .env.local.'
            : 'We could not send your enquiry. Please try again or message us on WhatsApp.',
        )
        return
      }

      form.reset()
      setSubmissionState('success')
      setSubmissionMessage('Thanks — your enquiry has been sent.')
    } catch {
      setSubmissionState('error')
      setSubmissionMessage('We could not reach the email service. Please try again or message us on WhatsApp.')
    }
  }

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Venkateshwara Health and Fitness Club home">
          <img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-5nRiX0yYFKEHwGWgR2plhstD3dcHDu.png" alt="Venkateshwara Health and Fitness Club emblem" />
          <span><strong>VENKATESHWARA</strong><small>HEALTH & FITNESS CLUB · ICHALKARANJI</small></span>
        </a>
        <button className="menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
          <a onClick={() => setMenuOpen(false)} href="#performance">ABOUT</a><a onClick={() => setMenuOpen(false)} href="#programs">PROGRAMS</a><a onClick={() => setMenuOpen(false)} href="#coaches">COACHES</a><a onClick={() => setMenuOpen(false)} href="#membership">MEMBERSHIP</a><a onClick={() => setMenuOpen(false)} href="#visit">VISIT</a><a onClick={() => setMenuOpen(false)} href="/club-life">CLUB LIFE</a>
          <a className="nav-cta" onClick={() => setMenuOpen(false)} href="#contact">BOOK A VISIT <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <section id="home" className="hero" style={{ backgroundImage: `linear-gradient(90deg, rgba(12,13,13,.92) 0%, rgba(12,13,13,.76) 42%, rgba(12,13,13,.12) 100%), url('${photos.hero}')` }}>
        <div className="hero-content"><Eyebrow>ICHALKARANJI · EST. 2004</Eyebrow><h1>TRAIN<br /><span>STRONGER.</span><br />LIVE BETTER.</h1><p>A place to build strength, confidence and a healthier you — one session at a time.</p><div className="hero-actions"><a className="button button-orange" href="#contact">START YOUR JOURNEY <ArrowRight size={16} /></a><a className="text-link" href="/club-life">EXPLORE THE CLUB <ArrowDown size={14} /></a></div></div>
        <div className="hero-side-note"><span>01 / 03</span><span>STRENGTH · COMMUNITY · YOU</span></div>
        <div className="hero-bottom"><span>YOUR LOCAL CLUB FOR A STRONGER EVERY DAY</span><span>ICHALKARANJI, MAHARASHTRA</span></div>
      </section>

      <div className="ticker"><span className="sr-only">Club values: move better, get stronger, feel your best, train together.</span><div className="ticker-track" aria-hidden="true">{[0, 1].map((copy) => <div className="ticker-group" key={copy}><span>MOVE BETTER</span><b>✳</b><span>GET STRONGER</span><b>✳</b><span>FEEL YOUR BEST</span><b>✳</b><span>TRAIN TOGETHER</span><b>✳</b></div>)}</div></div>

      <section id="performance" className="section intro-section">
        <div className="section-top"><Eyebrow>01 / OUR APPROACH</Eyebrow><span className="section-index">BUILT AROUND YOU</span></div>
        <div className="intro-grid"><h2>FITNESS THAT<br />WORKS <em>FOR LIFE.</em></h2><div className="intro-copy"><p>Good training should fit your life — not the other way around. We bring expert guidance, a motivating space and a community that helps you keep showing up.</p><a className="inline-link" href="#contact">GET TO KNOW US <ArrowUpRight size={15} /></a></div></div>
        <div className="principles"><article><span>01 / ENERGY</span><h3>SHOW UP</h3><p>Build a routine that feels possible and keeps you moving forward.</p></article><article><span>02 / STRENGTH</span><h3>GET STRONGER</h3><p>Progress at your pace with coaching that meets you where you are.</p></article><article><span>03 / COMMUNITY</span><h3>STAY TOGETHER</h3><p>Train alongside people who make the hard days easier.</p></article><article><span>04 / WELLBEING</span><h3>FEEL BETTER</h3><p>Make fitness a lasting part of a healthier, more confident life.</p></article></div>
      </section>

      <section id="programs" className="section programs-section"><div className="section-top"><Eyebrow>02 / TRAINING</Eyebrow><span className="section-index">FIND YOUR WAY IN</span></div><div className="section-heading"><h2>YOUR GOALS.<br /><em>YOUR PROGRAM.</em></h2><p>From your first session to your next personal best, there is a place for you here.</p></div>
        <div className="program-list">{programs.map((program) => <article className="program-row" key={program.no}><span className="program-no">{program.no} / {program.tag}</span><div className="program-copy"><h3>{program.title}</h3><p>{program.text}</p><a href="#contact" aria-label={`Enquire about ${program.title}`}><ArrowUpRight size={18} /></a></div><img src={program.image} alt={`${program.title} training at the club`} /></article>)}</div>
      </section>

      <section id="coaches" className="section coaches-section"><div className="section-top"><Eyebrow>03 / THE PEOPLE</Eyebrow><span className="section-index">HERE FOR YOUR PROGRESS</span></div><div className="section-heading"><h2>TRAINERS WHO<br /><em>KNOW YOUR NAME.</em></h2><p>Dedicated gym trainers, personal training (P.T) and Zumba coaching — click the arrow to view any trainer’s photo.</p></div><div className="coach-grid">{coaches.map((coach) => (
        <article className="coach-card" key={coach.no}>
          <button
            type="button"
            className="coach-image coach-image-trigger"
            onClick={() => setSelectedTrainer(coach)}
            aria-label={`Open ${coach.name}'s photo`}
          >
            <img src={coach.image} alt={`${coach.name}, ${coach.role.toLowerCase()}`} />
            <span>{coach.no}</span>
          </button>
          <div className="coach-info">
            <div>
              <h3>{coach.name}</h3>
              <p>{coach.role}</p>
              <a className="coach-phone" href={`tel:${coach.tel}`} aria-label={`Call ${coach.name} at ${coach.phone}`}>
                <Phone size={11} /> {coach.phone}
              </a>
            </div>
            <button
              type="button"
              className="coach-arrow-button"
              onClick={() => setSelectedTrainer(coach)}
              aria-label={`View photo and details for ${coach.name}`}
            >
              <ArrowUpRight size={18} />
            </button>
          </div>
        </article>
      ))}</div></section>

      {selectedTrainer && (
        <div
          className="coach-lightbox"
          role="dialog"
          aria-modal="true"
          aria-labelledby="coach-lightbox-title"
          onClick={() => setSelectedTrainer(null)}
        >
          <div className="coach-lightbox-card" onClick={(event) => event.stopPropagation()}>
            <div className="coach-lightbox-media">
              <img src={selectedTrainer.image} alt={`${selectedTrainer.name}, ${selectedTrainer.role.toLowerCase()}`} />
              <span className="coach-lightbox-no">{selectedTrainer.no}</span>
            </div>
            <div className="coach-lightbox-details">
              <div>
                <p className="coach-lightbox-role">{selectedTrainer.role}</p>
                <h3 id="coach-lightbox-title">{selectedTrainer.name}</h3>
                <a className="coach-lightbox-phone" href={`tel:${selectedTrainer.tel}`}>
                  <Phone size={14} /> {selectedTrainer.phone}
                </a>
              </div>
              <button
                type="button"
                className="coach-lightbox-close"
                onClick={() => setSelectedTrainer(null)}
                aria-label="Close trainer photo"
              >
                <ArrowLeft size={16} />
                <span>CLOSE</span>
              </button>
            </div>
          </div>
        </div>
      )}

      <section className="results-band"><div><Eyebrow>04 / PROGRESS, YOUR WAY</Eyebrow><h2>SMALL STEPS.<br /><em>REAL STRENGTH.</em></h2></div><div className="results-note"><p>Consistency beats perfection. Our coaches help you set goals that matter to you, celebrate each milestone and keep building.</p><a className="button button-dark" href="#contact">TALK TO A COACH <ArrowRight size={15} /></a></div></section>

      <section className="quiet-section" style={{ backgroundImage: `linear-gradient(90deg, rgba(15,16,15,.92), rgba(15,16,15,.68) 47%, rgba(15,16,15,.18)), url('${photos.hero}')` }}><Eyebrow>05 / YOUR SPACE</Eyebrow><h2>A ROOM TO<br />FOCUS. <em>A TEAM<br />IN YOUR CORNER.</em></h2><p>Come as you are. Find your rhythm. Leave a little stronger.</p><a className="text-link" href="/club-life">TAKE A LOOK AROUND <ArrowUpRight size={14} /></a></section>

      <section id="membership" className="section membership-section"><div className="section-top"><Eyebrow>06 / MEMBERSHIP &amp; FEES</Eyebrow><span className="section-index">TRANSPARENT PRICING</span></div><div className="section-heading"><h2>CHOOSE YOUR<br /><em>MEMBERSHIP PLAN.</em></h2><p>Flexible monthly, quarterly, half-yearly and annual plans for boys and girls.</p></div><div className="fees-grid">{feePlans.map((group) => <article className={group.featured ? 'fee-card featured' : 'fee-card'} key={group.name}><span className="tier-kicker">{group.kicker}</span><h3>{group.name}</h3><p className="fee-subtitle">{group.subtitle}</p><ul className="fee-list">{group.plans.map((plan) => <li className={plan.best ? 'fee-row best' : 'fee-row'} key={plan.duration}><span>{plan.duration}{plan.best && <em>BEST VALUE</em>}</span><strong>{plan.price}</strong></li>)}</ul><a className={group.featured ? 'button button-orange' : 'button button-outline'} href="#contact">ENQUIRE NOW <ArrowRight size={15} /></a></article>)}</div><p className="membership-footnote">Ask at the desk for Personal Training (P.T) and Zumba batch details.</p></section>

      <section id="visit" className="visit-section"><div><Eyebrow>07 / FIND THE CLUB</Eyebrow><h2>YOUR LOCAL<br /><em>TRAINING FLOOR.</em></h2><p>Venkateshwara Health &amp; Fitness Club<br />Ichalkaranji, Maharashtra, India</p><div className="gym-hours"><span className="gym-hours-heading">GYM OPEN &amp; CLOSE TIME</span><div className="gym-hours-grid">{gymHours.map((slot) => <div className="gym-hours-row" key={slot.label}><span>{slot.label}</span><strong>{slot.time}</strong></div>)}</div></div><a className="inline-link" href="https://www.google.com/maps/search/?api=1&query=Venkateshwara+Health+Fitness+Club+Ichalkaranji" target="_blank" rel="noreferrer">GET DIRECTIONS <MoveUpRight size={15} /></a></div><div className="visit-image"><img src={photos.location} alt="Training floor at Venkateshwara Health & Fitness Club"/><span>ICHALKARANJI<br />MAHARASHTRA</span></div></section>

      <section id="contact" className="contact-section"><div className="contact-copy"><Eyebrow>08 / SAY HELLO</Eyebrow><h2>YOUR STRONGER<br />YEARS START <em>HERE.</em></h2><p>Tell us what you’re working towards. We’ll help you find a good first step.</p><a className="contact-direct" href="https://wa.me/918421109812?text=Hi%2C%20I%27d%20like%20to%20know%20more%20about%20Venkateshwara%20Health%20%26%20Fitness%20Club." target="_blank" rel="noreferrer"><span className="whatsapp-mark"><WhatsAppIcon /></span><span><small>PREFER A QUICK CHAT?</small><strong>MESSAGE US ON WHATSAPP</strong></span><ArrowUpRight size={18} /></a><div className="contact-email"><span>PHONE</span><a href="tel:+918421109812">+91 84211 09812</a></div><div className="contact-email"><span>EMAIL</span><a href="mailto:shivprasadsatpute8888@gmail.com">shivprasadsatpute8888@gmail.com</a></div><div className="contact-email"><span>TIMINGS</span><p className="contact-hours-inline">Morning: 5:00 AM – 12:00 PM<br />Evening: 5:00 PM – 10:30 PM</p></div></div>
        <form className="contact-form" onSubmit={handleContact}>
          <div className="form-heading"><span>ENQUIRY FORM</span><span>WE’LL BE IN TOUCH</span></div>
          <div className="form-field">
            <label htmlFor="name">YOUR NAME</label>
            <input id="name" name="name" required maxLength={100} autoComplete="name" placeholder="How should we address you?" />
          </div>
          <div className="form-two">
            <div className="form-field">
              <label htmlFor="email">EMAIL ADDRESS</label>
              <input id="email" name="email" type="email" required maxLength={254} autoComplete="email" placeholder="you@example.com" />
            </div>
            <div className="form-field">
              <label htmlFor="phone">PHONE NUMBER</label>
              <input id="phone" name="phone" type="tel" maxLength={30} autoComplete="tel" placeholder="Your number" />
            </div>
          </div>
          <div className="form-field">
            <label htmlFor="interest">I’M INTERESTED IN</label>
            <select id="interest" name="interest" defaultValue="">
              <option value="" disabled>Choose an option</option>
              <option>Gym membership</option>
              <option>Personal training</option>
              <option>Group workouts</option>
              <option>First visit</option>
              <option>Something else</option>
            </select>
          </div>
          <div className="form-field form-field-grow">
            <label htmlFor="message">A LITTLE ABOUT YOUR GOALS</label>
            <textarea id="message" name="message" rows={5} maxLength={1500} placeholder="Tell us what you’re looking for..." />
          </div>
          <div className="form-footer">
            <button className="button button-orange submit-button" type="submit" disabled={submissionState === 'sending'}>
              {submissionState === 'sending' ? 'SENDING…' : 'SEND ENQUIRY'} <ArrowRight size={16} />
            </button>
            <p className="form-note" aria-live="polite">{submissionMessage || 'Your enquiry will be sent directly to the club.'}</p>
          </div>
        </form>
      </section>

      <footer className="site-footer"><a className="brand footer-brand" href="#home"><img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-5nRiX0yYFKEHwGWgR2plhstD3dcHDu.png" alt="Venkateshwara Health and Fitness Club emblem"/><span><strong>VENKATESHWARA</strong><small>HEALTH & FITNESS CLUB · ICHALKARANJI</small></span></a><div className="footer-links"><a href="#programs">PROGRAMS</a><a href="#coaches">COACHES</a><a href="#membership">MEMBERSHIP</a><a href="#contact">CONTACT</a><a href="/club-life">CLUB LIFE</a></div><a className="social-link" href="https://www.instagram.com/" aria-label="Instagram" target="_blank" rel="noreferrer"><Dumbbell size={17}/></a><div className="footer-bottom"><span>© {new Date().getFullYear()} VENKATESHWARA HEALTH & FITNESS CLUB</span><span>ICHALKARANJI · MAHARASHTRA</span><a href="tel:+918421109812"><Phone size={13}/> +91 84211 09812</a></div></footer>
      <a className="whatsapp-float" href="https://wa.me/918421109812?text=Hi%2C%20I%27d%20like%20to%20know%20more%20about%20Venkateshwara%20Health%20%26%20Fitness%20Club." target="_blank" rel="noreferrer" aria-label="Message Venkateshwara Fitness Club on WhatsApp"><span className="whatsapp-mark"><WhatsAppIcon /></span><span>CHAT WITH US</span></a>
    </main>
  )
}
