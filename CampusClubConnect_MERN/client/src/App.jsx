import { useEffect, useMemo, useState } from 'react';
import { Link, Route, Routes, useNavigate, useParams } from 'react-router-dom';
import { getClubs, getEvents, createEvent, sendCollaboration } from './api.js';

const categories = ['All','Technical','Cultural','Sports','Literary','Photography','Music','Drama & Dance','Social Service','Entrepreneurship','Other'];
const initials = name => name.split(' ').slice(0,2).map(x => x[0]).join('').toUpperCase();
function Header(){ return <header className="topbar"><Link className="brand" to="/"><span className="brandmark">C</span> CampusClub <b>Connect</b></Link><nav><a href="/#clubs">Explore clubs</a><a href="/#events">Events</a><Link className="navbutton" to="/events/new">+ Post event</Link></nav></header>; }

function Home(){
 const [clubs,setClubs]=useState([]), [events,setEvents]=useState([]), [category,setCategory]=useState('All'), [search,setSearch]=useState(''), [error,setError]=useState('');
useEffect(() => {
  Promise.all([getClubs(), getEvents()])
    .then(([c, e]) => {
      console.log("Clubs API response:", c);
      console.log("Events API response:", e);

      setClubs(Array.isArray(c) ? c : c.clubs || c.data || []);
      setEvents(Array.isArray(e) ? e : e.events || e.data || []);
    })
    .catch(e => setError(e.message));
}, []);
 const filtered=useMemo(()=>clubs.filter(c=>(category==='All'||c.category===category)&&`${c.name} ${c.college} ${c.category}`.toLowerCase().includes(search.toLowerCase())),[clubs,category,search]);
 return <><section className="hero"><div className="hero-content"><div className="eyebrow"><span className="pulse"></span> ONE CAMPUS. MANY POSSIBILITIES.</div><h1>Find your people.<br/><span>Build something together.</span></h1><p>Discover student clubs across colleges, co-host events, and turn campus ideas into shared experiences.</p><div className="hero-actions"><a className="primary" href="#clubs">Explore clubs <span>↘</span></a><Link className="secondary" to="/events/new">Create an event</Link></div><div className="hero-stats"><div><strong>{clubs.length}+</strong><small>clubs listed</small></div><div><strong>{events.length}+</strong><small>upcoming events</small></div><div><strong>∞</strong><small>ways to collaborate</small></div></div></div><div className="hero-art"><div className="orbit orbit1"></div><div className="orbit orbit2"></div><div className="orbit orbit3"></div><div className="floating-card card-a"><span>⚡</span><div><b>Hack together</b><small>Tech × Design</small></div></div><div className="floating-card card-b"><span>🎨</span><div><b>Create together</b><small>Art × Culture</small></div></div><div className="floating-card card-c"><span>🌱</span><div><b>Make an impact</b><small>Clubs × Community</small></div></div><div className="center-logo">CC<span>+</span></div></div></section>
 <section className="section" id="clubs"><div className="section-heading"><div><div className="eyebrow">THE CLUB NETWORK</div><h2>Explore student communities</h2><p>Find a club that matches your passion—or a partner for your next big idea.</p></div><span className="count-pill">{filtered.length} clubs</span></div>
 <div className="filters"><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search clubs, colleges, interests..." aria-label="Search clubs"/><select value={category} onChange={e=>setCategory(e.target.value)} aria-label="Filter by category">{categories.map(c=><option key={c}>{c}</option>)}</select></div>
 {error&&<div className="error">{error}. Start the backend and MongoDB, then refresh.</div>}
 <div className="club-grid">{filtered.map((club,i)=><article className="club-card" key={club._id}><div className={`club-avatar tone${i%5}`}>{initials(club.name)}</div><div className="club-meta"><span className="tag">{club.category}</span><span className="members">{club.members} members</span></div><h3>{club.name}</h3><div className="college">⌁ {club.college}</div><p>{club.description}</p><div className="tags">{club.tags?.slice(0,3).map(t=><span key={t}>#{t}</span>)}</div><Link className="text-link" to={`/clubs/${club._id}`}>View club <span>↗</span></Link></article>)}</div>
 {filtered.length===0&&!error&&<div className="empty">No clubs match that search yet.</div>}</section>
 <section className="section events-section" id="events"><div className="section-heading"><div><div className="eyebrow">WHAT'S HAPPENING</div><h2>Upcoming campus events</h2><p>Make your next campus memory with students from across colleges.</p></div><Link className="text-link" to="/events/new">Post an event ↗</Link></div><div className="event-list">{events.map(event=><article className="event-row" key={event._id}><div className="datebox"><strong>{new Date(event.date).getDate()}</strong><small>{new Date(event.date).toLocaleString('en',{month:'short'}).toUpperCase()}</small></div><div className="event-info"><span className="tag">{event.category}</span><h3>{event.title}</h3><p>{event.hostClub} · {event.college}</p></div><div className="event-venue">⌖ {event.venue}</div><a className="event-email" href={`mailto:${event.contactEmail}`}>Contact host ↗</a></article>)}</div></section>
 <footer><div className="brand"><span className="brandmark">C</span> CampusClub <b>Connect</b></div><span>Student clubs, connected beyond campus borders.</span><small>Built for collaboration ✦</small></footer></>;
}

function ClubDetail(){
 const {id}=useParams(), [clubs,setClubs]=useState([]), [sent,setSent]=useState(false), [error,setError]=useState(''), [form,setForm]=useState({fromClub:'',fromCollege:'',message:'',contactEmail:''});
 useEffect(()=>{getClubs().then(setClubs).catch(e=>setError(e.message));},[]);
 const club=clubs.find(c=>c._id===id);
 const change=e=>setForm({...form,[e.target.name]:e.target.value});
 const submit=async e=>{e.preventDefault();try{await sendCollaboration({...form,toClub:club.name});setSent(true);}catch(e){setError(e.message);}};
 if(!club)return <main className="form-page"><p>Loading club details…</p></main>;
 return <main className="form-page"><Link className="back-link" to="/">← Back to clubs</Link><div className="form-card detail-card"><div className="club-avatar tone2 large">{initials(club.name)}</div><span className="tag">{club.category}</span><h1>{club.name}</h1><p className="college">{club.college}</p><p>{club.description}</p><p className="muted">Contact: {club.email}</p><hr/><h2>Collaborate with this club</h2>{sent?<div className="success">Collaboration request submitted! The club can follow up by email.</div>:<form onSubmit={submit}><label>Your club name<input name="fromClub" value={form.fromClub} onChange={change} required/></label><label>Your college<input name="fromCollege" value={form.fromCollege} onChange={change} required/></label><label>Contact email<input type="email" name="contactEmail" value={form.contactEmail} onChange={change} required/></label><label>Collaboration idea<textarea name="message" value={form.message} onChange={change} required minLength="10" placeholder="Tell them what you would like to work on together…"/></label>{error&&<p className="error">{error}</p>}<button className="primary" type="submit">Send collaboration request ↗</button></form>}</div></main>;
}

function NewEvent(){
 const [form,setForm]=useState({title:'',description:'',date:'',venue:'',college:'',hostClub:'',category:'Technical',contactEmail:''}),[message,setMessage]=useState(''),[error,setError]=useState('');
 const change=e=>setForm({...form,[e.target.name]:e.target.value});
 const submit=async e=>{e.preventDefault();try{await createEvent(form);setMessage('Event posted successfully!');setForm({...form,title:'',description:'',date:'',venue:'',college:'',hostClub:'',contactEmail:''});}catch(e){setError(e.message);}};
 return <main className="form-page"><Link className="back-link" to="/">← Back to home</Link><div className="form-card"><div className="eyebrow">SHARE YOUR NEXT BIG THING</div><h1>Post a campus event</h1><p className="muted">Invite students and clubs from other colleges to join in.</p><form onSubmit={submit}><label>Event title<input name="title" value={form.title} onChange={change} required/></label><label>Description<textarea name="description" value={form.description} onChange={change} required minLength="10"/></label><div className="two-col"><label>Date & time<input type="datetime-local" name="date" value={form.date} onChange={change} required/></label><label>Category<select name="category" value={form.category} onChange={change}>{categories.filter(c=>c!=='All').map(c=><option key={c}>{c}</option>)}</select></label></div><label>Venue<input name="venue" value={form.venue} onChange={change} required/></label><div className="two-col"><label>College<input name="college" value={form.college} onChange={change} required/></label><label>Host club<input name="hostClub" value={form.hostClub} onChange={change} required/></label></div><label>Contact email<input type="email" name="contactEmail" value={form.contactEmail} onChange={change} required/></label>{message&&<p className="success">{message}</p>}{error&&<p className="error">{error}</p>}<button className="primary" type="submit">Publish event ↗</button></form></div></main>;
}

export default function App(){return <><Header/><Routes><Route path="/" element={<Home/>}/><Route path="/clubs/:id" element={<ClubDetail/>}/><Route path="/events/new" element={<NewEvent/>}/><Route path="*" element={<main className="form-page"><h1>Page not found</h1><Link to="/">Return home</Link></main>}/></Routes></>;}
