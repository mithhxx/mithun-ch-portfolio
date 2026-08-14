import { useEffect, useState } from "react";
import {
  ArrowDownToLine,
  ArrowUpRight,
  BriefcaseBusiness,
  CheckCircle2,
  ChevronRight,
  Code2,
  Cpu,
  Database,
  ExternalLink,
  FolderGit2,
  Github,
  GraduationCap,
  Home,
  Languages,
  Layers3,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Monitor,
  Network,
  Package,
  Router,
  Server,
  Settings2,
  Sparkles,
  TerminalSquare,
  UserRound,
  Wrench,
  X,
} from "lucide-react";

const PROFILE_IMAGE = "/profile.jpg";
const CV_FILE = "/MITHUN_CH_PP.pdf";
const GITHUB_URL = "https://github.com/mithhxx";
const EMAIL = "mithunch1030@gmail.com";

const navItems = [
  { id: "home", label: "Home", icon: Home },
  { id: "about", label: "About", icon: UserRound },
  { id: "skills", label: "Skills", icon: Code2 },
  { id: "hardware", label: "Hardware", icon: Cpu },
  { id: "projects", label: "Projects", icon: FolderGit2 },
  { id: "education", label: "Education", icon: GraduationCap },
  { id: "languages", label: "Languages", icon: Languages },
  { id: "contact", label: "Contact", icon: Mail },
];

const skillGroups = [
  {
    title: "Frontend",
    icon: Monitor,
    skills: [
      ["HTML", 92],
      ["CSS", 88],
      ["JavaScript", 84],
      ["React.js", 86],
      ["Vite", 82],
    ],
  },
  {
    title: "Backend",
    icon: Server,
    skills: [
      ["Node.js", 82],
      ["Express.js", 80],
      ["MERN Stack", 82],
      ["REST API", 80],
      ["Axios", 78],
    ],
  },
  {
    title: "Database",
    icon: Database,
    skills: [
      ["MongoDB", 82],
      ["Mongoose", 78],
    ],
  },
  {
    title: "Tools & Dev",
    icon: Settings2,
    skills: [
      ["Git", 82],
      ["GitHub", 80],
      ["VS Code", 92],
      ["JWT", 76],
      ["bcryptjs", 72],
      ["dotenv", 80],
      ["CORS", 80],
    ],
  },
];

const hardwareSkills = [
  ["Computer Assembly", Wrench],
  ["Hardware Troubleshooting", Settings2],
  ["Windows Installation", Monitor],
  ["Linux Installation", TerminalSquare],
  ["Network Creation", Network],
  ["Cable Crimping", Package],
  ["Router Configuration", Router],
  ["Computer Hardware & IT Support", Cpu],
];

const projects = [
  {
    number: "01",
    title: "Movie App",
    description:
      "Modern responsive movie application with movie API integration.",
    tech: ["React.js", "Vite", "TMDB API", "Axios"],
    icon: Monitor,
    link: "https://github.com/mithhxx/mobie-app",
  },
  {
    number: "02",
    title: "Product Catalog API",
    description:
      "Product management REST API with CRUD operations and MongoDB database.",
    tech: ["Node.js", "Express.js", "MongoDB", "Mongoose", "REST API"],
    icon: Database,
  },
  {
    number: "03",
    title: "Library System",
    description:
      "Full-stack library management system with CRUD operations and authentication.",
    tech: ["MongoDB", "Express.js", "React.js", "Node.js", "JWT"],
    icon: Layers3,
  },
  {
    number: "04",
    title: "Blog API",
    description:
      "REST API for creating, reading, updating and deleting blog content.",
    tech: ["Node.js", "Express.js", "MongoDB", "Mongoose"],
    icon: Server,
  },
  {
    number: "05",
    title: "E-commerce Backend",
    description:
      "Backend system for products, users, authentication and e-commerce functionality.",
    tech: ["Node.js", "Express.js", "MongoDB", "JWT"],
    icon: BriefcaseBusiness,
  },
  {
    number: "06",
    title: "MERN Stack Projects",
    description:
      "Collection of practical MERN Stack projects created during my full-stack development learning.",
    tech: ["MongoDB", "Express.js", "React.js", "Node.js"],
    icon: Code2,
  },
];

