import { useEffect, useState, type FormEvent, type ChangeEvent } from 'react'
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { ArrowRight, BookOpen, Brain, CalendarDays, ChevronRight, HeartHandshake, Menu, Phone, Palette, Play, ShieldCheck, Sparkles, Star, Users, X } from 'lucide-react'
import './site.css'
import './mpesa.css'

const PHONE = ['0725963797', '0734478552', '0741846527']
const WHATSAPP = 'https://wa.me/254725963797?text=Hello%20Little%20Stars%20Academy%2C%20I%20would%20like%20to%20enquire%20about%20admission.'

const img = {
  hero: '/images/school-photos/photos/school-photo-1.jpg',
  classroom: '/images/school-photos/photos/school-photo-2.jpg',
  teacher: '/images/school-photos/photos/school-photo-3.jpg',
  reading: '/images/school-photos/photos/school-photo-4.jpg',
  play: '/images/school-photos/photos/school-photo-5.jpg',
  art: '/images/school-photos/photos/school-photo-6.jpg',
  music: '/images/school-photos/photos/school-photo-1.jpg',
  robotics: '/images/school-photos/photos/school-photo-2.jpg',
  uniform: '/images/school-photos/photos/school-photo-3.jpg',
}

function Logo() {
  return <Link className="brand" to="/" aria-label="Little Stars Academy home"><span className="brand-mark"><Star fill="currentColor" size={22}/></span><span><b>Little Stars</b><small>ACADEMY</small></span></Link>
}

function Header() {
  const [open,setOpen]=useState(false)
  const location=useLocation()
  useEffect(()=>setOpen(false),[location.pathname])
  const links=[['/','Home'],['/about','About Us'],['/academics','Academics'],['/school-life','School Life'],['/admissions','Admissions'],['/gallery','Gallery'],['/contact','Contact Us']]
  return <><div className="topbar"><div className="container topbar-inner"><span>Preschool admissions for January 2027 are open</span><div>{PHONE.map(p=><a key={p} href={`tel:+254${p.substring(1)}`}><Phone size={13}/>{p}</a>)}</div></div></div><header className="header"><div className="container nav"><Logo/><button className="menu-btn" onClick={()=>setOpen(!open)} aria-label="Toggle navigation">{open?<X/>:<Menu/>}</button><nav className={open?'nav-links open':'nav-links'}>{links.map(([to,label])=><NavLink key={to} to={to} end={to==='/'}>{label}</NavLink>)}</nav><Link className="btn btn-yellow nav-enrol" to="/admissions">Enrol Now <ArrowRight size={16}/></Link></div></header></>
}

function Footer(){return <footer><div className="container footer-grid"><div><Logo/><p className="footer-slogan">Where Little Minds Shine Bright!</p><p>Play. Learn. Grow.</p></div><div><h3>Explore</h3><Link to="/about">About Us</Link><Link to="/academics">Academics</Link><Link to="/school-life">School Life</Link><Link to="/gallery">Gallery</Link></div><div><h3>Classes</h3><Link to="/academics">Playgroup</Link><Link to="/academics">Pre-Primary 1</Link><Link to="/academics">Pre-Primary 2</Link></div><div><h3>Visit & enquire</h3><p>Engineer Town,<br/>opposite Elite Medical Centre, Kenya</p>{PHONE.map(p=> <a key={p} href={`tel:+254${p.substring(1)}`}><Phone size={14}/> {p}</a>)}<a className="whatsapp" href={WHATSAPP} target="_blank" rel="noreferrer">WhatsApp Enquiry</a></div></div><div className="container copyright"><span>© 2026 Little Stars Academy. All rights reserved.</span><span>Little Stars, Big Futures.</span></div></footer>}

function PageHero({title,eyebrow,image}:{title:string;eyebrow:string;image:string}){return <section className="page-hero" style={{backgroundImage:`linear-gradient(90deg, rgba(69,32,128,.92), rgba(69,32,128,.45)), url(${image})`}}><div className="container"><span>{eyebrow}</span><h1>{title}</h1></div></section>}

function Cta(){return <section className="cta-section"><div className="container cta"><div><span>January 2027 intake</span><h2>Give your little star a bright beginning</h2></div><Link className="btn btn-yellow" to="/admissions">Enquire About Admission <ArrowRight size={18}/></Link></div></section>}

