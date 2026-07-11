import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import CountUp from 'react-countup';
import { ArrowRight, Download, Mail, Github, Linkedin, Twitter, Instagram, Menu, X, Sparkles, Code2, BrainCircuit, Cpu, Rocket, BadgeCheck, GraduationCap, Briefcase, Telescope, Send } from 'lucide-react';
import { Tilt } from 'react-tilt';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Float, Sphere, MeshDistortMaterial } from '@react-three/drei';
import Lenis from 'lenis';
import { Link } from 'react-router-dom';

const navItems = ['Home', 'About', 'Skills', 'Projects', 'Experience', 'Education', 'Certifications', 'Achievements', 'Contact'];

const stats = [
  { label: 'Projects Completed', value: 15 },
  { label: 'Technologies Learned', value: 30 },
  { label: 'Certifications', value: 8 },
  { label: 'GitHub Repositories', value: 20 },
  { label: 'Coding Hours', value: 2500 }
];

const skills = [
  { title: 'Programming', items: ['Python', 'Java', 'JavaScript', 'C'] },
  { title: 'Frontend', items: ['HTML', 'CSS', 'React', 'Tailwind'] },
  { title: 'Backend', items: ['Flask', 'FastAPI', 'Node.js'] },
  { title: 'Database', items: ['MongoDB', 'MySQL'] },
  { title: 'AI/ML', items: ['NumPy', 'Pandas', 'Scikit-learn', 'TensorFlow', 'PyTorch', 'LLMs'] },
  { title: 'Tools', items: ['Git', 'GitHub', 'Docker', 'VS Code'] }
];

const projects = [
  {
    title: 'AI Resume Analyzer',
    description: 'A smart resume screening app that extracts skills and suggests gaps using NLP.',
    tech: ['React', 'Flask', 'Python', 'Tailwind'],
    github: '#',
    demo: '#'
  },
  {
    title: 'News Website',
    description: 'A modern news experience with categories, search, and rich content layouts.',
    tech: ['React', 'Node.js', 'MongoDB'],
    github: '#',
    demo: '#'
  },
  {
    title: 'Love Calculator',
    description: 'A playful web experience with a smooth, whimsical interface and delightful interactions.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    github: '#',
    demo: '#'
  }
];

const certifications = [
  { title: 'AI Engineering Fundamentals', issuer: 'Google', date: '2024', link: '#', category: 'AI' },
  { title: 'Full Stack Web Development', issuer: 'FreeCodeCamp', date: '2024', link: '#', category: 'Web' },
  { title: 'Machine Learning Specialization', issuer: 'Coursera', date: '2023', link: '#', category: 'ML' }
];

const experiences = [
  { title: 'AI/ML Developer', company: 'Freelance', period: '2024 – Present', description: 'Built intelligent web apps and ML prototypes for clients.', icon: BrainCircuit },
  { title: 'Web Developer Intern', company: 'Startup', period: '2023 – 2024', description: 'Delivered frontend experiences and API integrations.', icon: Briefcase },
  { title: 'Open Source Contributor', company: 'Community', period: '2022 – Present', description: 'Contributed to accessible UI packages and developer tools.', icon: Rocket }
];

const achievements = [
  { title: 'Hackathons', value: '5+ Wins' },
  { title: 'Competitions', value: '10+ Participations' },
  { title: 'Open Source', value: '20+ PRs' },
  { title: 'Leadership', value: 'Student Tech Lead' },
  { title: 'Research', value: '2 Publications' },
  { title: 'Community', value: '1000+ Students Mentored' }
];

