import { useState } from 'react'

// Edit your business details here
const SITE = { name: 'Comfort Education Consultancy', phone: '+977-9818059325', whatsapp: '9779818059325', email: 'educomfort05@gmail.com', address: 'New Baneshwor, Nepal' }

const PLACES = {
  Australia: 'Intakes mainly February and July. Popular for IT, nursing, business and hospitality.',
  Japan: 'Intakes often April and October. Language school is a common first step.',
  'South Korea': 'Language and degree programmes, usually starting in spring or autumn.',
  'United Kingdom': 'Main intake in September, with some courses starting in January.',
  Canada: 'Intakes in September and January, with fewer courses in May.',
  'United States': 'Fall is the main intake. Some universities ask for SAT or GRE.'
}
const STEPS = [
  ['Counselling', 'We review your grades, budget and goals.'],
  ['Test preparation', 'IELTS, PTE or Japanese and Korean language classes.'],
  ['Application', 'We help you choose courses and prepare documents.'],
  ['NOC and visa', 'Guidance on the Ministry of Education No Objection Certificate and your visa file.'],
  ['Departure', 'Briefing on travel, housing and part-time work rules.']
]

function Enquiry({ country, setCountry }) {
  function send(e) {
    e.preventDefault()
    const d = Object.fromEntries(new FormData(e.target))
    const text = `Name: ${d.name}\nPhone: ${d.phone}\nCountry: ${d.country}\n${d.message}`
    window.open(`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
  }
  return (
    <form onSubmit={send}>
      <label>Name<input name="name" required maxLength="80" /></label>
      <label>Phone<input name="phone" type="tel" required maxLength="20" /></label>
      <label>Country<select name="country" value={country} onChange={e => setCountry(e.target.value)}>{Object.keys(PLACES).map(c => <option key={c}>{c}</option>)}</select></label>
      <label>Message<textarea name="message" rows="3" maxLength="1000" /></label>
      <button>Continue on WhatsApp</button>
      <p>Or email <a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
    </form>
  )
}

export default function App() {
  const [country, setCountry] = useState('Australia')
  return (<>
    <header><strong>{SITE.name}</strong><nav><a href="#process">How it works</a><a href="#contact">Contact</a></nav></header>
    <section className="hero">
      <div><h1>From Nepal to your campus abroad</h1><p>Honest advice on courses, costs, documents and visas. Pick a destination to start.</p></div>
      <div className="board">
        {Object.keys(PLACES).map(c => <button key={c} aria-pressed={c === country} onClick={() => setCountry(c)}><span>Kathmandu to</span>{c}</button>)}
        <p>{PLACES[country]} <a href="#contact">Ask about {country}</a></p>
      </div>
    </section>
    <section id="process"><h2>How it works</h2><ol>{STEPS.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol></section>
    <section id="contact"><h2>Talk to a counsellor</h2><Enquiry country={country} setCountry={setCountry} /></section>
    <footer>{SITE.name}, {SITE.address}. {SITE.phone}, {SITE.email}</footer>
  </>)
}
