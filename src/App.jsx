import { lazy, Suspense, useEffect, useState } from 'react';
import Lenis from 'lenis';
import { motion, AnimatePresence } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import CountUp from 'react-countup';
import { ArrowRight, Download, Mail, Github, Linkedin, Twitter, Instagram, Menu, X, BrainCircuit, Rocket, Briefcase, Send } from 'lucide-react';
import { Tilt } from 'react-tilt';

const profile = {
  name: 'Akash Sarkar',
  roleTypes: [
    'B.Tech CSE (AI & ML) Student',
    'Aspiring AI Engineer',
    'Full-Stack Web Developer',
    'Python Developer',
    'Problem Solver'
  ],
  heroDescription: 'I build thoughtful web and AI-focused applications with Python, React, and a strong computer-science foundation. I am currently seeking internship and entry-level opportunities where I can contribute and grow.',
  resumeLink: '/resume.txt',
  email: 'akashsarkar.me.17@gmail.com',
  github: 'https://github.com/akash17-abhi',
  linkedin: 'https://linkedin.com/in/akash-sarkar-abba41266',
  twitter: '',
  instagram: '',
  aboutTitle: 'About Me',
  aboutSubtitle: 'AI & ML student building practical, user-focused software.',
  aboutDescription: 'I am pursuing a B.Tech in Computer Science Engineering with a specialization in Artificial Intelligence and Machine Learning at Brainware University. My foundation spans Python, Java, data structures, databases, operating systems, networks, and modern web development. I enjoy turning that knowledge into clear, useful applications and improving the details that make a product reliable and enjoyable to use.',
  contactTitle: 'Ready to collaborate on AI and software solutions.',
  contactDescription: 'Open to internships and full-stack development opportunities in artificial intelligence, machine learning, and modern web applications.',
  education: [
    {
      degree: 'Bachelor of Technology (B.Tech)',
      major: 'Computer Science Engineering (Artificial Intelligence & Machine Learning)',
      institution: 'Brainware University',
      period: '2024 – Present',
      grade: 'CGPA: 8.80'
    },
    {
      degree: 'Diploma in Mechanical Engineering',
      major: '',
      institution: 'Birla Institute of Technology',
      period: '2020 – 2023',
      grade: 'OGPA: 8.20'
    }
  ],
  footerDescription: 'Built with React, Tailwind CSS, Framer Motion, and Three.js.'
};

const navItems = ['Home', 'About', 'Skills', 'Projects', 'Experience', 'Education', 'Achievements', 'Contact'];

const sectionMotion = {
  initial: { opacity: 0, y: 40, scale: 0.99 },
  whileInView: { opacity: 1, y: 0, scale: 1 },
  viewport: { once: true, amount: 0.25 },
  transition: { duration: 0.75, ease: 'easeOut' }
};

const stats = [
  { label: 'Selected Projects', value: 3, suffix: '+' },
  { label: 'Core Skill Areas', value: 6 },
  { label: 'Current CGPA', value: 8.8, decimals: 1, suffix: ' / 10' },
  { label: 'Academic Programs', value: 2 }
];

