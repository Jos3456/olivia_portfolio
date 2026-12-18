import React, { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowDown, ArrowUpRight, Menu, X, Sparkles } from 'lucide-react'
import './index.css'

const classroom = 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1000&q=85'

function Nav() {
  const [menuOpen, setMenuOpen] = useState(false)
  const links = [['About', '#about'], ['Expertise', '#expertise'], ['Journey', '#journey'], ['Projects', '#projects'], ['Contact', '#contact']]
  const closeMenu = () => setMenuOpen(false)

  return <header className="absolute inset-x-0 top-0 z-20 px-5 md:px-12">
    <nav aria-label="Main navigation" className="container-wide flex h-24 items-center justify-between border-b border-white/15">
      <a href="#top" onClick={closeMenu} className="brand-script text-6xl text-[#AEA295] transition-colors hover:text-[#F2EBDD]">Olivia<span className="text-[#a87958]">.</span><br/></a>
      <div className="hidden items-center gap-9 md:flex">
        {links.map(([label, href]) => <a key={label} href={href} className="text-[.68rem] uppercase tracking-[.18em] text-[#c6c0b5] transition hover:text-white">{label}</a>)}
      </div>
      <a href="#contact" className="hidden items-center gap-2 rounded-full bg-[#c86f4c] px-5 py-3 text-[.65rem] uppercase tracking-[.16em] transition hover:bg-[#c6b5a1] hover:text-[#c86f4c] md:flex">Let's connect <ArrowUpRight size={13}/></a>
      <button type="button" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen(open => !open)} className="rounded-full border border-white/20 p-3 text-[#eee9df] transition hover:bg-white/10 md:hidden">
        {menuOpen ? <X size={20}/> : <Menu size={20}/>}
      </button>
    </nav>
    <div id="mobile-navigation" className={`${menuOpen ? 'block' : 'hidden'} border-b border-white/15 bg-[#171a15] px-6 py-5 md:hidden`}>
      <div className="flex flex-col">
        {links.map(([label, href]) => <a key={label} href={href} onClick={closeMenu} className="border-b border-white/10 py-4 text-xs uppercase tracking-[.18em] text-[#d4cec2] transition hover:text-[#c6a78c]">{label}</a>)}
        <a href="#contact" onClick={closeMenu} className="mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-[#c86f4c] px-5 py-3 text-[.65rem] uppercase tracking-[.16em] text-[#171914]">Let's connect <ArrowUpRight size={13}/></a>
      </div>
    </div>
  </header>
}

function Hero() {
  return <section id="top" className="grain relative min-h-[780px] overflow-hidden bg-[#10120f] px-5 pb-20 pt-36 md:min-h-[850px] md:px-12 md:pt-40">
    <div className="container-wide relative grid min-h-[650px] items-center gap-10 md:grid-cols-[1.05fr_.95fr]">
      <div className="relative z-10 max-w-[700px]">
        <div className="eyebrow reveal mb-8 flex items-center gap-3"><span className="h-px w-9 bg-[#a87958]"/> Education · Inclusion · Impact <span className="h-px w-9 bg-[#a87958]"/></div>
        <h1 className="font-display reveal delay-1 text-[clamp(4rem,8.6vw,8.3rem)] leading-[.94] tracking-[-.055em]">Every learner<br/>deserves to <em className="font-normal text-[#b28a6c]">belong.</em></h1>
        <p className="reveal delay-2 mt-8 max-w-[430px] text-sm leading-7 text-[#b6b2a8] md:text-base">I’m Olivia — a Special Needs Education graduate with a passion for inclusive learning, learner development and creating environments where every individual can thrive.</p>
        <div className="reveal delay-2 mt-10 flex flex-wrap items-center gap-6">
          <a href="#about" className="group inline-flex items-center gap-4 rounded-full bg-[#c86f4c] px-6 py-4 text-[.68rem] font-semibold uppercase tracking-[.14em] text-[#171914] transition hover:bg-[#c6b5a1]">Discover my story <ArrowUpRight size={15} className="transition group-hover:translate-x-1 group-hover:-translate-y-1"/></a>
          <a href="#journey" className="text-[.68rem] uppercase tracking-[.15em] text-[#c4beb3] hover:underline hover:text-white">View my journey</a>
        </div>
      </div>
      <div className="relative mx-auto mt-5 w-full max-w-[490px] md:mt-0 md:justify-self-end">
        <div className="absolute -left-8 top-[18%] h-[72%] w-[72%] rounded-full border border-[#a87958]/40"/>
        <div className="arch-frame relative ml-auto h-[510px] w-[82%] bg-[#35382e] md:h-[620px]">
          <img src="/images/portrait1.jpg" alt="Olivia, a Special Needs Education graduate" className="h-full w-full object-cover"/>
        </div>
        <div className="absolute -bottom-5 -left-2 max-w-[220px] border border-white/15 bg-[#1b1e18] p-5 shadow-2xl md:-left-12 md:bottom-8">

          <p className="font-display text-xl leading-snug">“Education should make room for every kind of mind.”</p>
          <p className="mt-3 text-[.58rem] uppercase tracking-[.18em] text-[#a9a397]">Personal motto</p>
        </div>
        <div className="absolute -right-1 top-10 hidden -rotate-90 text-[.58rem] font-bold uppercase tracking-[.28em] text-[#ffffff] md:block">A practice rooted in empathy</div>
      </div>
    </div>
    <div className="container-wide absolute bottom-7 left-1/2 flex -translate-x-1/2 items-center justify-between px-1 text-[.58rem] uppercase tracking-[.2em] text-[#827f75] font-bold">
      <span>Based in Kenya</span><a href="#about" className="flex items-center gap-2 hover:text-white">Scroll to explore <ArrowDown size={13}/></a><span>01 / 04</span>
    </div>
  </section>
}