const education = [
  {
    year: "2026",
    title: "MERN Stack Training",
    subtitle: "Full Stack Web Development",
    icon: Code2,
  },
  {
    year: "2023",
    title: "Diploma in Computer Engineering",
    subtitle: "Kasaragod, Kerala",
    icon: GraduationCap,
  },
  {
    year: "2022",
    title: "Plus Two",
    subtitle: "HHSIB Swamiji’s, Edneer",
    icon: GraduationCap,
  },
  {
    year: "2020",
    title: "SSLC",
    subtitle: "Kerala Board",
    icon: GraduationCap,
  },
];

const languages = [
  ["English", "Intermediate", 68],
  ["Malayalam", "Fluent", 96],
  ["Kannada", "Fluent", 96],
  ["Hindi", "Fluen", 92],
];

function SectionHeading({ eyebrow, title, text }) {
  return (
    <div className="mb-10 text-center">
      <p className="mb-2 text-xs font-bold uppercase tracking-[0.28em] text-cyan-300 sm:text-sm">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-black tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
      {text && (
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
          {text}
        </p>
      )}
    </div>
  );
}

function App() {
  const [active, setActive] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    const sections = navItems
      .map(({ id }) => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: [0.05, 0.2, 0.5] }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const goTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="grid-bg pointer-events-none fixed inset-0 z-0" />
      <div className="pointer-events-none fixed left-[-13rem] top-10 z-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />
      <div className="pointer-events-none fixed right-[-12rem] top-[30%] z-0 h-[30rem] w-[30rem] rounded-full bg-blue-600/10 blur-3xl" />
      <div className="pointer-events-none fixed bottom-[-12rem] left-[35%] z-0 h-96 w-96 rounded-full bg-violet-600/10 blur-3xl" />

      {/* Desktop floating navigation */}
      <aside className="fixed left-5 top-1/2 z-50 hidden -translate-y-1/2 md:block">
        <nav className="glass flex flex-col gap-2 rounded-3xl p-2">
          {navItems.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => goTo(id)}
              title={label}
              aria-label={label}
              className={`nav-item group relative flex h-11 w-11 items-center justify-center rounded-2xl text-slate-500 ${
                active === id ? "active" : ""
              }`}
            >
              <Icon size={18} />
              <span className="pointer-events-none absolute left-14 rounded-lg border border-cyan-300/10 bg-slate-950/95 px-3 py-1.5 text-xs text-cyan-100 opacity-0 shadow-xl transition group-hover:opacity-100">
                {label}
              </span>
            </button>
          ))}
        </nav>
      </aside>

      {/* Mobile navigation */}
      <header className="fixed left-0 right-0 top-0 z-50 px-4 py-4 md:hidden">
        <div className="glass flex items-center justify-between rounded-2xl px-4 py-3">
          <button
            onClick={() => goTo("home")}
            className="font-black tracking-wide text-white"
          >
            MITHUN<span className="text-cyan-400">.CH</span>
          </button>
          <button
            onClick={() => setMobileOpen((value) => !value)}
            className="rounded-xl border border-cyan-300/10 p-2 text-cyan-200"
            aria-label="Toggle navigation"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {mobileOpen && (
          <nav className="glass mt-2 rounded-2xl p-2">
            {navItems.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => goTo(id)}
                className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm ${
                  active === id
                    ? "bg-cyan-400/10 text-cyan-300"
                    : "text-slate-400"
                }`}
              >
                <Icon size={17} />
                {label}
              </button>
            ))}
          </nav>
        )}
      </header>

      <main className="relative z-10 mx-auto max-w-6xl px-4 pb-20 md:px-8 md:pl-24">
        {/* HOME */}
        <section
          id="home"
          className="flex min-h-screen scroll-mt-8 items-center py-24 md:py-16"
        >
          <div className="glass relative w-full overflow-hidden rounded-[2rem] px-5 py-12 text-center sm:px-10 md:px-16 md:py-16">
            <div className="pointer-events-none absolute left-1/2 top-[-8rem] h-72 w-72 -translate-x-1/2 rounded-full bg-cyan-500/10 blur-3xl" />

            <div className="float pulse neon-ring relative mx-auto mb-7 h-32 w-32 overflow-hidden rounded-full border border-cyan-300/40 bg-slate-900 ring-4 ring-cyan-400/5 sm:h-36 sm:w-36">
              {!imageFailed ? (
                <img
                  src={PROFILE_IMAGE}
                  alt="MITHUN CH"
                  className="h-full w-full object-cover"
                  onError={() => setImageFailed(true)}
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-cyan-400/20 to-blue-600/20 text-3xl font-black text-cyan-200">
                  MC
                </div>
              )}
            </div>

            <p className="mb-3 text-xs font-bold uppercase tracking-[0.28em] text-cyan-300 sm:text-sm">
              MERN Stack Developer
            </p>

            <h1 className="glow-text text-4xl font-black tracking-tight text-white sm:text-6xl md:text-7xl">
              Hi, I&apos;m{" "}
              <span className="bg-gradient-to-r from-white via-cyan-200 to-cyan-400 bg-clip-text text-transparent">
                MITHUN CH.
              </span>
            </h1>

            <p className="mt-5 text-xl font-semibold text-sky-300 sm:text-2xl">
              I&apos;m a MERN Stack Developer
            </p>

            <p className="mx-auto mt-6 max-w-3xl text-sm leading-7 text-slate-400 sm:text-base">
              I am a MERN Stack Developer focused on building modern, responsive,
              and user-friendly web applications. I focus on clean code, modern
              technologies, and practical projects to create reliable and
               professional web experiences.
              
              </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <button
                onClick={() => goTo("projects")}
                className="group flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-cyan-400 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:-translate-y-0.5 sm:w-auto"
              >
                View My Work
                <ArrowUpRight
                  size={17}
                  className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </button>

              <a
                href={CV_FILE}
                download
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-600/70 bg-white/[0.02] px-6 py-3.5 text-sm font-bold text-slate-200 transition hover:border-cyan-400/40 hover:bg-cyan-400/5 sm:w-auto"
              >
                <ArrowDownToLine size={17} />
                Download CV
              </a>
            </div>

            <div className="mt-9 flex items-center justify-center gap-2 text-sm text-slate-500">
              <MapPin size={16} className="text-cyan-400" />
              Kasaragod, Kerala, India
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="scroll-mt-8 py-20">
          <SectionHeading
            eyebrow="About Me"
            title="Code. Create. Keep Learning."
            text="I have a completed my Diploma Computer Engineering and focused on MERN Stack and Full Stack Web Development. I build practical applications with modern technologies, clean code and responsive user experiences."
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["2026", "MERN Stack Training", Code2],
              ["10+", "Technologies", Code2],
              ["6+", "Projects", FolderGit2],
              ["∞", "Learning", Sparkles],
            ].map(([number, label, Icon]) => (
              <div
                key={label}
                className="card-hover glass rounded-2xl p-6 text-center"
              >
                <Icon className="mx-auto mb-4 text-cyan-300" size={22} />
                <div className="text-3xl font-black text-white">{number}</div>
                <div className="mt-2 text-sm text-slate-400">{label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="scroll-mt-8 py-20">
          <SectionHeading
            eyebrow="Skills"
            title="My Technical Toolkit"
            text="A structured overview of the technologies and tools I use across frontend, backend, database and development workflows."
          />

          <div className="grid gap-5 lg:grid-cols-2">
            {skillGroups.map(({ title, icon: Icon, skills: groupSkills }) => (
              <div key={title} className="glass rounded-3xl p-6 sm:p-7">
                <div className="mb-7 flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300">
                    <Icon size={21} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-cyan-300">
                      Skill Group
                    </p>
                    <h3 className="text-lg font-bold text-white">{title}</h3>
                  </div>
                </div>

                <div className="space-y-5">
                  {groupSkills.map(([skill, value]) => (
                    <div key={skill}>
                      <div className="mb-2 flex items-center justify-between gap-4">
                        <span className="text-sm font-medium text-slate-200">
                          {skill}
                        </span>
                        <span className="text-xs font-semibold text-cyan-300">
                          {value}%
                        </span>
                      </div>
                      <div className="progress-track">
                        <div
                          className="progress-fill"
                          style={{ width: `${value}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 glass rounded-3xl p-5">
            <div className="flex flex-wrap items-center justify-center gap-2">
              {[
                "HTML", "CSS", "JavaScript", "React.js", "Vite", "Node.js",
                "Express.js", "MongoDB", "Mongoose", "MERN Stack", "REST API",
                "Git", "GitHub", "VS Code", "Axios", "JWT", "bcryptjs",
                "dotenv", "CORS",
              ].map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-cyan-300/10 bg-cyan-400/5 px-3 py-1.5 text-xs text-slate-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* HARDWARE */}
        <section id="hardware" className="scroll-mt-8 py-20">
          <SectionHeading
            eyebrow="IT Support"
            title="Computer Hardware & IT Support"
            text="Practical hardware, operating system, networking and troubleshooting skills."
          />

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {hardwareSkills.map(([skill, Icon]) => (
              <div
                key={skill}
                className="card-hover glass flex min-h-28 flex-col items-center justify-center rounded-2xl p-4 text-center"
              >
                <Icon size={22} className="mb-3 text-cyan-300" />
                <span className="text-xs font-semibold leading-5 text-slate-200 sm:text-sm">
                  {skill}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="scroll-mt-8 py-20">
          <SectionHeading
            eyebrow="Portfolio"
            title="Featured Projects"
            text="Practical projects covering frontend interfaces, REST APIs, databases, authentication and complete MERN workflows."
          />

          <div className="grid gap-5 md:grid-cols-2">
            {projects.map(
              ({ number, title, description, tech, icon: Icon, link }) => (
                <article
                  key={title}
                  className="card-hover glass group rounded-3xl p-6 sm:p-7"
                >
                  <div className="mb-6 flex items-start justify-between gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-300">
                      <Icon size={23} />
                    </div>
                    <span className="text-3xl font-black text-cyan-400/15">
                      {number}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white">{title}</h3>
                  <p className="mt-3 min-h-14 text-sm leading-7 text-slate-400">
                    {description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {tech.map((item) => (
                      <span
                        key={item}
                        className="rounded-lg bg-slate-800/70 px-3 py-1.5 text-xs text-slate-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  {link && (
                    <a
                      href={link}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 transition hover:text-cyan-200"
                    >
                      GitHub Repository
                      <ExternalLink size={15} />
                    </a>
                  )}
                </article>
              )
            )}
          </div>

          <div className="mt-7 flex justify-center">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-xl border border-slate-700 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-cyan-400/30 hover:text-cyan-300"
            >
              <Github size={18} />
              View GitHub Profile
              <ArrowUpRight size={15} />
            </a>
          </div>
        </section>

        {/* EDUCATION */}
        <section id="education" className="scroll-mt-8 py-20">
          <SectionHeading
            eyebrow="Education"
            title="Education Timeline"
            text="Academic background and full-stack development training."
          />

          <div className="relative mx-auto max-w-3xl">
            <div className="absolute bottom-0 left-5 top-0 w-px bg-gradient-to-b from-cyan-400/50 via-blue-500/25 to-transparent sm:left-1/2 sm:-translate-x-1/2" />

            <div className="space-y-8">
              {education.map(({ year, title, subtitle, icon: Icon }, index) => (
                <div
                  key={year}
                  className={`relative flex items-start ${
                    index % 2 === 0 ? "sm:flex-row" : "sm:flex-row-reverse"
                  }`}
                >
                  <div className="w-full pl-12 sm:w-1/2 sm:px-8 sm:pl-0 sm:pr-8">
                    <div
                      className={`glass card-hover rounded-2xl p-5 ${
                        index % 2 === 1 ? "sm:text-right" : ""
                      }`}
                    >
                      <span className="text-xs font-bold tracking-[0.2em] text-cyan-300">
                        {year}
                      </span>
                      <h3 className="mt-2 text-base font-bold text-white sm:text-lg">
                        {title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-400">{subtitle}</p>
                    </div>
                  </div>

                  <div className="absolute left-5 top-5 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border border-cyan-300/25 bg-slate-950 text-cyan-300 shadow-[0_0_25px_rgba(34,211,238,0.18)] sm:left-1/2">
                    <Icon size={17} />
                  </div>

                  <div className="hidden w-1/2 sm:block" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* LANGUAGES */}
        <section id="languages" className="scroll-mt-8 py-20">
          <SectionHeading
            eyebrow="Languages"
            title="Communication"
            text="Languages I speak and my current communication level."
          />

          <div className="grid gap-4 sm:grid-cols-2">
            {languages.map(([language, level, value]) => (
              <div key={language} className="glass rounded-2xl p-5">
                <div className="mb-3 flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-white">{language}</h3>
                    <p className="mt-1 text-xs text-slate-500">{level}</p>
                  </div>
                  <Languages size={19} className="text-cyan-300" />
                </div>

                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{ width: `${value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="scroll-mt-8 py-20">
          <div className="glass relative overflow-hidden rounded-[2rem] p-7 text-center sm:p-12">
            <div className="pointer-events-none absolute left-1/2 top-[-5rem] h-56 w-80 -translate-x-1/2 rounded-full bg-cyan-400/10 blur-3xl" />

            <p className="relative text-xs font-bold uppercase tracking-[0.28em] text-cyan-300 sm:text-sm">
              Contact
            </p>

            <h2 className="relative mt-3 text-3xl font-black text-white sm:text-5xl">
              Let&apos;s Connect
            </h2>

            <p className="relative mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
              Open to fresher/junior software developer opportunities, freelance
              projects and web development work.
            </p>

            <div className="relative mx-auto mt-8 grid max-w-3xl gap-3 sm:grid-cols-3">
              <a
                href={`mailto:${EMAIL}`}
                className="card-hover rounded-2xl border border-cyan-300/10 bg-cyan-400/5 p-5"
              >
                <Mail className="mx-auto mb-3 text-cyan-300" size={22} />
                <p className="text-xs text-slate-500">Email</p>
                <p className="mt-1 break-all text-sm font-semibold text-slate-200">
                  {EMAIL}
                </p>
              </a>

              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noreferrer"
                className="card-hover rounded-2xl border border-cyan-300/10 bg-cyan-400/5 p-5"
              >
                <Github className="mx-auto mb-3 text-cyan-300" size={22} />
                <p className="text-xs text-slate-500">GitHub</p>
                <p className="mt-1 text-sm font-semibold text-slate-200">
                  mithhxx
                </p>
              </a>

              <a
                href="#contact"
                onClick={(event) => event.preventDefault()}
                className="card-hover rounded-2xl border border-cyan-300/10 bg-cyan-400/5 p-5"
              >
                <Linkedin className="mx-auto mb-3 text-cyan-300" size={22} />
                <p className="text-xs text-slate-500">LinkedIn</p>
                <p className="mt-1 text-sm font-semibold text-slate-200">
                  Add your link
                </p>
              </a>
            </div>

            <div className="relative mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={`mailto:${EMAIL}`}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-cyan-400 px-6 py-3.5 text-sm font-bold text-slate-950 sm:w-auto"
              >
                <Mail size={17} />
                Email Me
              </a>

              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700 px-6 py-3.5 text-sm font-bold text-slate-200 hover:border-cyan-400/30 hover:text-cyan-300 sm:w-auto"
              >
                <Github size={17} />
                GitHub
              </a>
            </div>

            <div className="relative mt-7 flex flex-col items-center gap-2 text-sm text-slate-500 sm:flex-row sm:justify-center sm:gap-6">
              <span className="flex items-center gap-2">
                <Mail size={15} className="text-cyan-400" />
                {EMAIL}
              </span>
              <span className="flex items-center gap-2">
                <MapPin size={15} className="text-cyan-400" />
                Kasaragod, Kerala, India
              </span>
            </div>
          </div>
        </section>

        <footer className="border-t border-slate-800/80 py-8 text-center text-xs text-slate-600">
          <div className="flex items-center justify-center gap-2">
            <CheckCircle2 size={13} className="text-cyan-500" />
            © {new Date().getFullYear()} MITHUN CH. Built with React + Vite + Tailwind CSS.
          </div>
        </footer>
      </main>
    </div>
  );
}

export default App;