const skills = [
  { title: 'Programming', items: ['Python', 'Java', 'OOP', 'Data Structures'] },
  { title: 'Web Development', items: ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind'] },
  { title: 'Backend', items: ['Flask', 'FastAPI', 'Node.js', 'Express'] },
  { title: 'Database', items: ['SQL', 'MongoDB', 'DBMS'] },
  { title: 'AI & ML', items: ['NumPy', 'Pandas', 'Scikit-learn', 'TensorFlow', 'PyTorch'] },
  { title: 'Tools', items: ['Git', 'GitHub', 'VS Code', 'Cloud Fundamentals'] }
];

const projects = [
  {
    title: 'AI Resume Analyzer',
    description: 'A recruitment-focused application that extracts skills, analyzes resume structure, and provides actionable improvement suggestions using NLP.',
    tech: ['React', 'Flask', 'Python', 'Tailwind'],
    focus: 'NLP-powered resume feedback',
    github: '',
    demo: ''
  },
  {
    title: 'News Website',
    description: 'A responsive news platform with category filtering, search, and polished content presentation.',
    tech: ['React', 'Node.js', 'MongoDB'],
    focus: 'Search and category discovery',
    github: '',
    demo: ''
  },
  {
    title: 'Love Calculator',
    description: 'An interactive frontend experience built with smooth animations and modern UI patterns.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    focus: 'Interactive UI and motion design',
    github: '',
    demo: ''
  }
];

const experiences = [
  { title: 'B.Tech CSE Student', company: 'Brainware University', period: '2024 – Present', description: 'Pursuing AI & ML coursework while building web and machine learning projects that solve real-world problems.', icon: BrainCircuit },
  { title: 'Diploma Student', company: 'Birla Institute of Technology', period: '2020 – 2023', description: 'Developed a strong technical foundation in applied engineering, mathematics, and problem solving.', icon: Briefcase },
  { title: 'Independent Developer', company: 'Self-driven Projects', period: '2023 – Present', description: 'Designed and delivered interactive applications using Python, React, and modern web technologies.', icon: Rocket }
];

const achievements = [
  { title: 'AI Projects', value: 'Practical solutions for real problems' },
  { title: 'Web Applications', value: 'Responsive and polished experiences' },
  { title: 'Learning Mindset', value: 'Continuously improving skills' },
  { title: 'Problem Solving', value: 'Technical and analytical focus' },
  { title: 'Collaboration', value: 'Teamwork and communication' },
  { title: 'Adaptability', value: 'Fast learner in new technologies' }
];

const HeroScene = lazy(() => import('./components/HeroScene').then((module) => ({ default: module.HeroScene })));
const SiteBackgroundScene = lazy(() => import('./components/SiteBackgroundScene').then((module) => ({ default: module.SiteBackgroundScene })));

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('Home');
  const [contactStatus, setContactStatus] = useState('');
  const [showBackground3D, setShowBackground3D] = useState(false);

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.2 });
    let animationFrameId;
    const raf = (time) => {
      lenis.raf(time);
      animationFrameId = requestAnimationFrame(raf);
    };
    animationFrameId = requestAnimationFrame(raf);

    const sections = document.querySelectorAll('section[id]');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, { threshold: 0.45 });
    sections.forEach((section) => observer.observe(section));
    return () => {
      cancelAnimationFrame(animationFrameId);
      observer.disconnect();
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 768px) and (prefers-reduced-motion: no-preference)');
    const updateBackground = () => setShowBackground3D(mediaQuery.matches);

    updateBackground();
    mediaQuery.addEventListener('change', updateBackground);
    return () => mediaQuery.removeEventListener('change', updateBackground);
  }, []);

  const handleContactSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const body = `Name: ${formData.get('name')}\nEmail: ${formData.get('email')}\n\n${formData.get('message')}`;

    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(formData.get('subject'))}&body=${encodeURIComponent(body)}`;
    setContactStatus('Your email app should open with your message ready to send.');
  };

  return (
    <div className="isolate min-h-screen bg-transparent text-white">
      <a href="#main-content" className="skip-link">Skip to main content</a>
      {showBackground3D && (
        <Suspense fallback={null}>
          <div className="pointer-events-none fixed inset-0 -z-10 hidden opacity-70 md:block" aria-hidden="true">
            <SiteBackgroundScene />
          </div>
        </Suspense>
      )}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute left-[-10%] top-0 h-64 w-64 rounded-full bg-brand/20 blur-3xl" />
        <div className="absolute bottom-0 right-[-5%] h-72 w-72 rounded-full bg-accent/20 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(11,17,32,0.9)_100%)]" />
        <div className="absolute left-1/4 top-10 h-72 w-72 rounded-full bg-brand/10 blur-3xl animate-blob" />
        <div className="absolute right-0 top-1/3 h-96 w-96 rounded-full bg-accent/10 blur-3xl animate-blob animation-delay-2000" />
        <div className="absolute left-10 bottom-10 h-44 w-44 rounded-full bg-secondary/15 blur-3xl animate-blob animation-delay-1000" />
      </div>

      <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/50 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <a href="#home" className="text-lg font-semibold tracking-wide text-white">{profile.name}<span className="text-brand">.</span></a>
          <div className="hidden items-center gap-6 lg:flex">
            {navItems.map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} aria-current={activeSection.toLowerCase() === item.toLowerCase() ? 'page' : undefined} className={`text-sm transition ${activeSection.toLowerCase() === item.toLowerCase() ? 'text-brand' : 'text-gray-300 hover:text-white'}`}>
                {item}
              </a>
            ))}
          </div>
          <button type="button" className="rounded-full border border-white/10 p-2 lg:hidden" onClick={() => setMenuOpen((isOpen) => !isOpen)} aria-expanded={menuOpen} aria-controls="mobile-navigation" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>
        <AnimatePresence>
          {menuOpen && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden border-t border-white/10 bg-slate-950/90 lg:hidden">
              <div id="mobile-navigation" className="flex flex-col gap-3 px-4 py-4">
                {navItems.map((item) => (
                  <a key={item} href={`#${item.toLowerCase()}`} className="text-sm text-gray-300" onClick={() => setMenuOpen(false)}>{item}</a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main id="main-content">
        <motion.section id="home" {...sectionMotion} className="mx-auto grid min-h-[90vh] max-w-7xl items-center gap-10 px-4 py-24 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-32">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand/10 px-4 py-2 text-sm font-medium text-sky-100"><span className="h-2 w-2 rounded-full bg-accent shadow-[0_0_12px_rgba(34,211,238,0.9)]" /> Available for internships and entry-level roles</p>
            <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-7xl">
              Hi, I&apos;m <span className="bg-gradient-to-r from-brand via-secondary to-accent bg-clip-text text-transparent">{profile.name}</span>
            </h1>
            <div className="mt-5 text-2xl font-medium text-gray-300 sm:text-3xl">
              <TypeAnimation sequence={[...profile.roleTypes.flatMap((role) => [role, 1500])]} repeat={Infinity} />
            </div>
            <p className="mt-6 max-w-xl text-lg text-gray-400">{profile.heroDescription}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#projects" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand to-accent px-6 py-3 font-medium text-white transition hover:scale-105">View Projects <ArrowRight size={18} /></a>
              <a href={profile.resumeLink} className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-6 py-3 font-medium text-gray-200 hover:bg-white/20">Download Resume <Download size={18} /></a>
              <a href="#contact" className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-6 py-3 font-medium text-accent">Contact Me <Mail size={18} /></a>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }} className="relative h-[420px] rounded-[2rem] border border-white/10 bg-white/10 p-4 shadow-2xl shadow-black/30 backdrop-blur-xl">
            <div className="absolute inset-0 rounded-[2rem] border border-brand/20" />
            <Suspense fallback={<div className="flex h-full items-center justify-center text-sm text-gray-400">Loading 3D scene...</div>}>
              <HeroScene />
            </Suspense>
          </motion.div>
        </motion.section>

        <motion.section id="about" {...sectionMotion} className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-brand">About Me</p>
              <h2 className="section-title">{profile.aboutTitle}</h2>
            </div>
            <p className="section-subtitle">{profile.aboutSubtitle}</p>
          </div>
          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="glass-panel rounded-[2rem] p-8">
              <p className="text-lg leading-8 text-gray-300">{profile.aboutDescription}</p>
              <div className="mt-8 flex flex-wrap gap-4 text-sm text-gray-400">
                <span className="rounded-full border border-white/10 bg-white/10 px-3 py-2">Research & Development</span>
                <span className="rounded-full border border-white/10 bg-white/10 px-3 py-2">Product Thinking</span>
                <span className="rounded-full border border-white/10 bg-white/10 px-3 py-2">Open Source</span>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {stats.map((stat) => (
                <motion.div whileHover={{ y: -6, scale: 1.02 }} key={stat.label} className="glass-panel rounded-[1.5rem] p-6">
                  <div className="text-3xl font-semibold text-white">
                    <CountUp end={stat.value} decimals={stat.decimals ?? 0} duration={2.5} />{stat.suffix ?? ''}
                  </div>
                  <p className="mt-2 text-sm text-gray-400">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        <motion.section id="skills" {...sectionMotion} className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <div className="mb-12">
            <p className="text-sm uppercase tracking-[0.35em] text-brand">Skills</p>
            <h2 className="section-title">Tools and technologies I use to build modern products.</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {skills.map((group, index) => (
              <motion.div whileHover={{ y: -8, scale: 1.01 }} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.06 }} key={group.title} className="glass-panel rounded-[1.75rem] p-7">
                <h3 className="mb-5 text-xl font-semibold text-white">{group.title}</h3>
                <div className="flex flex-wrap gap-3">
                  {group.items.map((item) => (
                    <span key={item} className="rounded-full border border-white/10 bg-white/10 px-3 py-2 text-sm text-gray-300">{item}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section id="projects" {...sectionMotion} className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-brand">Projects</p>
              <h2 className="section-title">Selected projects that blend AI, UX, and performance.</h2>
            </div>
            <p className="section-subtitle">Every project is crafted with reusable architecture, strong visuals, and an eye for detail.</p>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {projects.map((project, index) => (
              <Tilt key={project.title} options={{ max: 18, scale: 1.02, speed: 400 }}>
                <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }} className="glass-panel h-full rounded-[1.75rem] p-7">
                  <div className="mb-5 h-36 rounded-[1.25rem] bg-gradient-to-br from-brand/40 via-secondary/30 to-accent/30" />
                  <h3 className="text-xl font-semibold text-white">{project.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-gray-400">{project.description}</p>
                  <p className="mt-4 border-l-2 border-accent/60 pl-3 text-xs font-medium uppercase tracking-[0.14em] text-sky-200">Focus: {project.focus}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tech.map((tech) => <span key={tech} className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs text-gray-300">{tech}</span>)}
                  </div>
                  {(project.github || project.demo) && (
                    <div className="mt-6 flex flex-wrap gap-3">
                      {project.github && <a href={project.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm text-gray-200">GitHub</a>}
                      {project.demo && <a href={project.demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand to-accent px-4 py-2 text-sm text-white">Live Demo</a>}
                    </div>
                  )}
                  {!project.github && !project.demo && <p className="mt-6 text-sm text-gray-500">Source and demo links are available on request.</p>}
                </motion.div>
              </Tilt>
            ))}
          </div>
        </motion.section>

        <motion.section id="experience" {...sectionMotion} className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <div className="mb-12">
            <p className="text-sm uppercase tracking-[0.35em] text-brand">Experience</p>
            <h2 className="section-title">A timeline of growth, learning, and building.</h2>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {experiences.map((item, index) => (
              <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }} key={item.title} className="glass-panel rounded-[1.5rem] p-6">
                <div className="mb-4 inline-flex rounded-full border border-brand/20 bg-brand/10 p-3 text-brand"><item.icon size={18} /></div>
                <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-1 text-sm text-brand">{item.company}</p>
                <p className="mt-2 text-sm text-gray-400">{item.period}</p>
                <p className="mt-4 text-sm leading-7 text-gray-400">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section id="education" {...sectionMotion} className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <div className="mb-12">
            <p className="text-sm uppercase tracking-[0.35em] text-brand">Education</p>
            <h2 className="section-title">Academic accomplishments that support engineering and AI work.</h2>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            {profile.education.map((item) => (
              <div key={`${item.institution}-${item.period}`} className="glass-panel rounded-[2rem] p-8">
                <div className="flex flex-col gap-4">
                  <div>
                    <h3 className="text-xl font-semibold text-white">{item.degree}</h3>
                    {item.major && <p className="mt-2 text-gray-400">{item.major}</p>}
                  </div>
                  <div className="text-sm text-gray-400 space-y-1">
                    <p>{item.institution}</p>
                    <p>{item.period}</p>
                    <p>{item.grade}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        <motion.section id="achievements" {...sectionMotion} className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <div className="mb-12">
            <p className="text-sm uppercase tracking-[0.35em] text-brand">Achievements</p>
            <h2 className="section-title">Milestones across competitions, leadership, and research.</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {achievements.map((item, index) => (
              <motion.div whileHover={{ y: -6 }} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.06 }} key={item.title} className="glass-panel rounded-[1.5rem] p-7">
                <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-sm text-gray-400">{item.value}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section id="contact" {...sectionMotion} className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
            <div className="glass-panel rounded-[2rem] p-8">
              <p className="text-sm uppercase tracking-[0.35em] text-brand">Contact</p>
              <h2 className="mt-3 text-3xl font-semibold text-white">{profile.contactTitle}</h2>
              <p className="mt-4 text-gray-400">{profile.contactDescription}</p>
              <div className="mt-8 space-y-3 text-sm text-gray-300">
                <a href={`mailto:${profile.email}`} className="flex items-center gap-3"><Mail size={16} /> {profile.email}</a>
                <a href={profile.github} target="_blank" rel="noreferrer" className="flex items-center gap-3"><Github size={16} /> {profile.github.replace('https://', '')}</a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-3"><Linkedin size={16} /> {profile.linkedin.replace('https://', '')}</a>
                {profile.twitter && (
                  <a href={profile.twitter} className="flex items-center gap-3"><Twitter size={16} /> {profile.twitter.replace('https://', '')}</a>
                )}
                {profile.instagram && (
                  <a href={profile.instagram} className="flex items-center gap-3"><Instagram size={16} /> {profile.instagram.replace('https://', '')}</a>
                )}
              </div>
            </div>
            <div className="glass-panel rounded-[2rem] p-8">
              <form className="space-y-4" onSubmit={handleContactSubmit}>
                <div className="grid gap-4 md:grid-cols-2">
                  <label className="sr-only" htmlFor="contact-name">Your name</label>
                  <input id="contact-name" name="name" autoComplete="name" required className="rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/30" placeholder="Your Name" />
                  <label className="sr-only" htmlFor="contact-email">Email address</label>
                  <input id="contact-email" name="email" type="email" autoComplete="email" required className="rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/30" placeholder="Email" />
                </div>
                <label className="sr-only" htmlFor="contact-subject">Subject</label>
                <input id="contact-subject" name="subject" required className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/30" placeholder="Subject" />
                <label className="sr-only" htmlFor="contact-message">Message</label>
                <textarea id="contact-message" name="message" rows="5" required className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/30" placeholder="Message" />
                <button type="submit" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand to-accent px-5 py-3 text-sm font-medium text-white">Send Message <Send size={16} /></button>
                {contactStatus && <p className="text-sm text-gray-300" role="status">{contactStatus}</p>}
              </form>
            </div>
          </div>
        </motion.section>
      </main>

      <footer className="border-t border-white/10 bg-slate-950/50 px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h3 className="text-lg font-semibold text-white">{profile.name}<span className="text-brand">.</span></h3>
            <p className="mt-2 text-sm text-gray-400">© {new Date().getFullYear()} {profile.name}. {profile.footerDescription}</p>
          </div>
          <div className="flex gap-4 text-gray-400">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub profile" className="hover:text-white"><Github size={18} /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile" className="hover:text-white"><Linkedin size={18} /></a>
            {profile.twitter && <a href={profile.twitter} className="hover:text-white"><Twitter size={18} /></a>}
            {profile.instagram && <a href={profile.instagram} className="hover:text-white"><Instagram size={18} /></a>}
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