function HeroScene() {
  return (
    <Canvas camera={{ position: [0, 0, 4], fov: 45 }}>
      <ambientLight intensity={0.8} />
      <directionalLight position={[3, 3, 3]} intensity={1.2} />
      <Float speed={2} rotationIntensity={0.4} floatIntensity={0.8}>
        <mesh>
          <icosahedronGeometry args={[1.2, 2]} />
          <MeshDistortMaterial color="#3B82F6" emissive="#1d4ed8" emissiveIntensity={0.5} roughness={0.2} metalness={0.2} />
        </mesh>
      </Float>
      <Sphere args={[0.55, 64, 64]}>
        <meshStandardMaterial color="#8B5CF6" emissive="#7c3aed" emissiveIntensity={0.4} />
      </Sphere>
      <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={3} />
    </Canvas>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('Home');

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.2 });
    const raf = (time) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);

    const sections = document.querySelectorAll('section[id]');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, { threshold: 0.45 });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-transparent text-white">
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute left-[-10%] top-0 h-64 w-64 rounded-full bg-brand/20 blur-3xl" />
        <div className="absolute bottom-0 right-[-5%] h-72 w-72 rounded-full bg-accent/20 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(11,17,32,0.9)_100%)]" />
      </div>

      <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/50 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <a href="#home" className="text-lg font-semibold tracking-wide text-white">AKASH<span className="text-brand">.</span></a>
          <div className="hidden items-center gap-6 md:flex">
            {navItems.map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className={`text-sm transition ${activeSection.toLowerCase() === item.toLowerCase() ? 'text-brand' : 'text-gray-300 hover:text-white'}`}>
                {item}
              </a>
            ))}
          </div>
          <button className="rounded-full border border-white/10 p-2 md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>
        <AnimatePresence>
          {menuOpen && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden border-t border-white/10 bg-slate-950/90 md:hidden">
              <div className="flex flex-col gap-3 px-4 py-4">
                {navItems.map((item) => (
                  <a key={item} href={`#${item.toLowerCase()}`} className="text-sm text-gray-300" onClick={() => setMenuOpen(false)}>{item}</a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main>
        <section id="home" className="mx-auto grid min-h-[90vh] max-w-7xl items-center gap-10 px-4 py-24 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-32">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand/10 px-4 py-2 text-sm text-brand">
              <Sparkles size={16} /> Premium AI & ML Portfolio
            </div>
            <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-7xl">
              Hi, I&apos;m <span className="bg-gradient-to-r from-brand via-secondary to-accent bg-clip-text text-transparent">Akash</span>
            </h1>
            <div className="mt-5 text-2xl font-medium text-gray-300 sm:text-3xl">
              <TypeAnimation sequence={['AI & Machine Learning Engineer', 1500, 'Full Stack Web Developer', 1500, 'Open Source Enthusiast', 1500]} repeat={Infinity} />
            </div>
            <p className="mt-6 max-w-xl text-lg text-gray-400">Building elegant, high-impact products at the intersection of machine learning, modern web experiences, and thoughtful design.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#projects" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand to-accent px-6 py-3 font-medium text-white transition hover:scale-105">View Projects <ArrowRight size={18} /></a>
              <a href="/Akash_Resume.pdf" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-6 py-3 font-medium text-gray-200 hover:bg-white/20">Download Resume <Download size={18} /></a>
              <a href="#contact" className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-6 py-3 font-medium text-accent">Contact Me <Mail size={18} /></a>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }} className="relative h-[420px] rounded-[2rem] border border-white/10 bg-white/10 p-4 shadow-2xl shadow-black/30 backdrop-blur-xl">
            <div className="absolute inset-0 rounded-[2rem] border border-brand/20" />
            <HeroScene />
          </motion.div>
        </section>

        <section id="about" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-brand">About Me</p>
              <h2 className="section-title">Crafting intelligent experiences with design-first thinking.</h2>
            </div>
            <p className="section-subtitle">I am a Computer Science Engineering student focused on AI/ML, web technologies, and creating polished digital products for real-world impact.</p>
          </div>
          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="glass-panel rounded-[2rem] p-8">
              <p className="text-lg leading-8 text-gray-300">I combine strong fundamentals in software engineering with a deep interest in machine learning, data-driven products, and modern frontend experiences. My work spans UI development, AI experiments, and building tools that feel as good as they perform.</p>
              <div className="mt-8 flex flex-wrap gap-4 text-sm text-gray-400">
                <span className="rounded-full border border-white/10 bg-white/10 px-3 py-2">Research & Development</span>
                <span className="rounded-full border border-white/10 bg-white/10 px-3 py-2">Product Thinking</span>
                <span className="rounded-full border border-white/10 bg-white/10 px-3 py-2">Open Source</span>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {stats.map((stat, index) => (
                <motion.div whileHover={{ y: -6, scale: 1.02 }} key={stat.label} className="glass-panel rounded-[1.5rem] p-6">
                  <div className="text-3xl font-semibold text-white">
                    <CountUp end={stat.value} duration={2.5} />{index === 4 ? '+' : ''}
                  </div>
                  <p className="mt-2 text-sm text-gray-400">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="skills" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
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
        </section>

        <section id="projects" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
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
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tech.map((tech) => <span key={tech} className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs text-gray-300">{tech}</span>)}
                  </div>
                  <div className="mt-6 flex gap-3">
                    <a href={project.github} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm text-gray-200">GitHub</a>
                    <a href={project.demo} className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand to-accent px-4 py-2 text-sm text-white">Live Demo</a>
                  </div>
                </motion.div>
              </Tilt>
            ))}
          </div>
        </section>

        <section id="experience" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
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
        </section>

        <section id="education" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <div className="mb-12">
            <p className="text-sm uppercase tracking-[0.35em] text-brand">Education</p>
            <h2 className="section-title">Academic foundation with a strong focus on engineering and research.</h2>
          </div>
          <div className="glass-panel rounded-[2rem] p-8">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <h3 className="text-xl font-semibold text-white">Computer Science Engineering</h3>
                <p className="mt-2 text-gray-400">Specialization in Artificial Intelligence and Machine Learning</p>
              </div>
              <div className="text-sm text-gray-400">
                <p>University: Tech University</p>
                <p>Year: 2022 – 2026</p>
                <p>CGPA: 8.7 / 10</p>
              </div>
            </div>
          </div>
        </section>

        <section id="certifications" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <div className="mb-12">
            <p className="text-sm uppercase tracking-[0.35em] text-brand">Certifications</p>
            <h2 className="section-title">Credentials earned across AI, web development, and cloud technologies.</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {certifications.map((cert, index) => (
              <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }} key={cert.title} className="glass-panel rounded-[1.5rem] p-7">
                <div className="mb-4 inline-flex rounded-full border border-accent/20 bg-accent/10 p-3 text-accent"><BadgeCheck size={18} /></div>
                <h3 className="text-lg font-semibold text-white">{cert.title}</h3>
                <p className="mt-2 text-sm text-gray-400">Issuer: {cert.issuer}</p>
                <p className="mt-2 text-sm text-gray-400">Date: {cert.date}</p>
                <p className="mt-2 text-sm text-gray-400">Category: {cert.category}</p>
                <a href={cert.link} className="mt-6 inline-flex items-center gap-2 text-sm text-brand">View Credential <ArrowRight size={16} /></a>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="achievements" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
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
        </section>

        <section id="contact" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
            <div className="glass-panel rounded-[2rem] p-8">
              <p className="text-sm uppercase tracking-[0.35em] text-brand">Contact</p>
              <h2 className="mt-3 text-3xl font-semibold text-white">Let&apos;s build something meaningful together.</h2>
              <p className="mt-4 text-gray-400">Open to internships, freelance work, and collaborations around AI products and full-stack experiences.</p>
              <div className="mt-8 space-y-3 text-sm text-gray-300">
                <a href="mailto:akash@example.com" className="flex items-center gap-3"><Mail size={16} /> akash@example.com</a>
                <a href="https://github.com" className="flex items-center gap-3"><Github size={16} /> github.com/akash</a>
                <a href="https://linkedin.com" className="flex items-center gap-3"><Linkedin size={16} /> linkedin.com/in/akash</a>
              </div>
            </div>
            <div className="glass-panel rounded-[2rem] p-8">
              <form className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <input className="rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm outline-none ring-0" placeholder="Your Name" />
                  <input className="rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm outline-none ring-0" placeholder="Email" />
                </div>
                <input className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm outline-none ring-0" placeholder="Subject" />
                <textarea rows="5" className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm outline-none ring-0" placeholder="Message"></textarea>
                <button className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand to-accent px-5 py-3 text-sm font-medium text-white">Send Message <Send size={16} /></button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-slate-950/50 px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h3 className="text-lg font-semibold text-white">AKASH<span className="text-brand">.</span></h3>
            <p className="mt-2 text-sm text-gray-400">Designed and built with React, Tailwind, Framer Motion, and Three.js.</p>
          </div>
          <div className="flex gap-4 text-gray-400">
            <a href="https://github.com" className="hover:text-white"><Github size={18} /></a>
            <a href="https://linkedin.com" className="hover:text-white"><Linkedin size={18} /></a>
            <a href="https://twitter.com" className="hover:text-white"><Twitter size={18} /></a>
            <a href="https://instagram.com" className="hover:text-white"><Instagram size={18} /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