function About() {
  return <section id="about" className="relative isolate min-h-[680px] overflow-hidden bg-[#10120f] text-[#eee9df]">
    <div
      aria-hidden="true"
      className="absolute inset-0 -z-20 bg-cover bg-center bg-fixed"
      style={{ backgroundImage: `url("${classroom}")` }}
    />
    <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[#10120f]/20" />
    <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-[#10120f]/90 via-[#10120f]/65 to-[#10120f]/80" />
    <div className="container-wide grid min-h-[680px] items-center gap-12 px-5 py-24 md:grid-cols-[.8fr_1.2fr] md:gap-24 md:px-12 md:py-32">
      <div>
        <p className="eyebrow">01 — A little about me</p>
        <h2 className="font-display mt-6 text-5xl leading-[1.08] tracking-[-.04em] md:text-7xl">Learning is<br/><em className="font-normal text-[#c6a78c]">personal.</em></h2>
        <div className="mt-10 h-px w-16 bg-[#a87958]" />
      </div>
      <div className="flex flex-col justify-center">
        <p className="font-display text-2xl leading-relaxed text-[#f1ece3] md:text-[2rem]">   <span className="bg-[#a87958] text-[#e8dfc9] px-2 py-1 box-decoration-clone">
    I believe meaningful education begins when we recognise the individual behind every learning journey.
  </span></p>
        <div className="mt-8 max-w-[590px] space-y-5 text-sm leading-8 text-[#ffffff]">
          <p>My academic background is in Special Needs Education, with a specialisation in Emotional and Behavioural Disorders. I am interested in how thoughtful teaching, appropriate support and inclusive environments can help learners participate, develop and succeed.</p>
          <p>Through teaching practice and school experience, I have developed an interest in individualised learning support, positive behaviour approaches, collaboration with families and the practical work of making education more accessible.</p>
          <p>This portfolio brings together the experiences, skills and ideas that continue to shape my journey in education.</p>
        </div>
        <a href="#journey" className="mt-10 inline-flex w-fit items-center gap-4 border-b border-[#c6a78c] pb-3 text-[.65rem] font-semibold uppercase tracking-[.17em] text-[#eee9df] transition hover:text-[#c6a78c]">Explore my journey <ArrowUpRight size={15}/></a>
      </div>
    </div>
  </section>
}
const expertise = [
  ['01', 'Inclusive education', 'Creating learning environments that recognise diversity and support meaningful participation.'],
  ['02', 'Individualised support', 'Understanding learner needs and contributing to appropriate, responsive learning plans.'],
  ['03', 'Positive behaviour support', 'Using constructive strategies that encourage confidence, engagement and development.'],
  ['04', 'Learning interventions', 'Supporting literacy and learning through approaches responsive to individual strengths and needs.'],
]
function Expertise() {
  return <section id="expertise" className="section-pad bg-[#171a15]">
    <div className="container-wide">
      <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end">
        <div><p className="eyebrow">02 — What I care about</p><h2 className="font-display mt-5 max-w-[650px] text-5xl leading-[1.08] tracking-[-.04em] md:text-7xl">Areas of <em className="font-normal text-[#b28a6c]">focus.</em></h2></div>
        <p className="max-w-[310px] text-sm leading-7 text-[#aaa69a]">The principles and practices that inform my approach to supporting diverse learners.</p>
      </div>
      <div className="mt-16 border-t border-white/15">
        {expertise.map(([number, title, description]) => <article key={number} className="group grid gap-4 border-b border-white/15 py-8 transition md:grid-cols-[80px_1fr_1fr] md:items-center md:py-10">
          <span className="text-xs tracking-[.16em] text-[#a87958]">{number}</span><h3 className="font-display text-3xl transition group-hover:translate-x-2 group-hover:text-[#c6a78c] md:text-4xl">{title}</h3><p className="max-w-[390px] text-sm leading-7 text-[#aaa69a]">{description}</p>
        </article>)}
      </div>
    </div>
  </section>
}

function Journey() {
  // Draft experience details: confirm titles, institutions and exact dates with Olivia before publishing.
  const items = [
    ['2025', 'Teaching Practice', <a href="https://sites.google.com/view/st-georges-comprehensive/?pli=1&authuser=0/" target="_blank" rel="noopener noreferrer">St. George’s Junior School →</a>, 'Developed practical classroom experience and supported learners with diverse educational needs.'],
    ['2024', 'Teaching Experience', <a href="https://www.secondarykenyatta.ac.ke/" target="_blank" rel="noopener noreferrer">Kenyatta Secondary School, Thika →</a>, 'Gained experience in classroom instruction, learner engagement and educational support.'],
    ['2023', 'Professional Attachment', <a href="https://rean-junior-school.edu.ke/" target="_blank" rel="noopener noreferrer">Rean Junior School →</a>, 'An early opportunity to connect academic learning with the realities of school practice.'],
  ]
  return <section id="journey" className="section-pad bg-[#d9d1c4] text-[#20221c]">
    <div className="container-wide grid gap-14 md:grid-cols-[.8fr_1.2fr] md:gap-24">
      <div><p className="eyebrow !text-[#8b684e]">03 — The path so far</p><h2 className="font-display mt-5 text-5xl leading-[1.08] tracking-[-.04em] md:text-7xl">A journey<br/>of <em className="font-normal text-[#96765e]">learning.</em></h2><p className="mt-7 max-w-[320px] text-sm leading-7 text-[#68665d]">Each experience has helped shape my understanding of learners, classrooms and the possibilities of inclusive education.</p></div>
      <div className="border-t border-[#9f9688]">
        {items.map(([year, role, place, detail]) => <article key={`${year}-${role}`} className="grid grid-cols-[65px_1fr] gap-5 border-b border-[#9f9688] py-8 md:grid-cols-[90px_1fr] md:py-10"><span className="pt-1 text-xs tracking-[.14em] text-[#8b684e]">{year}</span><div><h3 className="font-display text-2xl md:text-3xl">{role}</h3><p className="mt-2 text-[.65rem] font-semibold uppercase tracking-[.14em] text-[#7d6049]">{place}</p><p className="mt-4 max-w-[450px] text-sm leading-7 text-[#68665d]">{detail}</p></div></article>)}
      </div>
    </div>
  </section>
}

function Projects() {
  const projects = [
    ['01', 'Individualised Education Plan', 'An anonymised sample showing how learner strengths, needs and support strategies can be organised.'],
    ['02', 'Learning intervention resource', 'A practical example of a literacy or learning-support activity, with its intended outcomes.'],
    ['03', 'Reflective teaching practice', 'A short reflection on adapting instruction and supporting participation in a diverse classroom.'],
  ]

  return <section id="projects" className="section-pad bg-[#eee9df] text-[#20221c]">
    <div className="container-wide">
      <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end">
        <div><p className="eyebrow !text-[#8b684e]">04 — Selected work</p><h2 className="font-display mt-5 text-5xl leading-[1.08] tracking-[-.04em] md:text-7xl">Ideas into <em className="font-normal text-[#96765e]">practice.</em></h2></div>
        <p className="max-w-[340px] text-sm leading-7 text-[#68665d]">A space for selected academic work and practical examples of inclusive education. Samples will be added after they have been reviewed and anonymised.</p>
      </div>
      <div className="mt-14 grid gap-4 md:grid-cols-3">
        {projects.map(([number, title, description]) => <article key={number} className="flex min-h-[270px] flex-col border border-[#b9b0a2] bg-[#e6dfd3] p-7 transition hover:-translate-y-1 hover:bg-[#e1d7c9] md:p-8">
          <span className="text-xs tracking-[.16em] text-[#8b684e]">{number}</span>
          <h3 className="font-display mt-10 text-2xl leading-snug">{title}</h3>
          <p className="mt-4 text-sm leading-7 text-[#68665d]">{description}</p>
          <span className="mt-auto pt-8 text-[.58rem] font-semibold uppercase tracking-[.16em] text-[#8b684e]">Sample to be added</span>
        </article>)}
      </div>
    </div>
  </section>
}

function Community() {
  return <section className="section-pad bg-[#10120f]">
    <div className="container-wide grid items-center gap-12 md:grid-cols-2">
      <div><p className="eyebrow">05 — Beyond the classroom</p><h2 className="font-display mt-5 text-5xl leading-[1.08] tracking-[-.04em] md:text-6xl">Learning through <em className="font-normal text-[#b28a6c]">community.</em></h2><p className="mt-7 max-w-[480px] text-sm leading-8 text-[#aaa69a]">I value opportunities to contribute, learn from others and take part in initiatives that support young people and their communities.</p></div>
      <div className="border border-white/15 bg-[#191c16] p-8 md:p-12"><p className="text-[.62rem] uppercase tracking-[.2em] text-[#b28a6c]">Youth volunteering</p><h3 className="font-display mt-5 text-4xl">Elysium+</h3><p className="mt-4 text-sm leading-7 text-[#aaa69a]">Youth volunteer</p><p className="mt-6 border-t border-white/15 pt-6 text-sm leading-7 text-[#aaa69a]">An opportunity to engage beyond academic settings, contribute to community activities and continue growing through service.</p></div>
    </div>
  </section>
}

function Contact() {
  // Add Olivia's verified professional email here when she provides it.
  const contactEmail = 'chepkemoiolivia67@gmail.com'
  return <footer id="contact" className="bg-[#eee9df] px-5 pt-20 pb-8 text-[#20221c] md:px-12 md:pt-28 md:pb-10">
    <div className="container-wide">
      <p className="eyebrow !text-[#8b684e]">The future starts here</p>
      <div className="mt-6 flex flex-col justify-between gap-10 md:flex-row md:items-end"><h2 className="font-display max-w-[750px] text-6xl leading-[.98] tracking-[-.05em] md:text-8xl">Let's make room<br/>for <em className="font-normal text-[#96765e]">possibility.</em></h2>{contactEmail ? <a href={`mailto:${contactEmail}`} className="group inline-flex w-fit items-center gap-4 border-b border-[#8d6c52] pb-3 text-[.68rem] font-semibold uppercase tracking-[.16em]">Get in touch <ArrowUpRight size={16} className="transition group-hover:translate-x-1 group-hover:-translate-y-1"/></a> : <p className="max-w-[230px] border-b border-[#b9b0a2] pb-3 text-[.68rem] uppercase leading-6 tracking-[.12em] text-[#777368]">Professional contact details coming soon</p>}</div>
      <div className="mt-20 flex flex-col justify-between gap-5 border-t border-[#b9b0a2] pt-7 text-[.6rem] uppercase tracking-[.16em] text-[#777368] md:flex-row"><a href="#top" className="font-display text-xl tracking-[.08em] text-[#20221c]">OLIVIA.</a><span>Special Needs Education · Kenya</span><span>© {new Date().getFullYear()}   Powered by{" "}
  <a href="https://joseph-workbench.netlify.app/#top" target="_blank" rel="noopener noreferrer" className='text-xl'>
    <strong>JW.</strong>
  </a></span></div>
    </div>
  </footer>
}

function App() {
  return <><Nav/><main><Hero/><About/><Expertise/><Journey/><Projects/><Community/></main><Contact/></>
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>)