function Home(){
 const why=[['Child-centred learning',BookOpen],['Caring environment',HeartHandshake],['Learning through play',Play],['Creativity & innovation',Palette],['AI & robotics exposure',Brain],['Child safety & wellbeing',ShieldCheck]]
 const classes=[['Playgroup','A joyful first step into learning through sensory play, exploration and nurturing routines.'],['Pre-Primary 1','Building confidence through stories, early literacy, numeracy, creativity and social interaction.'],['Pre-Primary 2','Strengthening foundational skills and independent thinking as children prepare for their next journey.']]
 return <><section className="hero-section" style={{backgroundImage:`linear-gradient(90deg, rgba(69,32,128,.92) 0%, rgba(69,32,128,.72) 48%, rgba(69,32,128,.12) 100%), url(${img.hero})`}}><div className="container hero-content"><span className="eyebrow"><Sparkles size={16}/> Welcome to Little Stars Academy</span><h1>Where Little Minds <em>Shine Bright!</em></h1><p>At Little Stars Academy, we nurture curious minds, inspire creativity and build strong foundations for a brighter future.</p><div className="hero-actions"><Link className="btn btn-yellow" to="/about">Explore Our School <ArrowRight size={17}/></Link><Link className="btn btn-outline" to="/admissions">Enquire About Admission</Link></div></div></section>
 <section className="section"><div className="container welcome-grid"><div className="welcome-image"><img src={img.classroom} alt="Children participating in an engaging Little Stars Academy activity" loading="lazy" decoding="async"/><span className="image-badge"><Star fill="currentColor"/> Small Steps... Big Dreams!</span></div><div><span className="section-kicker">A bright start</span><h2>Welcome to Little Stars Academy</h2><p>We provide a nurturing, joyful and stimulating environment where every child is encouraged to discover, explore, learn and grow at their own pace.</p><p>Through caring relationships and purposeful experiences, we help little learners develop confidence, curiosity and a lifelong love of learning.</p><Link className="text-link" to="/about">Discover our approach <ChevronRight size={18}/></Link></div></div></section>
 <section className="section lavender"><div className="container"><div className="section-heading"><span className="section-kicker">Why families choose us</span><h2>Why Choose Little Stars Academy?</h2></div><div className="why-grid">{why.map(([title,Icon]:any)=><article className="why-card" key={title}><span className="icon-box"><Icon size={25}/></span><h3>{title}</h3></article>)}</div></div></section>
 <section className="section"><div className="container"><div className="section-heading"><span className="section-kicker">Our classes</span><h2>Every stage, thoughtfully supported</h2></div><div className="class-grid">{classes.map(([title,copy],i)=><article className="class-card" key={title}><div className={`class-art art-${i}`}><span>{i+1}</span></div><div><h3>{title}</h3><p>{copy}</p><Link to="/academics" className="text-link">View programme <ChevronRight size={16}/></Link></div></article>)}</div></div></section>
 <section className="section life-preview"><div className="container"><div className="section-heading"><span className="section-kicker">Beyond the classroom</span><h2>Learning Beyond the Classroom</h2></div><div className="life-grid"><article><img src={img.play} alt="Children enjoying supervised outdoor play"/><h3>Outdoor play & sports</h3></article><article><img src={img.art} alt="Preschool children creating art"/><h3>Creative arts</h3></article><article><img src={img.music} alt="Children taking part in music and movement"/><h3>Music & movement</h3></article><article><img src={img.robotics} alt="Children exploring supervised technology and robotics learning"/><h3>Technology & robotics</h3></article></div></div></section>
 <section className="safety-section"><div className="container safety-grid"><div className="safety-copy"><span><ShieldCheck/> Child safety & wellbeing</span><h2>Your Child's Safety Comes First.</h2><p>We create a safe, welcoming and supportive learning environment where responsible supervision, positive relationships and child wellbeing remain at the heart of every day.</p><ul><li>Clean and welcoming spaces</li><li>Caring teacher–child relationships</li><li>Supportive, nurturing routines</li></ul></div><img src={img.teacher} alt="Teacher warmly interacting with a young learner"/></div></section>
 <section className="section"><div className="container"><div className="section-heading"><span className="section-kicker">Parent community</span><h2>Stories from our community</h2></div><div className="testimonial-placeholder"><div className="quote">“</div><p><b>Genuine parent feedback will appear here.</b><br/>We look forward to sharing reflections from the Little Stars Academy parent community.</p></div></div></section><Cta/></>
}

