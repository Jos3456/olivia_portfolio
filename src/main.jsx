import React, { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowDown, ArrowUpRight, Menu, X, Linkedin, Mail, MessageCircle, BookOpen, ClipboardList, UsersRound } from 'lucide-react'
import './index.css'

const classroom = 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1000&q=85'

function Nav() {
  const [menuOpen, setMenuOpen] = useState(false)
  const links = [['About', '#about'], ['Expertise', '#expertise'], ['Journey', '#journey'], ['Practice', '#projects'], ['Contact', '#contact']]
  const closeMenu = () => setMenuOpen(false)

  return <header className="absolute inset-x-0 top-0 z-20 px-5 md:px-12">
    <nav aria-label="Main navigation" className="container-wide flex h-24 items-center justify-between border-b border-[#d6d2c7]">
      <a href="#top" onClick={closeMenu} className="brand-mark text-3xl text-[#282a24] transition-colors hover:text-[#987457]">OLIVIA<span className="text-[#a87958]">.</span></a>
      <div className="hidden items-center gap-9 md:flex">
        {links.map(([label, href]) => <a key={label} href={href} className="text-[.68rem] uppercase tracking-[.18em] text-[#696b60] transition hover:text-[#282a24]">{label}</a>)}
      </div>
      <a href="#contact" className="hidden items-center gap-2 rounded-full bg-[#c86f4c] px-5 py-3 text-[.65rem] uppercase tracking-[.16em] text-white! transition hover:bg-[#a87958] hover:!text-white md:flex" style={{ color: "#fff" }}>Let's connect <ArrowUpRight size={13}/></a>
      <button type="button" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen(open => !open)} className="rounded-full border border-[#d6d2c7] p-3 text-[#282a24] transition hover:bg-[#e8e5dc] md:hidden">
        {menuOpen ? <X size={20}/> : <Menu size={20}/>}
      </button>
    </nav>
    <div id="mobile-navigation" className={`${menuOpen ? 'block' : 'hidden'} border-b border-[#d6d2c7] bg-[#eeece4] px-6 py-5 md:hidden`}>
      <div className="flex flex-col">
        {links.map(([label, href]) => <a key={label} href={href} onClick={closeMenu} className="border-b border-[#dedbd1] py-4 text-xs uppercase tracking-[.18em] text-[#696b60] transition hover:text-[#987457]">{label}</a>)}
        <a href="#contact" onClick={closeMenu} className="mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-[#c86f4c] px-5 py-3 text-[.65rem] uppercase tracking-[.16em] text-white">Let's connect <ArrowUpRight size={13}/></a>
      </div>
    </div>
  </header>
}

function Hero() {
  return <section id="top" className="grain relative min-h-[780px] overflow-hidden bg-[#f7f5ef] px-5 pb-20 pt-36 md:min-h-[850px] md:px-12 md:pt-40">
    <div className="container-wide relative grid min-h-[650px] items-center gap-10 md:grid-cols-[1.05fr_.95fr]">
      <div className="relative z-10 max-w-[700px]">
        <div className="eyebrow reveal mb-8 flex items-center gap-3"><span className="h-px w-9 bg-[#a87958]"/> Education · Inclusion · Impact <span className="h-px w-9 bg-[#a87958]"/></div>
        <h1 className="font-display reveal delay-1 text-[clamp(4rem,8.6vw,8.3rem)] leading-[.94] tracking-[-.055em]">Every learner<br/>deserves to <em className="font-normal text-[#987457]">belong.</em></h1>
        <p className="reveal delay-2 mt-8 max-w-[430px] text-sm leading-7 text-[#696b60] md:text-base">I’m Olivia — a Special Needs Education graduate with a passion for <span className='font-bold'>inclusive learning</span>, <span className='font-bold'>learner development</span> and <span className='font-bold'>creating environments</span> where every individual can thrive.</p>
        <div className="reveal delay-2 mt-10 flex flex-wrap items-center gap-6">
          <a href="#about" className="group inline-flex items-center gap-4 rounded-full bg-[#c86f4c] px-6 py-4 text-[.68rem] font-semibold uppercase tracking-[.14em] !text-white transition hover:bg-[#a87958] hover:!text-white" style={{ color: "#fff" }}>Discover my story <ArrowUpRight size={15} className="transition group-hover:translate-x-1 group-hover:-translate-y-1"/></a>
          <a href="#journey" className="text-[.68rem] uppercase tracking-[.15em] text-[#696b60] hover:underline hover:text-[#282a24]">View my journey</a>
        </div>
      </div>
      <div className="relative mx-auto mt-5 w-full max-w-[490px] md:mt-0 md:justify-self-end">
        <div className="absolute -left-8 top-[18%] h-[72%] w-[72%] rounded-full border border-[#a87958]/40"/>
        <div className="arch-frame relative ml-auto h-[510px] w-[82%] bg-[#d8d3c7] md:h-[620px]">
          <img src="/images/portrait1.jpg" alt="Olivia, a Special Needs Education graduate" className="h-full w-full object-cover"/>
        </div>
        <div className="absolute -bottom-5 -left-2 max-w-[220px] border border-[#d6d2c7] bg-[#e8e5dc] p-5 shadow-2xl md:-left-12 md:bottom-8">

          <p className="font-display text-xl leading-snug">“Education should make room for every kind of mind.”</p>
          <p className="mt-3 text-[.58rem] uppercase tracking-[.18em] text-[#737468]">Personal motto</p>
        </div>
        <div className="absolute -right-1 top-10 hidden -rotate-90 text-[.58rem] font-bold uppercase tracking-[.28em] text-[#000000] md:block">A practice rooted in empathy</div>
      </div>
    </div>
    <div className="container-wide absolute bottom-7 left-1/2 flex -translate-x-1/2 items-center justify-between px-1 text-[.58rem] uppercase tracking-[.2em] text-[#827f75] font-bold">
      <span className='ml-1'>Based in Kenya</span><a href="#about" className="flex items-center gap-1 hover:text-[#282a24]">Scroll to explore <ArrowDown size={13}/></a><span></span>
    </div>
  </section>
}

