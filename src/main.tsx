import { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import { motion, MotionConfig } from "motion/react";
import {
  Sun,
  Moon,
  Home,
  Briefcase,
  GitPullRequest,
  FolderCode,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Clock,
  ArrowUpRight,
  ChevronDown,
  Search,
  BrainCircuit,
  ArrowUp,
  CodeXml,
  GraduationCap,
  Command,
  Cat,
} from "lucide-react";
import {
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiSupabase,
  SiSocketdotio,
  SiGit,
  SiLinux,
  SiNeovim,
} from "@icons-pack/react-simple-icons";
import Activity from "./Activity";
import "./style.css";

const git = "https://github.com/inputtext";
const social = [
  ["GitHub", git, Github],
  [
    "LinkedIn",
    "https://www.linkedin.com/in/piyush-kanojiya-b78340358",
    Linkedin,
  ],
  ["Email", "mailto:raat131221@gmail.com", Mail],
] as const;
const sections = [
  ["Home", Home],
  ["Experience", Briefcase],
  ["Coursework", GitPullRequest],
  ["Projects", FolderCode],
  ["GitHub", Github],
] as const;
const skills = [
  ["JavaScript", SiJavascript, "#edbb11"],
  ["TypeScript", SiTypescript, "#3178c6"],
  ["React", SiReact, "#32bce3"],
  ["React Native", SiReact, "#4091dd"],
  ["Next.js", SiNextdotjs, "currentColor"],
  ["Node.js", SiNodedotjs, "#58a846"],
  ["Supabase", SiSupabase, "#37c992"],
  ["WebSockets", SiSocketdotio, "currentColor"],
  ["Git", SiGit, "#ef5036"],
  ["Linux", SiLinux, "currentColor"],
  ["Neovim", SiNeovim, "#54a343"],
  ["AI", BrainCircuit, "#9578de"],
] as const;
function Skills() {
  return (
    <section id="Skills">
      <h2>Skills</h2>
      {[skills.slice(0, 6), skills.slice(6)].map((row, i) => (
        <div className="marquee" key={i}>
          <div>
            {[0, 1, 2, 3].map((j) => (
              <div key={j} aria-hidden={j > 0}>
                {row.map(([name, Icon, color]) => (
                  <span key={name}>
                    <Icon size={19} color={color} />
                    {name}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
function Time() {
  const [date, set] = useState(new Date());
  useEffect(() => {
    const id = setInterval(() => set(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  const stamp = (hour12: boolean) =>
    date.toLocaleTimeString("en-US", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12,
    });
  return (
    <>
      <time className="stamp">{stamp(false)}</time>
      <span>
        <Clock size={12} />
        {stamp(true)}
      </span>
    </>
  );
}
const projects = [
  [
    "DevCollective",
    "Developer community",
    "DevCollective",
    "devcollective-app",
    "React TypeScript Supabase WebSockets",
    ["Profile", "Team", "Room", "Code"],
    [
      "Students find mentors and teammates through developer profiles.",
      "Teams plan milestones and track issues in shared workspaces.",
      "Coding rooms let teammates edit and run code together during a call.",
    ],
  ],
  [
    "Flowstate",
    "Workflow automation",
    "Distributed-Workflow-Automation-Job-Scheduling-Platform",
    "flowstate-0fkr",
    "React TypeScript Express BullMQ",
    ["Editor", "API", "Redis", "Worker"],
    [
      "Connect tasks in a visual editor and catch circular dependencies before saving.",
      "Workflows are saved to the signed-in user’s account.",
      "BullMQ schedules jobs in Redis as their dependencies finish.",
    ],
  ],
  [
    "C2PA Analyzer",
    "Media provenance",
    "ai-media-sanitize",
    "c2pa-media-sanitizer",
    "C2PA Metadata AI",
    ["Image", "Metadata", "C2PA", "Report"],
    [
      "Inspect an image for embedded content credentials.",
      "Review provenance and metadata for signs of how a file was created or edited.",
      "Missing credentials alone cannot establish whether an image was AI-generated.",
    ],
  ],
  [
    "StudyCircle",
    "Education / AI",
    "machinecoding/tree/feature/landing-page",
    "studycircle-web",
    "React Clerk Express Groq",
    ["Sign in", "Subject", "Topic", "Chat"],
    [
      "Students can explore a subject map from their dashboard.",
      "Choose a topic and ask the study assistant a question.",
      "Follow-up questions keep the context of the current discussion.",
    ],
  ],
] as const;
function Projects() {
  const [id, set] = useState(0);
  const [title, , repo, host, stack, steps, notes] = projects[id];
  return (
    <section id="Projects">
      <h2>Projects</h2>
      <div className="projects">
        <div className="choices">
          {projects.map(([name, type], i) => (
            <button key={name} onClick={() => set(i)} aria-pressed={id === i}>
              <small>0{i + 1}</small>
              <div>
                {name}
                <small>{type}</small>
              </div>
              {id === i && <ArrowUpRight size={16} />}
            </button>
          ))}
        </div>
        <motion.article
          key={title}
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h3>{title}</h3>
          <div className="steps">
            {steps.map((s, i) => (
              <div key={s}>
                <small>0{i + 1}</small>
                {s}
              </div>
            ))}
          </div>
          <ul>
            {notes.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
          <div className="flex flex-wrap items-center gap-4">
            <small className="mr-auto">{stack}</small>
            <a href={git + "/" + repo}>
              Source <ArrowUpRight />
            </a>
            <a href={"https://" + host + ".onrender.com/"}>
              View Project <ArrowUpRight />
            </a>
          </div>
        </motion.article>
      </div>
      <a className="key mx-auto mt-7" href={git + "?tab=repositories"}>
        View All <ArrowUpRight />
      </a>
    </section>
  );
}
function Journey({ study = false }) {
  const title = study ? "Coursework" : "Experience",
    Icon = study ? GraduationCap : CodeXml;
  return (
    <section id={title}>
      <h2>{title}</h2>
      <details open>
        <summary>
          <i>
            <Icon />
          </i>
          <div>
            <strong>{study ? "Compiler Design" : "DevCollective"}</strong>
            <p>{study ? "Computer Science" : "Developer / Builder"}</p>
          </div>
          <small className="ml-auto">{study ? "Exploring" : "Current"}</small>
          <ChevronDown size={16} />
        </summary>
        {study ? (
          <ul>
            <li>
              I’m using Flex and Bison to turn source code into tokens and parse
              expressions.
            </li>
            <li>
              I’m exploring how LLVM represents a program before generating
              machine code.
            </li>
          </ul>
        ) : (
          <ul>
            <li>
              I build tools for students to find collaborators, plan projects
              and code together.
            </li>
            <li>
              I added live editing, chat and calls to coding rooms so a team can
              debug together.
            </li>
          </ul>
        )}
        <p className="text-xs mb-2">Skills &amp; Technologies</p>
        <div className="flex flex-wrap gap-2">
          {(study ? "LLVM Yacc Bison Flex Lex" : projects[0][4])
            .split(" ")
            .map((t) => (
              <b key={t}>{t}</b>
            ))}
        </div>
      </details>
    </section>
  );
}
function App() {
  const [dark, setDark] = useState(
    document.documentElement.dataset.theme === "dark",
  );
  const [active, setActive] = useState("Home"),
    [query, setQuery] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  function toggle() {
    localStorage.theme = dark ? "light" : "dark";
    document.documentElement.dataset.theme = localStorage.theme;
    setDark(!dark);
  }
  function open() {
    setQuery("");
    dialog.current?.showModal();
  }
  useEffect(() => {
    function keys(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        dialog.current?.open ? dialog.current.close() : open();
      }
    }
    function scroll() {
      const current = sections
        .filter(
          ([name]) =>
            document.getElementById(name)!.getBoundingClientRect().top <
            innerHeight * 0.35,
        )
        .at(-1);
      setActive(
        innerHeight + scrollY >= document.documentElement.scrollHeight - 3
          ? "GitHub"
          : current?.[0] || "Home",
      );
    }
    scroll();
    window.addEventListener("scroll", scroll);
    window.addEventListener("keydown", keys);
    return () => {
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("keydown", keys);
    };
  }, []);
  const Theme = dark ? Moon : Sun;
  const matches = [
    "Home",
    "Skills",
    "Experience",
    "Coursework",
    "Projects",
    "GitHub",
    "Contact",
  ].filter((n) => n.toLowerCase().includes(query.toLowerCase()));
  return (
    <MotionConfig reducedMotion="user">
      <main id="Home">
        <header>
          <div className="banner" />
          <div className="profile">
            <div className="portrait" aria-hidden="true" />
            <div>
              <h1>Piyush Kanojiya</h1>
              <p className="role">Full Stack Developer</p>
              <div className="meta">
                <span>
                  <MapPin size={13} />
                  Nagpur, India
                </span>
                <Time />
              </div>
            </div>
            <div className="controls">
              <button
                className="key"
                onClick={open}
                aria-label="Jump to section"
              >
                <Command size={12} /> K
              </button>
              <button
                className="key"
                onClick={toggle}
                aria-label="Toggle theme"
              >
                <Theme size={16} />
              </button>
            </div>
          </div>
          <ul>
            <li>
              I build full-stack web and mobile apps, from collaborative coding
              rooms to workflow editors.
            </li>
            <li>I’m currently exploring compiler design and LLVM.</li>
          </ul>
          <p className="text-[13px]">
            Here are my <strong>socials</strong>
          </p>
          <div className="flex gap-2 mt-3" id="Contact">
            {social.map(([name, url, Icon]) => (
              <a key={name} className="social" href={url}>
                <Icon />
                {name}
              </a>
            ))}
          </div>
        </header>
        <Skills />
        <Journey />
        <Journey study />
        <Projects />
        <Activity />
        <footer>
          Built by Piyush Kanojiya ·{" "}
          <a href={git}>
            GitHub <ArrowUpRight />
          </a>
          <a className="ml-auto" href="#Home">
            Back to top <ArrowUp />
          </a>
        </footer>
        <nav>
          {sections.map(([name, Icon]) => (
            <a
              key={name}
              href={"#" + name}
              aria-label={name}
              title={name}
              aria-current={active === name ? "location" : undefined}
            >
              {name === active && <motion.span layoutId="indicator" />}
              <Icon size={17} />
            </a>
          ))}
          <button aria-label="Switch theme" onClick={toggle}>
            <Theme size={17} />
          </button>
        </nav>
        <button
          className="cat"
          title="Jump to section"
          aria-label="Quick navigation"
          onClick={open}
        >
          <Cat size={19} />
        </button>
        <dialog
          ref={dialog}
          onClick={(e) => {
            if (e.target === dialog.current) dialog.current.close();
          }}
        >
          <div>
            <label>
              <Search size={17} />
              <input
                placeholder="Jump to…"
                aria-label="Search sections"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && matches.length) {
                    location.hash = matches[0];
                    dialog.current?.close();
                  }
                }}
              />
              <button onClick={() => dialog.current?.close()}>Esc</button>
            </label>
            {matches.map((m) => (
              <a key={m} href={"#" + m} onClick={() => dialog.current?.close()}>
                {m}
                <ArrowUpRight />
              </a>
            ))}
            {!matches.length && <p className="p-4">No matching sections</p>}
          </div>
        </dialog>
      </main>
    </MotionConfig>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