function EnquiryForm({compact=false}:{compact?:boolean}){const [sent,setSent]=useState(false);const [values,setValues]=useState({child:'',dob:'',className:'',parent:'',phone:'',email:'',message:''});const update=(e:ChangeEvent<HTMLInputElement|HTMLSelectElement|HTMLTextAreaElement>)=>setValues({...values,[e.target.name]:e.target.value});const submit=(e:FormEvent)=>{e.preventDefault();const text=`Admission enquiry for Little Stars Academy%0AChild: ${values.child}%0ADate of birth: ${values.dob}%0AClass: ${values.className}%0AParent: ${values.parent}%0APhone: ${values.phone}%0AEmail: ${values.email}%0AMessage: ${values.message}`;setSent(true);window.open(`https://wa.me/254725963797?text=${text}`,'_blank','noopener,noreferrer')};return <form className={compact?'form compact':'form'} onSubmit={submit}>{sent&&<div className="form-success" role="status">Thank you. Please complete your enquiry in WhatsApp. This website has not stored your information.</div>}<label>Child's name<input required name="child" value={values.child} onChange={update}/></label><div className="form-row"><label>Date of birth<input required name="dob" type="date" value={values.dob} onChange={update}/></label><label>Class applying for<select required name="className" value={values.className} onChange={update}><option value="">Select a class</option><option>Playgroup</option><option>Pre-Primary 1 (PP1)</option><option>Pre-Primary 2 (PP2)</option></select></label></div><label>Parent/guardian name<input required name="parent" value={values.parent} onChange={update}/></label><div className="form-row"><label>Phone number<input required name="phone" type="tel" value={values.phone} onChange={update}/></label><label>Email address <span>(optional)</span><input name="email" type="email" value={values.email} onChange={update}/></label></div><label>Additional message<textarea name="message" rows={4} value={values.message} onChange={update}/></label><button className="btn btn-purple" type="submit">Send via WhatsApp <ArrowRight size={17}/></button></form>}

function About(){return <><PageHero title="Nurturing curious little minds" eyebrow="About Little Stars Academy" image={img.teacher}/><section className="section"><div className="container two-col"><div><span className="section-kicker">Who we are</span><h2>A caring place for children to flourish</h2><p>Little Stars Academy is a preschool environment where children feel safe, valued and inspired to explore. Our learning experience brings together play, creativity, communication and thoughtful guidance.</p><p>We believe that strong foundations begin with relationships: children learn best when they feel known, supported and encouraged to try.</p></div><div className="approach-card"><h3>Our educational philosophy</h3><p>We nurture the whole child—intellectually, socially, emotionally and physically—through engaging experiences that make learning meaningful and joyful.</p></div></div></section><section className="section lavender"><div className="container"><div className="section-heading"><h2>Our approach</h2></div><div className="pillar-grid"><article><Play/><h3>Learning through play</h3><p>Play, exploration, storytelling and practical activities make learning enjoyable.</p></article><article><Users/><h3>Collaborative learning</h3><p>Children share ideas, work together and build communication skills.</p></article><article><Palette/><h3>Creativity & innovation</h3><p>Art, hands-on projects and imaginative thinking help children express themselves.</p></article><article><Brain/><h3>Future-ready curiosity</h3><p>Age-appropriate technology encourages logical thinking and problem-solving.</p></article></div></div></section><section className="section"><div className="container vision-grid"><article><span>Proposed vision — draft for approval</span><h2>To nurture confident, curious and compassionate learners prepared to embrace a bright future.</h2></article><article><span>Proposed mission — draft for approval</span><h2>To provide a safe, joyful and stimulating early-learning environment where every child can discover their potential.</h2></article></div></section><Cta/></>}

function Academics(){const programmes=[{name:'Playgroup',copy:'A welcoming introduction to nursery routines and discovery-led learning.',list:['Sensory exploration','Music and movement','Language development','Social routines']},{name:'Pre-Primary 1 (PP1)',copy:'A purposeful year focused on confidence, communication and foundational concepts.',list:['Early literacy','Early numeracy','Creative expression','Group experiences']},{name:'Pre-Primary 2 (PP2)',copy:'A playful, structured programme that grows independence and prepares children for the next stage.',list:['Foundational reading','Problem-solving','Communication','Hands-on discovery']}];return <><PageHero title="Strong foundations, joyful learning" eyebrow="Academics" image={img.reading}/><section className="section"><div className="container"><div className="section-heading"><span className="section-kicker">Our programmes</span><h2>Learning for every little stage</h2></div><div className="programme-grid">{programmes.map((p,i)=><article key={p.name}><div className="programme-number">0{i+1}</div><h3>{p.name}</h3><p>{p.copy}</p><ul>{p.list.map(x=><li key={x}><Check/> {x}</li>)}</ul></article>)}</div></div></section><section className="section lavender"><div className="container innovation"><img src={img.robotics} alt="Age-appropriate supervised robotics learning activity"/><div><span className="section-kicker">Preparing little innovators for tomorrow</span><h2>Technology, AI & robotics through play</h2><p>Children are introduced to simple, engaging technology and robotics experiences under responsible supervision. Activities encourage curiosity, sequencing, teamwork and problem-solving—never advanced professional programming.</p><Link className="btn btn-purple" to="/admissions">Ask about our learning approach <ArrowRight size={17}/></Link></div></div></section><Cta/></>}

function Check(){return <span className="check">✓</span>}

function SchoolLife(){const items=[['Classroom learning',img.classroom,'Purposeful activities invite children to question, discover and practise new skills.'],['Playground activities',img.play,'Outdoor play supports movement, confidence and friendships.'],['Teachers and children',img.teacher,'Warm guidance helps every child feel seen and supported.'],['Group learning',img.music,'Working together builds communication and cooperation.'],['Arts and creativity',img.art,'Painting and making help children express ideas with imagination.'],['Music and movement',img.music,'Rhythm, dance and song develop joy, coordination and listening.'],['Outdoor activities',img.hero,'Fresh-air exploration encourages curiosity and physical wellbeing.'],['AI and robotics learning',img.robotics,'Simple supervised tools encourage hands-on thinking and teamwork.']];return <><PageHero title="A day full of discovery" eyebrow="School Life" image={img.classroom}/><section className="section"><div className="container life-page-grid">{items.map(([title,image,copy])=><article key={title as string}><img src={image as string} alt={title as string}/><div><h3>{title}</h3><p>{copy}</p></div></article>)}</div></section><Cta/></>}

function MpesaPayment(){
 const [phone,setPhone]=useState('')
 const [amount,setAmount]=useState('')
 const [checkoutId,setCheckoutId]=useState<string|null>(null)
 const [status,setStatus]=useState('')
 const [loading,setLoading]=useState(false)

 useEffect(()=>{
  if(!checkoutId) return
  let attempts=0
  const timer=window.setInterval(async()=>{
   attempts+=1
   try{
    const response=await fetch(`/api/mpesa/status/${encodeURIComponent(checkoutId)}`)
    const data=await response.json()
    if(data.status==='successful'){
     setStatus(`Payment successful${data.receipt ? `. Receipt: ${data.receipt}` : '.'}`)
     setCheckoutId(null)
     window.clearInterval(timer)
    }else if(data.status==='failed'){
     setStatus(data.message || 'The M-Pesa payment was not completed.')
     setCheckoutId(null)
     window.clearInterval(timer)
    }else if(attempts>=24){
     setStatus('Payment is still pending. Check your M-Pesa messages and wait for confirmation.')
     setCheckoutId(null)
     window.clearInterval(timer)
    }
   }catch{
    if(attempts>=24) setCheckoutId(null)
   }
  },5000)
  return()=>window.clearInterval(timer)
 },[checkoutId])

 const submit=async(e:FormEvent)=>{
  e.preventDefault()
  setLoading(true)
  setStatus('')
  try{
   const response=await fetch('/api/mpesa/stkpush',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({phone,amount,accountReference:'LittleStars'})})
   const data=await response.json()
   if(!response.ok) throw new Error(data.message || 'Unable to start payment.')
   setCheckoutId(data.checkoutRequestId)
   setStatus(data.message || 'Check your phone and enter your M-Pesa PIN.')
  }catch(error){
   setStatus(error instanceof Error ? error.message : 'Unable to start M-Pesa payment.')
  }finally{setLoading(false)}
 }

 return <section className="mpesa-card" aria-labelledby="mpesa-title">
  <span className="mpesa-logo">M-PESA</span>
  <h3 id="mpesa-title">Pay a school fee deposit</h3>
  <p>Enter the amount and the M-Pesa number that should receive the payment prompt.</p>
  <form className="mpesa-form" onSubmit={submit}>
   <label>Amount (KES)<input required min="1" step="1" type="number" inputMode="numeric" value={amount} onChange={e=>setAmount(e.target.value)} placeholder="Enter amount"/></label>
   <label>M-Pesa phone number<input required type="tel" value={phone} onChange={e=>setPhone(e.target.value)} placeholder="07xx xxx xxx"/></label>
   <button className="btn mpesa-button" type="submit" disabled={loading||!!checkoutId}>{loading?'Sending prompt...':'Send M-Pesa prompt'}</button>
  </form>
  {status&&<div className="mpesa-status" role="status">{status}</div>}
 </section>
}