function About() {
  return <section id="about" className="section-divider relative isolate min-h-[680px] overflow-hidden bg-[#f7f5ef] text-[#f7f5ef]">
    <div
      aria-hidden="true"
      className="absolute inset-0 -z-20 bg-cover bg-center"
      style={{ backgroundImage: `url("${classroom}")` }}
    />
    <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[#171a15]/45" />
    <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-[#171a15]/70 via-[#171a15]/55 to-[#171a15]/38" />
    <div className="container-wide grid min-h-[680px] items-center gap-12 px-5 py-24 md:grid-cols-[.8fr_1.2fr] md:gap-24 md:px-12 md:py-32">
      <div>
        <p className="eyebrow !text-[#e0c4a8]">01 — A little about me</p>
        <h2 className="font-display mt-6 text-5xl leading-[1.08] tracking-[-.04em] md:text-7xl">Learning is<br/><em className="font-normal text-[#e0c4a8]">personal.</em></h2>
        <div className="mt-10 h-px w-16 bg-[#d0ad8c]" />
      </div>
      <div className="flex flex-col justify-center">
        <p className="font-display text-2xl leading-relaxed text-[#f7f5ef] md:text-[2rem]">   <span className="bg-[#a87958] text-[#e8dfc9] px-2 py-1 box-decoration-clone">
    I believe meaningful education begins when we recognise the individual behind every learning journey.
  </span></p>
        <div className="mt-8 max-w-[590px] space-y-5 text-sm leading-8 text-[#eee9df]">
          <p>I hold a Bachelor of Education in Special Needs Education from Mount Kenya University, graduating with Second Class Honours (Upper Division). I intend to specialise further in Emotional and Behavioural Disorders, and I am interested in how thoughtful teaching, appropriate support and inclusive environments can help learners participate, develop and succeed.</p>
          <p>Through teaching practice and school experience, I have developed an interest in individualised learning support, positive behaviour approaches, collaboration with families and the practical work of making education more accessible.</p>
          <p>This portfolio brings together the experiences, skills and ideas that continue to shape my journey in education.</p>
        </div>
        <a href="#journey" className="mt-10 inline-flex w-fit items-center gap-4 border-b border-[#d0ad8c] pb-3 text-[.65rem] font-semibold uppercase tracking-[.17em] text-[#f7f5ef] transition hover:text-[#e0c4a8]">Explore my journey <ArrowUpRight size={15}/></a>
      </div>
    </div>
  </section>
}
const expertise = [
  ['01', 'Inclusive education', 'A commitment to creating learning environments where learners with diverse educational needs feel supported, valued and able to participate. Focused on adapting teaching approaches to recognise individual differences and make education more accessible.'],
  ['02', 'Individualised support', 'Developing learner-centred support approaches that respond to individual strengths, learning difficulties and developmental needs. This includes setting learning objectives, adapting activities and using Individualised Education Plans (IEPs) to guide and monitor learner progress.'],
  ['03', 'Positive behaviour support', 'Applying patience, empathy and observation to understand learner behaviour and encourage positive classroom experiences. Interested in supporting learners experiencing emotional and behavioural challenges through appropriate guidance, positive reinforcement and structured learning environments.'],
  ['04', 'Learning interventions', 'Adapting instructional strategies and learning activities to address specific educational needs, particularly in literacy and numeracy. Emphasises identifying learning difficulties, providing targeted support and encouraging learner confidence, engagement and progress.'],
]
function Expertise() {
  return <section id="expertise" className="section-divider section-pad bg-[#eeece4]">
    <div className="container-wide">
      <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end">
        <div><p className="eyebrow">02 — What I care about</p><h2 className="font-display mt-5 max-w-[650px] text-5xl leading-[1.08] tracking-[-.04em] md:text-7xl">Areas of <em className="font-normal text-[#987457]">focus.</em></h2></div>
        <p className="max-w-[310px] text-sm leading-7 text-[#737468]">The principles and practices that inform my approach to supporting diverse learners.</p>
      </div>
      <div className="mt-16 border-t border-[#d6d2c7]">
        {expertise.map(([number, title, description]) => <article key={number} className="group grid gap-4 border-b border-[#d6d2c7] py-8 transition md:grid-cols-[80px_1fr_1fr] md:items-center md:py-10">
          <span className="text-xs tracking-[.16em] text-[#a87958]">{number}</span><h3 className="font-display text-3xl transition group-hover:translate-x-2 group-hover:text-[#987457] md:text-4xl">{title}</h3><p className="max-w-[390px] text-sm leading-7 text-[#737468]">{description}</p>
        </article>)}
      </div>
    </div>
  </section>
}

function Journey() {
  const items = [
    ['Jan – Ongoing', 'Homeschool Tutor | Private Clients', 'Isinya, Kitengela, Athi River, Mlolongo, Syokimau, Nairobi, Kericho', 'Provided one-to-one tutoring for a Year 2 learner following the British Curriculum. Adapted teaching methods and activities to individual learning needs, supported literacy, numeracy and homework, and encouraged confidence and engagement.'],
    ['Apr – Jun 2026', 'Examination Scribe', <a href="https://www.brookhouse.ac.ke/runda-school-nairobi" target="_blank" rel="noopener noreferrer">Brookhouse International School →</a>, 'Supported examination processes by recording learners’ responses accurately, maintaining confidentiality and working with teachers and examination staff to support clear documentation and smooth assessment procedures.'],
    ['May – Aug 2025', 'Inclusive Teaching Assistant', <a href="https://sites.google.com/view/st-georges-comprehensive/?pli=1&authuser=0/" target="_blank" rel="noopener noreferrer">St. George’s Junior School →</a>, 'Supported inclusive classroom practice through assistive devices and technology, learner assessments, differentiated and visual or auditory teaching approaches, and targeted literacy activities for learners with learning disabilities. Also contributed to classroom discussions and progress reporting.'],
    ['May – Aug 2024', 'Teaching Experience', <a href="https://www.secondarykenyatta.ac.ke/" target="_blank" rel="noopener noreferrer">Kenyatta Secondary School →</a>, 'Used engaging instructional strategies and consistent behaviour-support approaches. Monitored and documented learner behaviour, communicated with parents, teachers and support staff, and collaborated with multidisciplinary teams to review progress and adjust interventions.'],
    ['Apr 2023 – Apr 2024', 'Educational Volunteer Teacher', 'Rean Academy · Kericho', 'Taught English to upper-primary learners, assisted with lesson planning and classroom management, monitored learner progress, and used positive reinforcement and classroom activities to support pupils’ development. Also mentored new volunteers and modelled teaching strategies.'],
    ['Sep 2022 – Dec 2025', 'Bachelor of Education in Special Needs Education · Second Class Honours (Upper Division)', 'Mount Kenya University · Thika', 'Completed undergraduate studies in Special Needs Education, including special and inclusive education, educational assessment and early intervention, IEP development, child development, curriculum adaptation, assistive technology, guidance, counselling and behaviour management. Intends to specialise further in Emotional and Behavioural Disorders.'],
  ]
  return <section id="journey" className="section-divider bg-[#e9e5da] text-[#20221c]">
    <div className="container-wide grid gap-0 md:grid-cols-[.9fr_1.1fr]">
      <div className="relative isolate flex min-h-[560px] flex-col justify-start overflow-hidden px-6 py-16 sm:px-10 md:min-h-full md:px-12 md:py-20">
        <img
          src={classroom}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="absolute inset-0 -z-20 h-full w-full scale-105 object-cover object-center blur-[0.5px]"
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[#171a15]/45" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-[#171a15]/35 via-[#171a15]/48 to-[#171a15]/65" />
        <p className="eyebrow !text-[#e0c4a8]">03 — The path so far</p>
        <h2 className="font-display mt-5 text-5xl leading-[1.08] tracking-[-.04em] md:text-7xl text-white">A journey<br/>of <em className="font-normal text-[#e0c4a8]">learning.</em></h2>
        <p className="mt-7 max-w-[360px] text-sm leading-7 text-[#eee9df]">Each experience has helped shape my understanding of learners, classrooms and the possibilities of inclusive education.</p>
      </div>
      <div className="bg-[#fbfaf6] px-6 py-16 sm:px-10 md:px-12 md:py-20">
        <div className="relative border-l border-[#a99b89] pl-7 md:pl-10">
          {items.map(([year, role, place, detail], index) => <article key={`${year}-${role}`} className="journey-item relative pb-12 last:pb-0">
            <span aria-hidden="true" className="absolute -left-[2.03rem] top-1.5 h-3 w-3 rounded-full border-2 border-[#fbfaf6] bg-[#9a765d] ring-1 ring-[#9a765d] md:-left-[2.78rem]"/>
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1"><span className="text-xs tracking-[.16em] text-[#8b684e]">{year}</span><span className="text-[.58rem] uppercase tracking-[.16em] text-[#8d877b]">0{index + 1} / 06</span></div>
            <h3 className="font-display mt-3 text-2xl md:text-3xl">{role}</h3>
            <p className="mt-2 text-[.65rem] font-semibold uppercase tracking-[.14em] text-[#7d6049]">{place}</p>
            <p className="mt-4 max-w-[450px] text-sm leading-7 text-[#68665d]">{detail}</p>
          </article>)}
        </div>
      </div>
    </div>
  </section>
}
function Projects() {
  const practiceAreas = [
    {
      number: '01',
      label: 'Responsive instruction',
      title: 'Adapting lessons to the learner',
      description: 'Through homeschool tutoring, provides individualised teaching support by adjusting lesson content, pace and instructional approaches to suit each learner’s abilities and learning needs.',
      detail: 'HOMESCHOOL TUTORING',
      icon: <BookOpen size={21} strokeWidth={1.5}/>,
    },
    {
      number: '02',
      label: 'Individual support planning',
      title: 'Turning learner needs into support plans',
      description: 'An Individualised Education Plan (IEP) is a structured plan outlining a learner’s specific educational needs, learning goals and the support required to help them progress. During her teaching practice, she developed an IEP for a learner requiring specialised educational assistance.',
      detail: 'TEACHING PRACTICE · 2025',
      icon: <ClipboardList size={21} strokeWidth={1.5}/>,
    },
    {
      number: '03',
      label: 'Teaching in practice',
      title: 'Building participation in the classroom',
      description: 'Across school placements, gained practical experience in preparing lessons, delivering instruction and engaging learners, while considering different abilities and educational needs.',
      detail: 'SCHOOL EXPERIENCE',
      icon: <UsersRound size={21} strokeWidth={1.5}/>,
    },
  ]

  return <section id="projects" className="section-divider relative isolate overflow-hidden bg-[#eeece4] px-5 py-24 text-[#282a24] md:px-12 md:py-32">
    <div aria-hidden="true" className="pointer-events-none absolute -right-16 top-10 -z-10 select-none font-display text-[23rem] leading-none tracking-[-.1em] text-[#282a24]/[.025]">04</div>
    <div className="container-wide">
      <div className="grid gap-10 md:grid-cols-[1.1fr_.9fr] md:items-end">
        <div>
          <p className="eyebrow">04 — Practice in action</p>
          <h2 className="font-display mt-6 max-w-[700px] text-5xl leading-[1.04] tracking-[-.045em] md:text-7xl">Learning made<br/><em className="font-normal text-[#987457]">practical.</em></h2>
        </div>
        <div className="max-w-[430px] md:justify-self-end">
          <div className="mb-6 h-px w-16 bg-[#a87958]"/>
          <p className="text-sm leading-8 text-[#696b60]">For me, educational practice is found in the everyday work of understanding learners, planning meaningful support and creating opportunities to participate.</p>
          <p className="mt-4 text-xs uppercase tracking-[.15em] text-[#a87958]">A selection of classroom-based experience</p>
        </div>
      </div>
      <div className="mt-16 grid gap-4 lg:grid-cols-3">
        {practiceAreas.map(item => <article key={item.number} className="group relative flex min-h-[350px] flex-col overflow-hidden border border-[#d6d2c7] bg-[#e9e6dc] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#a87958]/70 hover:bg-[#e0ddd2] md:p-8">
          <div aria-hidden="true" className="absolute -right-3 top-2 font-display text-8xl leading-none text-[#282a24]/[.035] transition group-hover:text-[#987457]/10">{item.number}</div>
          <div className="flex items-center justify-between">
            <span className="text-[.62rem] tracking-[.18em] text-[#987457]">{item.number} / 03</span>
            <span className="flex h-11 w-11 items-center justify-center border border-[#a87958]/50 text-[#987457] transition group-hover:bg-[#a87958] group-hover:text-[#282a24]">{item.icon}</span>
          </div>
          <p className="mt-12 text-[.6rem] font-semibold uppercase tracking-[.18em] text-[#737468]">{item.label}</p>
          <h3 className="font-display mt-3 text-2xl leading-snug text-[#282a24] md:text-[1.8rem]">{item.title}</h3>
          <p className="mt-4 text-sm leading-7 text-[#696b60]">{item.description}</p>
          <div className="mt-auto flex items-center gap-3 pt-9">
            <span className="h-px w-7 bg-[#a87958]"/>
            <span className="text-[.56rem] font-semibold uppercase tracking-[.16em] text-[#987457]">{item.detail}</span>
          </div>
        </article>)}
      </div>
      <div className="mt-12 flex flex-col gap-3 border-t border-[#dedbd1] pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-[560px] text-xs leading-6 text-[#918f84]">These examples reflect practical teaching experience rather than standalone projects. Learner information is kept private.</p>
        <a href="#contact" className="inline-flex w-fit items-center gap-3 text-[.62rem] font-semibold uppercase tracking-[.17em] text-[#987457] transition hover:text-[#282a24]">Connect about my practice <ArrowUpRight size={14}/></a>
      </div>
    </div>
  </section>
}
function Community() {
  return <section id="community" className="section-divider relative isolate min-h-[620px] overflow-hidden bg-[#f7f5ef] text-[#f7f5ef]">
    <img src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=2200&q=90" alt="Illustrative photograph representing community and youth engagement" className="absolute inset-0 -z-20 h-full w-full object-cover object-center"/>
    <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[#171a15]/40"/>
    <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-[#171a15]/72 via-[#171a15]/55 to-[#171a15]/32"/>
    <div className="container-wide flex min-h-[620px] items-end px-5 py-20 md:items-center md:px-12 md:py-28">
      <div className="max-w-[650px]">
        <p className="eyebrow !text-[#e0c4a8]">05 — Beyond the classroom</p>
        <h2 className="font-display mt-6 text-5xl leading-[1.05] tracking-[-.04em] md:text-7xl">Learning through<br/><em className="font-normal text-[#e0c4a8]">community.</em></h2>
        <div className="mt-8 h-px w-16 bg-[#d0ad8c]"/>
        <div className="mt-8 max-w-[480px] border-l border-[#d0ad8c]/80 pl-5">
          <p className="text-[.62rem] uppercase tracking-[.2em] text-[#e0c4a8]">Future aspiration · Illustrative image</p>
          <h3 className="font-display mt-3 text-3xl text-[#f7f5ef]">Elysium+</h3>
          <p className="mt-2 text-xs uppercase tracking-[.12em] text-[#e0d8ca]">A community initiative in development</p>
          <p className="mt-5 text-sm leading-7 text-[#f7f5ef]">Elysium+ represents an aspiration to engage beyond academic settings, contribute to community activities and create opportunities for young people to grow through service.</p>
        </div>
      </div>
      <span className="absolute bottom-7 right-6 hidden text-[.58rem] uppercase tracking-[.2em] text-[#f7f5ef]/80 md:block">COMMUNITY / 01</span>
    </div>
  </section>
}

function Contact() {
  // Confirm this address with Olivia before publishing.
  const contactEmail = 'chepkemoiolivia67@gmail.com'
  return <footer id="contact" className="section-divider relative isolate overflow-hidden bg-[#f7f5ef] px-5 pb-8 pt-20 text-[#282a24] md:px-12 md:pt-28">
    <div aria-hidden="true" className="pointer-events-none absolute -right-16 top-16 -z-10 select-none font-display text-[28vw] leading-none tracking-[-.08em] text-[#282a24]/[.025]">O.</div>
    <div className="container-wide">
      <div className="flex items-center justify-between border-b border-[#d6d2c7] pb-6 text-[.6rem] uppercase tracking-[.2em] text-[#737468]">
        <span>06 — Start a conversation</span><span>Open to meaningful connections</span>
      </div>
      <div className="grid gap-14 py-16 md:grid-cols-[1.3fr_.7fr] md:items-end md:py-24">
        <div>
          <p className="eyebrow">The future starts here</p>
          <h2 className="font-display mt-7 text-[clamp(4rem,10vw,9.5rem)] leading-[.82] tracking-[-.07em]">Let's<br/><em className="font-normal text-[#987457]">connect.</em></h2>
        </div>
        <div className="max-w-[360px] md:justify-self-end">
          <p className="text-sm leading-7 text-[#737468]">Interested in inclusive education, collaboration or simply sharing ideas? I would be glad to hear from you.</p>
          <a href={`mailto:${contactEmail}`} className="group mt-9 inline-flex w-full items-center justify-between border-y border-[#a87958] py-5 text-[.68rem] font-semibold uppercase tracking-[.16em] transition hover:text-[#987457]">
            <span>Get in touch</span><span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#a87958] transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:bg-[#a87958] group-hover:text-[#282a24]"><ArrowUpRight size={18}/></span>
          </a>
          <p className="mt-4 break-all text-xs text-[#737468]">{contactEmail}</p>
          <a href="/docs/olivia_chepkemoi.pdf" download="Olivia-Chepkemoi-CV.pdf" className="mt-5 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[.14em] text-[#987457] transition hover:text-[#282a24]">Download my CV <ArrowDown size={14}/></a>
          <div className="mt-8 flex items-center gap-5" aria-label="Contact and professional profiles">
            <a href="https://wa.me/254768912573" target="_blank" rel="noopener noreferrer" aria-label="Start a WhatsApp chat with Olivia" title="WhatsApp" className="flex h-11 w-11 items-center justify-center rounded-full border border-[#d6d2c7] text-[#987457] transition hover:border-[#c6a78c] hover:bg-[#c6a78c] hover:text-[#282a24]">
              <MessageCircle size={19} />
            </a>
            <a href="https://www.linkedin.com/in/olivia-chepkemoi-2673643a7" target="_blank" rel="noopener noreferrer" aria-label="Olivia on LinkedIn" title="LinkedIn" className="flex h-11 w-11 items-center justify-center rounded-full border border-[#d6d2c7] text-[#987457] transition hover:border-[#c6a78c] hover:bg-[#c6a78c] hover:text-[#282a24]">
              <Linkedin size={19} />
            </a>
            <a href={`mailto:${contactEmail}`} aria-label="Email Olivia" title="Email" className="flex h-11 w-11 items-center justify-center rounded-full border border-[#d6d2c7] text-[#987457] transition hover:border-[#c6a78c] hover:bg-[#c6a78c] hover:text-[#282a24]">
              <Mail size={19} />
            </a>
          </div>
        </div>
      </div>
      <div className="flex flex-col justify-between gap-5 border-t border-[#d6d2c7] pt-7 text-[.6rem] uppercase tracking-[.16em] text-[#827f75] md:flex-row">
        <a href="#top" className="font-display text-xl tracking-[.08em] text-[#282a24]">OLIVIA.</a>
        <span>Special Needs Education · Kenya</span>
        <span>© {new Date().getFullYear()} · Powered by <a href="https://joseph-workbench.netlify.app/#top" target="_blank" rel="noopener noreferrer" className="text-[#987457] text-[27px]"><strong>JW.</strong></a></span>
      </div>
    </div>
  </footer>
}

function App() {
  return <><Nav/><main><Hero/><About/><Expertise/><Journey/><Projects/><Community/></main><Contact/></>
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>)
