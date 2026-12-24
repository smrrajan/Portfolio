import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import profileImage from "./assets/profile.jpeg";
import aboutImage from "./assets/about.jpg";
import safetyImage from "./assets/helmet.jpeg";
import netflixImage from "./assets/netflixclone.png";
import agentImage from "./assets/autoapply.png";
import droneImage from "./assets/drone.png";
import resumeFile from "./assets/resume.pdf";
import emailjs from "@emailjs/browser";
import {
  Menu,
  X,
  ArrowUpRight,
  Download,
  Code2,
  Monitor,
  Code2 as Github,
  BriefcaseBusiness as Linkedin,
  Mail,
  ChevronLeft,
  ChevronRight,
  Send,
  Zap,
  Database,
  Server,
  BriefcaseBusiness,
  BrainCircuit,
  GitBranch,
  GraduationCap,
  Award,
  Terminal as TerminalIcon,
} from "lucide-react";

const navItems = [
  ["Home", "home"],
  ["About Me", "about"],
  ["Skills", "skills"],
  ["Services", "services"],
  ["Projects", "projects"],
  ["Education", "education"],
  ["Terminal", "terminal"],
  ["Testimonials", "testimonials"],
  ["Contact", "contact"],
];

const skillGroups = [
  {
    title: "Programming Languages",
    icon: Code2,
    skills: ["Java", "C", "JavaScript"],
  },
  {
    title: "Frontend Development",
    icon: Monitor,
    skills: ["HTML5", "CSS3", "React.js", "Tailwind CSS"],
  },
  {
    title: "Backend Development",
    icon: Server,
    skills: ["Node.js", "Express.js"],
  },
  {
    title: "Database Technologies",
    icon: Database,
    skills: ["MySQL", "MongoDB", "SQL"],
  },
  {
    title: "Core Concepts",
    icon: BrainCircuit,
    skills: ["Data Structures & Algorithms", "OOP", "DBMS", "REST APIs"],
  },
  {
    title: "Developer Tools",
    icon: GitBranch,
    skills: ["Git", "GitHub", "VS Code"],
  },
];

const aiTools = [
  "ChatGPT",
  "Claude",
  "GitHub Copilot",
  "Google Gemini",
  "Cursor AI",
];

const services = [
  {
    icon: Code2,
    title: "Frontend Development",
    desc: "Responsive, accessible interfaces built with React.js, JavaScript and Tailwind CSS.",
  },
  {
    icon: Server,
    title: "Backend Development",
    desc: "REST APIs and backend services using Java, Spring Boot and database technologies.",
  },
  {
    icon: Database,
    title: "Database Solutions",
    desc: "Structured data modelling and practical database integration with SQL and MongoDB.",
  },
  {
    icon: Zap,
    title: "AI-powered Products",
    desc: "Building useful automation experiences and exploring AI-powered product ideas.",
  },
];

const projects = [
  {
    title: "AI-Based Smart Wearable Safety System",
    category: "AI & Embedded Systems",
    number: "01",
    desc: "An AI-driven wearable safety solution for real-time worker monitoring, industrial hazard detection and risk assessment through a web dashboard.",
    image: safetyImage,
    tech: ["Machine Learning", "Embedded Systems", "Sensors", "Web Dashboard"],
    link: "https://safetyhelmets.netlify.app/",
    linkLabel: "View Live Demo",
  },
  {
    title: "AI-Powered Job Application Agent",
    category: "AI & Automation",
    number: "02",
    desc: "An AI-driven full-stack platform concept for resume parsing, semantic job matching, cover letter generation and application tracking.",
    image: agentImage,
    tech: ["React.js", "Node.js", "MongoDB", "OpenAI API"],
    link: null,
    linkLabel: null,
  },
  {
    title: "Autonomous Railway Track Inspection System",
    category: "Engineering",
    number: "03",
    desc: "A drone-based railway inspection project designed to identify track defects using image processing and GPS-based location monitoring.",
    image: droneImage,
    tech: ["Python", "Raspberry Pi", "OpenCV", "Pixhawk", "GPS"],
    link: null,
    linkLabel: null,
  },
  {
    title: "Netflix UI Clone",
    category: "Frontend",
    number: "04",
    desc: "A responsive streaming-platform interface featuring reusable React components and a modern user experience.",
    image: netflixImage,
    tech: ["React.js", "CSS", "JavaScript"],
    link: null,
    linkLabel: null,
  },
];