function Admissions(){return <><PageHero title="January 2027 intake now open" eyebrow="Admissions" image={img.hero}/><section className="section"><div className="container admissions-grid"><div className="admission-copy"><span className="section-kicker">Start a bright journey</span><h2>We would love to welcome your family</h2><p>Choose from Playgroup, Pre-Primary 1 or Pre-Primary 2 and arrange a school visit to experience the Little Stars environment.</p><div className="open-card"><CalendarDays/><div><b>January 2027 intake</b><span>Admissions enquiries are now open</span></div></div><div className="visit-box"><h3>Arrange a school visit</h3><p>Engineer Town, opposite Elite Medical Centre, Kenya</p><a className="text-link" href={WHATSAPP} target="_blank" rel="noreferrer">Enquire about an open day <ChevronRight size={18}/></a></div></div><div><EnquiryForm/><MpesaPayment/></div></div></section></>}

function Gallery(){
 const [selected,setSelected]=useState<string|null>(null)
 const photos=[['Classrooms',img.classroom],['Playground',img.play],['Learning activities',img.reading],['Teachers and children',img.teacher],['Creative activities',img.art],['AI and robotics',img.robotics],['School uniform',img.uniform],['Outdoor learning',img.hero],['Music and movement',img.music]]
 return <><PageHero title="A glimpse of life at Little Stars" eyebrow="Gallery" image={img.art}/><section className="section"><div className="container"><div className="gallery-grid">{photos.map(([category,src])=> <button key={category} onClick={()=>setSelected(src)}><img src={src} alt={`${category} at Little Stars Academy`} loading="lazy"/><span>{category}</span></button>)}</div></div></section>{selected&&<div className="lightbox" role="dialog" aria-modal="true" onClick={()=>setSelected(null)}><button aria-label="Close image" onClick={()=>setSelected(null)}><X/></button><img src={selected} alt="Gallery preview" onClick={e=>e.stopPropagation()}/></div>}</>
}

function Contact(){return <><PageHero title="Let’s talk about your little star" eyebrow="Contact Us" image={img.hero}/><section className="section"><div className="container contact-grid"><div><span className="section-kicker">Get in touch</span><h2>We’re ready to help</h2><div className="contact-cards"><article><strong>Location</strong><p>Engineer Town,<br/>opposite Elite Medical Centre, Kenya</p></article>{PHONE.map(p=><a key={p} href={`tel:+254${p.substring(1)}`}><Phone/> <span><strong>Call us</strong>{p}</span></a>)}<a href={WHATSAPP} target="_blank" rel="noreferrer"><span className="whatsapp-dot">W</span><span><strong>WhatsApp</strong>Start an enquiry</span></a></div><div className="map-placeholder"><b>Map location</b><p>Engineer Town, opposite Elite Medical Centre, Kenya</p><span>Google Maps link to be added with the exact approved location.</span></div></div><div><h3>Send an enquiry</h3><EnquiryForm/></div></div></section></>}

function ScrollTop(){const {pathname}=useLocation();useEffect(()=>{window.scrollTo(0,0)},[pathname]);return null}

export default function App(){return <><ScrollTop/><Header/><main><Routes><Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/academics" element={<Academics/>}/><Route path="/school-life" element={<SchoolLife/>}/><Route path="/admissions" element={<Admissions/>}/><Route path="/gallery" element={<Gallery/>}/><Route path="/contact" element={<Contact/>}/></Routes></main><Footer/><a className="floating-whatsapp" href={WHATSAPP} target="_blank" rel="noreferrer" aria-label="Enquire on WhatsApp">W</a></>}