const testimonials = [
  {
    quote:
      "Rajan is curious, consistent and always willing to learn. He approaches challenges with a practical mindset.",
    name: "Project Mentor",
    role: "Academic Guidance",
  },
  {
    quote:
      "A focused learner with a genuine interest in building useful software and improving through feedback.",
    name: "Peer Feedback",
    role: "Collaborator",
  },
  {
    quote:
      "He brings together his engineering background and growing software skills with enthusiasm.",
    name: "Faculty Feedback",
    role: "Engineering",
  },
];

function SectionHeading({ eyebrow, title, desc }) {
  return (
    <div className="mx-auto mb-12 max-w-2xl text-center">
      {eyebrow && (
        <p className="mb-2 text-xs font-bold uppercase tracking-[.22em] text-accent">
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
        {title}
      </h2>
      {desc && (
        <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-muted">
          {desc}
        </p>
      )}
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState("All");
  const [testimonial, setTestimonial] = useState(0);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [terminalInput, setTerminalInput] = useState("");
  const [terminalHistory, setTerminalHistory] = useState([
    {
      type: "output",
      text: "Welcome to Rajan's portfolio terminal. Type 'help' to see available commands.",
    },
  ]);

  useEffect(() => {
    window.history.replaceState(null, "", "#home");
    requestAnimationFrame(() => {
      document.getElementById("home")?.scrollIntoView({ behavior: "auto" });
    });
  }, []);

  const categories = [
    "All",
    "AI & Embedded Systems",
    "AI & Automation",
    "Engineering",
    "Frontend",
  ];
  const filteredProjects =
    filter === "All" ? projects : projects.filter((p) => p.category === filter);

  const runTerminalCommand = (event) => {
    event.preventDefault();
    const command = terminalInput.trim();
    if (!command) return;

    const responses = {
      help: "Available commands: about, skills, projects, education, resume, contact, clear",
      about:
        "I'm Rajan SM R, a B.E. Electrical and Electronics Engineering student focused on Java and full-stack software development.",
      skills:
        "Java, C, JavaScript, React.js, Tailwind CSS, Node.js, Express.js, MySQL, MongoDB, DSA, OOP, DBMS and REST APIs.",
      projects:
        "Featured projects: Smart Wearable Safety System, Job Application Agent, Railway Track Inspection System and Netflix UI Clone.",
      education:
        "B.E. Electrical and Electronics Engineering - ACGCET (2023-Present). HSC - 2022-2023.",
      resume: "Use the Download CV button in the navigation to download my resume.",
      contact: "Email: smrrajan007@gmail.com",
    };

    if (command.toLowerCase() === "clear") {
      setTerminalHistory([]);
      setTerminalInput("");
      return;
    }

    setTerminalHistory((history) => [
      ...history,
      { type: "command", text: command },
      {
        type: "output",
        text:
          responses[command.toLowerCase()] ||
          `Command not found: ${command}. Type 'help' to see available commands.`,
      },
    ]);
    setTerminalInput("");
  };

  const submitContact = async (e) => {
    e.preventDefault();
    setSending(true);

    try {
      await emailjs.send(
        "service_qrwmb7a",
        "template_uvrih0p",
        {
          from_name: form.name,
          from_email: form.email,
          message: form.message,
        },
        {
          publicKey: "vaN9ivgObmZk4IMC5",
        },
      );

      setSent(true);
      setForm({ name: "", email: "", message: "" });
    } catch (error) {
      console.error("Email failed:", error);
      alert("Message failed. Please try again.");
    } finally {
      setSending(false);
    }
  };

  const nextTestimonial = () =>
    setTestimonial((testimonial + 1) % testimonials.length);
  const prevTestimonial = () =>
    setTestimonial(
      (testimonial - 1 + testimonials.length) % testimonials.length,
    );

  return (
    <div className="min-h-screen bg-white text-ink">
      <header className="fixed top-0 z-50 w-full border-b border-black/5 bg-white/90 backdrop-blur-lg">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 lg:px-8">
          <a href="#home" className="text-xl font-black tracking-tight">
            RAJAN SM R<span className="text-accent"> .</span>
          </a>
          <div className="hidden items-center gap-7 md:flex">
            {navItems.map(([label, id]) => (
              <a key={id} href={`#${id}`} className="nav-link">
                {label}
              </a>
            ))}
            <a
              href={resumeFile}
              download
              className="rounded-md bg-accent px-4 py-2.5 text-xs font-bold text-white transition hover:bg-orange-700"
            >
              Download CV <Download size={13} className="ml-1 inline" />
            </a>
          </div>
          <button
            className="rounded-lg p-2 md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </nav>
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden border-t border-black/5 bg-white md:hidden"
            >
              <div className="flex flex-col px-6 py-3">
                {navItems.map(([label, id]) => (
                  <a
                    key={id}
                    href={`#${id}`}
                    onClick={() => setMenuOpen(false)}
                    className="border-b border-black/5 py-3 text-sm font-medium"
                  >
                    {label}
                  </a>
                ))}
                <a
                  href={resumeFile}
                  download
                  className="mt-3 rounded-md bg-accent px-4 py-3 text-center text-sm font-bold text-white"
                >
                  Download CV
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="pt-[73px]">
        <section
          id="home"
          className="section-shell grid min-h-[620px] items-center gap-12 py-20 md:grid-cols-2"
        >
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
          >
            <p className="mb-3 text-sm font-semibold text-muted">Hello, I'm</p>

            <p className="mb-2 text-lg font-bold text-accent">Rajan SM R</p>

            <h1 className="max-w-xl text-5xl font-black leading-[1.05] tracking-tight sm:text-6xl">
              Aspiring Software
              <span className="text-accent"> Engineer</span>
            </h1>

            <p className="mt-6 max-w-lg text-sm leading-7 text-muted sm:text-base">
              Final-year B.E. Electrical and Electronics Engineering student
              graduating in 2027, focused on software development and full-stack
              engineering. I work with Java, JavaScript, React.js and backend
              technologies to build practical, user-focused applications.
              Passionate about problem-solving, continuous learning and
              developing impactful technology solutions.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#contact"
                className="rounded-md bg-accent px-6 py-3 text-sm font-bold text-white shadow-lg shadow-orange-500/20 transition hover:-translate-y-1 hover:bg-orange-700"
              >
                Let's Connect
                <ArrowUpRight className="ml-2 inline" size={16} />
              </a>

              <a
                href="#projects"
                className="rounded-md border border-black/10 px-6 py-3 text-sm font-bold transition hover:border-accent hover:text-accent"
              >
                Explore My Work
              </a>
            </div>

            <div className="mt-9 flex gap-4">
              <a
                className="social"
                href="https://github.com/smrrajan"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <Github size={17} />
              </a>

              <a
                className="social"
                href="https://www.linkedin.com/in/sm-r-rajan-4027862a2/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <Linkedin size={17} />
              </a>

              <a
                className="social"
                href="mailto:smrrajan007@gmail.com"
                aria-label="Email"
              >
                <Mail size={17} />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="relative mx-auto w-full max-w-[390px] justify-self-center"
          >
            <div className="absolute inset-5 rounded-full border-2 border-orange-200"></div>

            <div className="relative aspect-square overflow-hidden rounded-full border-[7px] border-white bg-orange-50 shadow-[0_15px_50px_rgba(255,107,0,.13)]">
              <img
                src={profileImage}
                alt="Rajan - Aspiring Software Engineer"
                className="h-full w-full object-cover object-[50%_0%]"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                  e.currentTarget.nextSibling.style.display = "grid";
                }}
              />

              <div className="absolute inset-0 hidden place-items-center bg-orange-50 text-7xl font-black text-orange-200">
                R
              </div>
            </div>

            <div className="absolute -bottom-3 -right-2 rounded-xl border border-orange-100 bg-white px-4 py-3 shadow-soft">
              <p className="text-xs font-bold text-ink">
                Open to Opportunities
              </p>
              <p className="mt-1 text-[10px] text-muted">
                Software Engineering · 2027
              </p>
            </div>
          </motion.div>
        </section>

        <section
          id="about"
          className="section-shell grid items-center gap-14 py-24 md:grid-cols-2"
        >
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative mx-auto w-full max-w-[420px]"
          >
            <div className="absolute -left-4 -top-4 h-full w-full rounded-3xl border-2 border-orange-200" />
            <div className="relative aspect-[4/4.5] overflow-hidden rounded-3xl bg-orange-50">
              <img
                src={aboutImage}
                alt="Rajan"
                className="h-full w-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
            </div>
            <div className="absolute -bottom-5 -right-4 rounded-xl border border-gray-100 bg-white px-5 py-4 shadow-lg">
              <p className="text-sm font-extrabold text-ink">
                Software Engineer
              </p>
              <p className="mt-1 text-xs text-muted">
                Java & Full-Stack Development
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="mb-3 text-xs font-bold uppercase tracking-[.22em] text-accent">
              A LITTLE ABOUT ME
            </p>
            <h2 className="text-4xl font-black tracking-tight sm:text-5xl">
              About <span className="text-accent">Me.</span>
            </h2>
            <p className="mt-6 text-sm leading-8 text-muted">
              I'm Rajan, pursuing a B.E. in Electrical and Electronics
              Engineering at Alagappa Chettiar Government College of Engineering
              and Technology. I am passionate about software development,
              particularly Java and Full-Stack Engineering. I enjoy building
              AI-driven applications, solving programming challenges and
              developing practical technology solutions.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="rounded-xl border border-gray-100 bg-[#fafafa] p-5">
                <Code2 className="mb-3 text-accent" size={24} />
                <h3 className="text-sm font-bold">Software Development</h3>
                <p className="mt-2 text-xs leading-5 text-muted">
                  Java, JavaScript and Full-Stack technologies.
                </p>
              </div>
              <div className="rounded-xl border border-gray-100 bg-[#fafafa] p-5">
                <BrainCircuit className="mb-3 text-accent" size={24} />
                <h3 className="text-sm font-bold">AI & Innovation</h3>
                <p className="mt-2 text-xs leading-5 text-muted">
                  AI-driven applications and engineering solutions.
                </p>
              </div>
            </div>
          </motion.div>
        </section>

        <section id="skills" className="relative overflow-hidden bg-[#101010] py-24 text-white">
          <div className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-orange-500/10 blur-3xl" />
          <div className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-orange-500/10 blur-3xl" />
          <div className="section-shell">
            <div className="mb-12 text-center">
              <p className="mb-3 text-xs font-bold uppercase tracking-[.22em] text-orange-400">
                WHAT I WORK WITH
              </p>
              <h2 className="text-4xl font-black sm:text-5xl">
                Technical <span className="text-orange-400">Skills.</span>
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/60">
                My technical toolkit includes programming languages, development
                frameworks, databases, core concepts and modern AI tools.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {skillGroups.map(({ title, icon: Icon, skills }, index) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  whileHover={{ y: -5 }}
                  className="group rounded-2xl border border-white/10 bg-white/[.06] p-7 backdrop-blur-sm transition duration-300 hover:-translate-y-2 hover:border-orange-400/60 hover:bg-white/[.1] hover:shadow-2xl hover:shadow-orange-950/30"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-orange-400/15 text-orange-400 transition group-hover:bg-orange-400 group-hover:text-black">
                    <Icon size={25} />
                  </div>
                  <h3 className="mb-5 text-base font-extrabold text-white">
                    {title}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-white/10 bg-black/20 px-3 py-2 text-xs font-semibold text-white/70 transition group-hover:border-orange-400/20 group-hover:text-white"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-7 rounded-2xl border border-orange-400/30 bg-gradient-to-r from-orange-500/15 to-white/[.04] p-7">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-400 text-black">
                  <BrainCircuit size={23} />
                </div>
                <div>
                  <h3 className="font-extrabold text-white">AI Tools & Assistants</h3>
                  <p className="mt-1 text-xs text-white/60">
                    AI-powered development tools
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                {aiTools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-lg border border-white/15 bg-black/20 px-4 py-2.5 text-xs font-bold text-white/70 transition hover:border-orange-400 hover:text-orange-400"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="bg-[#fafafa] py-20">
          <div className="section-shell">
            <SectionHeading
              eyebrow="What I do"
              title="My Services"
              desc="I enjoy creating clean user experiences and practical software solutions, from frontend interfaces to backend functionality."
            />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {services.map(({ icon: Icon, title, desc }) => (
                <motion.div
                  key={title}
                  whileHover={{ y: -7 }}
                  className="rounded-xl border border-black/[.04] bg-white p-6 shadow-soft"
                >
                  <div className="mb-5 inline-flex rounded-lg bg-orange-50 p-3 text-accent">
                    <Icon size={25} />
                  </div>
                  <h3 className="mb-3 text-base font-extrabold">{title}</h3>
                  <p className="text-xs leading-6 text-muted">{desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="bg-[#f7f7f5] py-24">
          <div className="section-shell">
            <div className="mb-14 flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div>
                <p className="mb-3 text-xs font-bold uppercase tracking-[.25em] text-accent">
                  MY PORTFOLIO / SELECTED WORK
                </p>
                <h2 className="text-4xl font-black tracking-tight sm:text-5xl">
                  Featured <span className="text-accent">Projects.</span>
                </h2>
                <p className="mt-4 max-w-lg text-sm leading-7 text-muted">
                  Projects reflecting my interests in software development,
                  AI-powered applications and engineering solutions.
                </p>
              </div>
              <p className="text-sm font-semibold text-gray-400">
                04 SELECTED PROJECTS
              </p>
            </div>

            <div className="mb-10 flex flex-wrap gap-2">
              {categories.map((c) => (
                <button
                  key={c}
                  onClick={() => setFilter(c)}
                  className={`rounded-full border px-5 py-2.5 text-xs font-bold transition-all ${
                    filter === c
                      ? "border-accent bg-accent text-white"
                      : "border-gray-200 bg-white text-gray-600 hover:border-accent hover:text-accent"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>

            <motion.div layout className="grid gap-7 md:grid-cols-12">
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project) => (
                  <motion.article
                    layout
                    key={project.title}
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.35 }}
                    className={`group overflow-hidden rounded-3xl border border-black/[.06] bg-white transition-all duration-300 hover:-translate-y-2 hover:border-orange-300 hover:shadow-[0_24px_60px_rgba(255,107,0,.14)] ${project.number === "01" ? "md:col-span-7" : project.number === "02" ? "md:col-span-5" : "md:col-span-6"}`}
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-orange-50">
                      {project.image ? (
                        <img
                          src={project.image}
                          alt={project.title}
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                          onError={(e) => {
                            e.currentTarget.style.display = "none";
                          }}
                        />
                      ) : (
                        <div className="grid h-full place-items-center bg-gradient-to-br from-orange-50 to-orange-100 text-accent">
                          <BriefcaseBusiness size={48} />
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/5 to-black/10" />
                      <span className="absolute left-5 top-5 rounded-full border border-white/30 bg-black/30 px-4 py-2 text-xs font-bold text-white backdrop-blur-md">
                        PROJECT {project.number}
                      </span>
                      <span className="absolute bottom-5 left-5 rounded-full bg-orange-500 px-3 py-1.5 text-[10px] font-black uppercase tracking-widest text-white">
                        {project.category}
                      </span>
                    </div>
                    <div className="p-6 sm:p-8">
                      <h3 className="text-xl font-extrabold tracking-tight text-ink sm:text-2xl">
                        {project.title}
                      </h3>
                      <div className="mt-6 flex flex-wrap gap-2">
                        {project.tech.map((item) => (
                          <span
                            key={item}
                            className="rounded-full border border-gray-200 bg-gray-50 px-3 py-2 text-[11px] font-semibold text-gray-600 transition group-hover:border-orange-100"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                      <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-5">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex items-center gap-2 text-sm font-extrabold text-ink transition hover:gap-3 hover:text-accent"
                        >
                          Project details <ArrowUpRight size={17} />
                        </button>
                        {project.link && (
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noreferrer"
                            className="text-xs font-bold text-accent transition hover:underline"
                          >
                            {project.linkLabel}
                          </a>
                        )}
                      </div>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>

        <section id="education" className="bg-[#fafafa] py-24">
          <div className="section-shell">
            <SectionHeading
              eyebrow="MY JOURNEY"
              title="Education & Certifications"
              desc="A quick overview of my academic background and professional learning."
            />
            <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
              <motion.article
                whileHover={{ y: -5 }}
                className="rounded-2xl border border-gray-100 bg-white p-7 shadow-soft"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 text-accent">
                  <GraduationCap size={25} />
                </div>
                <p className="text-xs font-bold uppercase tracking-widest text-accent">
                  2023 - Present
                </p>
                <h3 className="mt-3 text-lg font-extrabold">
                  B.E. - Electrical and Electronics Engineering
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted">
                  Alagappa Chettiar Government College of Engineering and Technology
                </p>
                <p className="mt-4 text-sm font-bold">CGPA: 7.28 / 10</p>
              </motion.article>

              <motion.article
                whileHover={{ y: -5 }}
                className="rounded-2xl border border-gray-100 bg-white p-7 shadow-soft"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 text-accent">
                  <GraduationCap size={25} />
                </div>
                <p className="text-xs font-bold uppercase tracking-widest text-accent">
                  2022 - 2023
                </p>
                <h3 className="mt-3 text-lg font-extrabold">
                  Higher Secondary Certificate (HSC)
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted">
                  Nehru Vidhayasalai Higher Secondary School
                </p>
              </motion.article>

              <motion.article
                whileHover={{ y: -5 }}
                className="rounded-2xl border border-gray-100 bg-white p-7 shadow-soft"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 text-accent">
                  <Award size={25} />
                </div>
                <p className="text-xs font-bold uppercase tracking-widest text-accent">
                  2026 - 2027
                </p>
                <h3 className="mt-3 text-lg font-extrabold">
                  Artificial Intelligence and Machine Learning
                </h3>
                <p className="mt-2 text-sm text-muted">IIT HUB</p>
                <p className="mt-3 text-xs leading-6 text-muted">
                  Practical learning in machine learning fundamentals and core algorithms.
                </p>
              </motion.article>

              <motion.article
                whileHover={{ y: -5 }}
                className="rounded-2xl border border-gray-100 bg-white p-7 shadow-soft"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 text-accent">
                  <Award size={25} />
                </div>
                <p className="text-xs font-bold uppercase tracking-widest text-accent">
                  Leadership Program
                </p>
                <h3 className="mt-3 text-lg font-extrabold">
                  Leadership Certification
                </h3>
                <p className="mt-2 text-sm text-muted">
                  CREA - Cent RYLA Emendation Assembly
                </p>
                <p className="mt-3 text-xs leading-6 text-muted">
                  Leadership, communication, teamwork and decision-making training.
                </p>
              </motion.article>
            </div>
          </div>
        </section>

        <section id="terminal" className="bg-[#111827] py-24 text-white">
          <div className="section-shell">
            <SectionHeading
              eyebrow="TRY SOMETHING INTERACTIVE"
              title="Developer Terminal"
              desc="Type a command to explore my profile, skills, projects and education."
            />
            <div className="mx-auto max-w-3xl overflow-hidden rounded-2xl border border-slate-700 bg-[#0b1220] shadow-2xl">
              <div className="flex items-center gap-2 border-b border-slate-700 px-5 py-4">
                <span className="h-3 w-3 rounded-full bg-red-400" />
                <span className="h-3 w-3 rounded-full bg-yellow-400" />
                <span className="h-3 w-3 rounded-full bg-green-400" />
                <span className="ml-2 flex items-center gap-2 text-xs text-slate-400">
                  <TerminalIcon size={14} /> rajan@portfolio:~
                </span>
              </div>
              <div className="min-h-[230px] max-h-[340px] space-y-3 overflow-y-auto p-5 font-mono text-xs sm:text-sm">
                {terminalHistory.map((entry, index) => (
                  <p
                    key={`${index}-${entry.type}`}
                    className={
                      entry.type === "command"
                        ? "text-emerald-300"
                        : "whitespace-pre-wrap leading-6 text-slate-300"
                    }
                  >
                    {entry.type === "command" ? `$ ${entry.text}` : entry.text}
                  </p>
                ))}
              </div>
              <form
                onSubmit={runTerminalCommand}
                className="flex items-center gap-3 border-t border-slate-700 px-5 py-4"
              >
                <span className="font-mono text-sm text-emerald-400">$</span>
                <input
                  value={terminalInput}
                  onChange={(e) => setTerminalInput(e.target.value)}
                  placeholder="Type help and press Enter..."
                  aria-label="Terminal command"
                  className="min-w-0 flex-1 border-0 bg-transparent font-mono text-sm text-white outline-none placeholder:text-slate-500 focus:ring-0"
                />
                <button
                  type="submit"
                  className="rounded-md bg-emerald-500 px-3 py-2 text-xs font-bold text-slate-950 transition hover:bg-emerald-400"
                >
                  Run
                </button>
              </form>
              <div className="flex flex-wrap gap-2 border-t border-slate-700 px-5 py-4">
                {["help", "skills", "projects", "education", "contact", "clear"].map(
                  (command) => (
                    <button
                      key={command}
                      type="button"
                      onClick={() => setTerminalInput(command)}
                      className="rounded-md border border-slate-600 px-3 py-1.5 font-mono text-[11px] text-slate-300 transition hover:border-emerald-400 hover:text-emerald-300"
                    >
                      {command}
                    </button>
                  ),
                )}
              </div>
            </div>
          </div>
        </section>

        <section id="testimonials" className="bg-[#fafafa] py-20">
          <div className="section-shell">
            <SectionHeading
              eyebrow="Kind words"
              title="Testimonials"
              desc="Feedback and encouragement from people I've learned and worked with."
            />
            <div className="mx-auto max-w-3xl rounded-2xl border border-black/[.04] bg-white p-8 shadow-soft sm:p-12">
              <div className="mb-5 text-5xl font-black leading-none text-orange-200">
                “
              </div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={testimonial}
                  initial={{ opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -18 }}
                  transition={{ duration: 0.25 }}
                >
                  <p className="text-base leading-8 text-gray-600 sm:text-lg">
                    {testimonials[testimonial].quote}
                  </p>
                  <div className="mt-7">
                    <p className="font-extrabold">
                      {testimonials[testimonial].name}
                    </p>
                    <p className="mt-1 text-xs text-muted">
                      {testimonials[testimonial].role}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
              <div className="mt-8 flex items-center justify-between">
                <div className="flex gap-2">
                  {testimonials.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setTestimonial(i)}
                      aria-label={`Show testimonial ${i + 1}`}
                      className={`h-2 rounded-full transition-all ${i === testimonial ? "w-8 bg-accent" : "w-2 bg-gray-200"}`}
                    />
                  ))}
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={prevTestimonial}
                    className="rounded-full border p-2 hover:border-accent hover:text-accent"
                    aria-label="Previous testimonial"
                  >
                    <ChevronLeft size={17} />
                  </button>
                  <button
                    onClick={nextTestimonial}
                    className="rounded-full border p-2 hover:border-accent hover:text-accent"
                    aria-label="Next testimonial"
                  >
                    <ChevronRight size={17} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="section-shell py-24">
          <SectionHeading
            eyebrow="Have a project or opportunity?"
            title="Let's Connect"
            desc="Have an internship opportunity, collaboration idea or a question? Send me a message."
          />
          <form
            onSubmit={submitContact}
            className="mx-auto grid max-w-2xl gap-4"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <input
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Your name"
                className="contact-input"
              />
              <input
                required
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="Your email"
                className="contact-input"
              />
            </div>
            <textarea
              required
              rows="5"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Your message"
              className="contact-input resize-y"
            />
            <button
              type="submit"
              disabled={sending}
              className="mx-auto inline-flex items-center rounded-md bg-accent px-7 py-3 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-orange-700 disabled:opacity-50"
            >
              {sending ? "Sending..." : "Send Message"}
              <Send size={15} className="ml-2" />{" "}
            </button>
            {sent && (
              <p className="text-center text-green-600">
                Message sent successfully! Thank you for contacting me.
              </p>
            )}
          </form>
        </section>
      </main>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="fixed inset-0 z-[60] grid place-items-center bg-black/60 px-5 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-dialog-title"
              className="relative w-full max-w-lg overflow-hidden rounded-3xl bg-white shadow-2xl"
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.96 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="bg-gradient-to-br from-orange-500 to-orange-700 p-7 text-white">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="absolute right-5 top-5 rounded-full bg-white/15 p-2 transition hover:bg-white/25"
                  aria-label="Close project details"
                >
                  <X size={18} />
                </button>
                <p className="text-xs font-bold uppercase tracking-[.22em] text-orange-100">
                  Project {selectedProject.number} / {selectedProject.category}
                </p>
                <h2 id="project-dialog-title" className="mt-4 pr-8 text-2xl font-black sm:text-3xl">
                  {selectedProject.title}
                </h2>
              </div>
              <div className="p-7 sm:p-8">
                <p className="text-sm leading-7 text-muted">
                  {selectedProject.desc}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {selectedProject.tech.map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-orange-50 px-3 py-2 text-xs font-bold text-orange-700"
                    >
                      {item}
                    </span>
                  ))}
                </div>
                <div className="mt-7 flex items-center justify-between border-t border-gray-100 pt-5">
                  <span className="text-xs font-semibold text-gray-400">
                    Details available on request
                  </span>
                  {selectedProject.link && (
                    <a
                      href={selectedProject.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-bold text-accent hover:underline"
                    >
                      {selectedProject.linkLabel}
                      <ArrowUpRight size={16} />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <footer className="bg-[#f8f8f8] pt-12">
        <div className="section-shell flex flex-col items-center pb-10 text-center">
          <a href="#home" className="text-2xl font-black tracking-tight">
            RAJAN<span className="text-accent">.</span>
          </a>
          <p className="mt-3 text-xs text-muted">
            Software Developer · Building, learning and improving.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-6">
            {navItems.map(([label, id]) => (
              <a
                key={id}
                href={`#${id}`}
                className="text-xs font-medium text-gray-600 hover:text-accent"
              >
                {label}
              </a>
            ))}
          </div>
          <div className="mt-7 flex gap-4">
            <a
              className="social"
              href="https://github.com/smrrajan"
              aria-label="GitHub"
            >
              <Github size={16} />
            </a>
            <a
              className="social"
              href="https://www.linkedin.com/in/sm-r-rajan-4027862a2/"
              aria-label="LinkedIn"
            >
              <Linkedin size={16} />
            </a>
            <a
              className="social"
              href="mailto:smrrajan007@gmail.com"
              aria-label="Email"
            >
              <Mail size={16} />
            </a>
          </div>
        </div>
        <div className="bg-[#292929] py-4 text-center text-[11px] text-white/70">
          © {new Date().getFullYear()}{" "}
          <span className="font-bold text-orange-400">Rajan</span>. All Rights
          Reserved.
        </div>
      </footer>
    </div>
  );
}

export default App;
