"use client";

import Image from "next/image";
import { useState } from "react";

type Project = {
  number: string;
  title: string;
  year: string;
  description: string;
  technologies: string[];
  images: string[];
  imageFit?: "cover" | "contain";
  imagePosition?: string;
  github?: string;
};

type GalleryState = {
  title: string;
  images: string[];
  index: number;
} | null;

const skills = [
  "Python",
  "Java",
  "JavaScript",
  "HTML",
  "CSS",
  "React.js",
  "Node.js",
  "MySQL",
  "Git",
  "GitHub",
  "Excel",
  "VS Code",
];

const experiences = [
  {
    role: "Web Development Intern",
    company: "Nxtlogic Software Solution",
    duration: "May 2024 - June 2024",
    mode: "Onsite",
    description:
      "Developed responsive user interfaces for an eCommerce platform using React.js and JavaScript. Worked with reusable components, application state, cross-browser testing and clean coding practices.",
  },
  {
    role: "Artificial Intelligence Intern",
    company: "Rinex Technology",
    duration: "Nov 2024 - Dec 2024",
    mode: "Internship",
    description:
      "Worked on machine learning fundamentals, data preprocessing, exploratory data analysis, model evaluation and AI-based problem-solving approaches.",
  },
];

const projects: Project[] = [
  {
    number: "01",
    title: "Food Cart",
    year: "2025",
    description:
      "A multi-role food ordering web application with dynamic cart management, authentication flow, checkout process, order summary generation and a responsive user interface.",
    technologies: ["React.js", "Vite", "React Router", "Context API"],
    images: [
      "/projects/food-cart-home.png",
      "/projects/food-cart-cart.png",
      "/projects/food-cart-payment.png",
      "/projects/food-cart-success.png",
    ],
    imageFit: "cover",
    imagePosition: "center",
  },
  {
    number: "02",
    title: "Instagram Clone",
    year: "2024",
    description:
      "A responsive Instagram-inspired interface featuring stories, posts, profile sections, navigation, comments and suggestion panels.",
    technologies: ["HTML5", "CSS3", "Flexbox", "CSS Grid"],
    images: ["/projects/instagram-clone.png"],
    imageFit: "cover",
    imagePosition: "top",
  },
  {
    number: "03",
    title: "Flipkart Clone",
    year: "2024",
    description:
      "A responsive eCommerce interface featuring product categories, promotional banners, product listings, shopping sections and navigation.",
    technologies: ["HTML5", "CSS3", "JavaScript"],
    images: ["/projects/flipkart-clone.png"],
    imageFit: "cover",
    imagePosition: "top",
  },
  {
    number: "04",
    title: "Sales Dashboard",
    year: "2024",
    description:
      "An interactive Excel dashboard created to analyze revenue, city-wise performance, product categories, sales representatives and date-wise sales.",
    technologies: [
      "Microsoft Excel",
      "Pivot Tables",
      "Pivot Charts",
      "Slicers",
    ],
    images: ["/projects/sales-dashboard.png"],
    imageFit: "contain",
    imagePosition: "center",
  },
  {
    number: "05",
    title: "Mobile Recharge Billing System",
    year: "2026",
    description:
      "A Python console application for mobile recharge billing with mobile number validation, recharge plan selection, GST calculation, cashback calculation and formatted receipt generation.",
    technologies: ["Python"],
    images: ["/projects/mobile-recharge-billing.png"],
    imageFit: "contain",
    imagePosition: "center",
    github:
      "https://github.com/lakshmipriyad219-os/Mobile-Recharge-Billing-System",
  },
];

const publications = [
  {
    number: "01",
    title:
      "AI-Infused Smart Application Tracking System for Data-Driven Recruitment",
    conference:
      "2025 International Conference on IT Innovation and Knowledge Discovery (ITIKD)",
    date: "April 2025",
    location: "Manama, Bahrain",
  },
  {
    number: "02",
    title:
      "ChirpyNex: An AI-Driven Speech Feature Analysis for Early Neurological Risk Screening",
    conference:
      "2026 9th International Conference on Intelligent Computing and Control Systems (ICICCS)",
    date: "March 2026",
    location: "Erode, India",
  },
];

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Research", href: "#publications" },
  { name: "Contact", href: "#contact" },
];

function GithubIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path d="M12 .7a11.5 11.5 0 0 0-3.64 22.4c.58.1.78-.25.78-.56v-2.2c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.68 1.25 3.34.96.1-.74.4-1.25.73-1.54-2.55-.29-5.23-1.28-5.23-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.04 0 0 .96-.31 3.16 1.18a10.95 10.95 0 0 1 5.76 0c2.19-1.49 3.15-1.18 3.15-1.18.63 1.58.24 2.75.12 3.04.74.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.79.56A11.5 11.5 0 0 0 12 .7Z" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path d="M5.34 3.5A2.34 2.34 0 1 1 .66 3.5a2.34 2.34 0 0 1 4.68 0ZM.94 7h4.8v15.45H.94V7Zm7.63 0h4.6v2.11h.07c.64-1.21 2.2-2.49 4.53-2.49 4.85 0 5.74 3.19 5.74 7.34v8.49h-4.79v-7.53c0-1.8-.03-4.11-2.5-4.11-2.51 0-2.9 1.96-2.9 3.98v7.66H8.57V7Z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path d="M4 4h16v16H4z" />
      <path d="m4 6 8 7 8-7" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

export default function Home() {
  const [gallery, setGallery] = useState<GalleryState>(null);

  function openGallery(project: Project) {
    setGallery({
      title: project.title,
      images: project.images,
      index: 0,
    });
  }

  function closeGallery() {
    setGallery(null);
  }

  function previousImage() {
    setGallery((current) => {
      if (!current) return null;

      const newIndex =
        current.index === 0
          ? current.images.length - 1
          : current.index - 1;

      return {
        ...current,
        index: newIndex,
      };
    });
  }

  function nextImage() {
    setGallery((current) => {
      if (!current) return null;

      const newIndex =
        current.index === current.images.length - 1
          ? 0
          : current.index + 1;

      return {
        ...current,
        index: newIndex,
      };
    });
  }

  return (
    <>
      <main className="min-h-screen overflow-hidden bg-[#070707] text-white">
        {/* NAVBAR */}
        <nav className="fixed top-0 z-50 w-full border-b border-white/[0.08] bg-black/75 backdrop-blur-xl">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
            <a
              href="#home"
              className="text-xl font-bold tracking-tight transition hover:text-purple-300"
            >
              Lakshmipriya
              <span className="text-purple-500">.</span>
            </a>

            <div className="hidden items-center gap-7 lg:flex">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm text-gray-400 transition hover:text-white"
                >
                  {link.name}
                </a>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <a
                href="/Lakshmipriya_D_Resume.pdf"
                download
                className="hidden rounded-full border border-purple-500/60 bg-purple-500/10 px-5 py-2 text-sm font-semibold text-purple-300 transition hover:bg-purple-500 hover:text-white sm:inline-flex"
              >
                Resume
              </a>

              <details className="relative lg:hidden">
                <summary className="cursor-pointer list-none rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-gray-200">
                  Menu
                </summary>

                <div className="absolute right-0 mt-3 w-56 overflow-hidden rounded-2xl border border-white/10 bg-[#101010] p-2 shadow-2xl">
                  {navLinks.map((link) => (
                    <a
                      key={link.name}
                      href={link.href}
                      className="block rounded-xl px-4 py-3 text-sm text-gray-300 transition hover:bg-purple-500/10 hover:text-purple-300"
                    >
                      {link.name}
                    </a>
                  ))}

                  <a
                    href="/Lakshmipriya_D_Resume.pdf"
                    download
                    className="mt-2 block rounded-xl bg-purple-600 px-4 py-3 text-center text-sm font-semibold"
                  >
                    Download Resume
                  </a>
                </div>
              </details>
            </div>
          </div>
        </nav>

        {/* HERO */}
        <section
          id="home"
          className="relative mx-auto flex min-h-screen max-w-7xl scroll-mt-24 items-center px-5 pb-16 pt-32 sm:px-8"
        >
          <div className="pointer-events-none absolute right-[-180px] top-[120px] h-[520px] w-[520px] rounded-full bg-purple-700/20 blur-[150px]" />

          <div className="pointer-events-none absolute bottom-[-100px] left-[-240px] h-[450px] w-[450px] rounded-full bg-blue-800/10 blur-[160px]" />

          <div className="relative z-10 grid w-full items-center gap-16 lg:grid-cols-[1.3fr_0.7fr]">
            <div>
              <div className="fade-up inline-flex items-center gap-2 rounded-full border border-purple-500/20 bg-purple-500/[0.08] px-4 py-2 text-sm text-purple-300">
                <span className="h-2 w-2 rounded-full bg-purple-400" />
                Open to software development opportunities
              </div>

              <p className="fade-up mt-8 text-lg font-medium text-purple-400">
                Hello, I&apos;m
              </p>

              <h1 className="fade-up mt-3 text-5xl font-bold leading-[1.02] tracking-[-0.04em] sm:text-6xl md:text-7xl lg:text-[84px]">
                Lakshmipriya D
              </h1>

              <h2 className="fade-up mt-6 text-2xl font-semibold text-gray-300 sm:text-3xl md:text-4xl">
                Frontend Developer
                <span className="text-purple-400"> & </span>
                Python Enthusiast
              </h2>

              <p className="fade-up mt-7 max-w-3xl text-base leading-8 text-gray-400 sm:text-lg">
                B.Tech Information Technology graduate with hands-on
                experience in responsive web development. Interested in
                frontend development, Python and AI-driven applications.
              </p>

              <div className="fade-up mt-10 flex flex-wrap gap-4">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-full bg-purple-600 px-7 py-3.5 font-semibold transition hover:-translate-y-1 hover:bg-purple-500"
                >
                  View My Work
                  <ArrowIcon />
                </a>

                <a
                  href="/Lakshmipriya_D_Resume.pdf"
                  download
                  className="rounded-full border border-white/15 bg-white/[0.03] px-7 py-3.5 font-semibold text-gray-200 transition hover:border-purple-500 hover:text-purple-300"
                >
                  Download Resume
                </a>
              </div>

              <div className="fade-up mt-9 flex flex-wrap gap-4">
                <a
                  href="https://github.com/lakshmipriyad219-os"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-button"
                >
                  <GithubIcon />
                  GitHub
                </a>

                <a
                  href="https://www.linkedin.com/in/lakshmipriya-d-65a699268/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-button"
                >
                  <LinkedinIcon />
                  LinkedIn
                </a>
              </div>
            </div>

            <div className="fade-up hidden lg:block">
              <div className="relative rounded-[32px] border border-white/10 bg-white/[0.035] p-8 shadow-2xl">
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-purple-400">
                  Profile
                </p>

                <div className="mt-8 space-y-7">
                  <div>
                    <p className="text-sm text-gray-500">Education</p>
                    <p className="mt-1 font-semibold">
                      B.Tech Information Technology
                    </p>
                  </div>

                  <div className="h-px bg-white/10" />

                  <div>
                    <p className="text-sm text-gray-500">CGPA</p>
                    <p className="mt-1 text-2xl font-bold">8.33 / 10</p>
                  </div>

                  <div className="h-px bg-white/10" />

                  <div>
                    <p className="text-sm text-gray-500">Core Interests</p>
                    <p className="mt-1 font-semibold">
                      Frontend · Python · AI
                    </p>
                  </div>

                  <div className="h-px bg-white/10" />

                  <div>
                    <p className="text-sm text-gray-500">Location</p>
                    <p className="mt-1 font-semibold">Tamil Nadu, India</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* STATS */}
        <section className="border-y border-white/[0.07] bg-white/[0.015]">
          <div className="mx-auto grid max-w-7xl grid-cols-2 px-5 sm:px-8 md:grid-cols-4">
            {[
              ["5", "Projects"],
              ["2", "Internships"],
              ["2", "IEEE Publications"],
              ["8.33", "CGPA"],
            ].map(([value, label]) => (
              <div key={label} className="py-8 text-center">
                <p className="text-3xl font-bold">{value}</p>
                <p className="mt-2 text-sm text-gray-500">{label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ABOUT */}
        <section
          id="about"
          className="section-space scroll-mt-24 bg-[#0a0a0a]"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="section-heading">
              <p>About Me</p>
              <h2>Get to know me</h2>
            </div>

            <div className="mt-14 grid gap-14 lg:grid-cols-2">
              <div>
                <p className="text-lg leading-8 text-gray-400">
                  I&apos;m Lakshmipriya D, a B.Tech Information Technology
                  graduate passionate about building responsive and
                  user-friendly web applications.
                </p>

                <p className="mt-6 text-lg leading-8 text-gray-400">
                  I have hands-on experience working with React.js,
                  JavaScript, HTML and CSS through projects and internships.
                  I&apos;m also interested in Python and Artificial
                  Intelligence and enjoy learning technologies through
                  practical implementation.
                </p>

                <p className="mt-6 text-lg leading-8 text-gray-400">
                  My goal is to strengthen my software development skills
                  while contributing to useful real-world products and
                  continuously improving as a developer.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  ["Degree", "B.Tech Information Technology"],
                  [
                    "University",
                    "Kalasalingam Academy of Research and Education",
                  ],
                  ["CGPA", "8.33 / 10"],
                  ["Location", "Tamil Nadu, India"],
                ].map(([label, value]) => (
                  <div key={label} className="info-card">
                    <p className="text-sm text-purple-400">{label}</p>
                    <h3 className="mt-3 font-semibold leading-6">{value}</h3>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="section-space scroll-mt-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="section-heading">
              <p>My Skills</p>
              <h2>Technologies I work with</h2>
            </div>

            <p className="mt-6 max-w-2xl leading-7 text-gray-400">
              Technologies and tools I have used across academic projects,
              personal projects and internship work.
            </p>

            <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {skills.map((skill, index) => (
                <div key={skill} className="skill-card">
                  <span className="text-xs font-semibold text-purple-500">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <p className="mt-4 font-semibold text-gray-200">{skill}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section
          id="experience"
          className="section-space scroll-mt-24 border-y border-white/[0.06] bg-[#0a0a0a]"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="section-heading">
              <p>Experience</p>
              <h2>Internship Experience</h2>
            </div>

            <div className="mt-14 space-y-6">
              {experiences.map((experience, index) => (
                <article key={experience.company} className="experience-card">
                  <div className="flex flex-col justify-between gap-6 md:flex-row">
                    <div className="flex gap-5">
                      <div className="flex h-11 w-11 flex-none items-center justify-center rounded-full border border-purple-500/30 bg-purple-500/10 text-sm font-bold text-purple-400">
                        0{index + 1}
                      </div>

                      <div>
                        <h3 className="text-2xl font-bold">
                          {experience.role}
                        </h3>

                        <p className="mt-2 font-medium text-purple-400">
                          {experience.company}
                        </p>
                      </div>
                    </div>

                    <div className="md:text-right">
                      <p className="font-medium text-gray-300">
                        {experience.duration}
                      </p>

                      <p className="mt-1 text-sm text-gray-500">
                        {experience.mode}
                      </p>
                    </div>
                  </div>

                  <p className="mt-7 max-w-4xl leading-8 text-gray-400">
                    {experience.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="section-space scroll-mt-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end">
              <div>
                <div className="section-heading">
                  <p>Projects</p>
                  <h2>Things I&apos;ve built</h2>
                </div>

                <p className="mt-6 max-w-2xl leading-7 text-gray-400">
                  Selected work demonstrating my frontend, programming and
                  data analysis skills.
                </p>
              </div>

              <a
                href="https://github.com/lakshmipriyad219-os"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-purple-400 transition hover:text-purple-300"
              >
                <GithubIcon />
                View GitHub Profile
              </a>
            </div>

            <div className="mt-14 grid gap-6 md:grid-cols-2">
              {projects.map((project) => (
                <article key={project.title} className="project-card group">
                  <button
                    type="button"
                    onClick={() => openGallery(project)}
                    className="relative mb-7 block h-60 w-full cursor-zoom-in overflow-hidden rounded-2xl border border-white/10 bg-[#111] text-left"
                    aria-label={`View ${project.title} screenshots`}
                  >
                    <Image
                      src={project.images[0]}
                      alt={`${project.title} screenshot`}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className={`transition duration-500 group-hover:scale-[1.02] ${
                        project.imageFit === "contain"
                          ? "object-contain"
                          : "object-cover"
                      } ${
                        project.imagePosition === "top"
                          ? "object-top"
                          : "object-center"
                      }`}
                    />

                    <div className="absolute inset-0 hidden items-end justify-end bg-black/0 p-4 transition group-hover:bg-black/20 sm:flex">
                      <span className="rounded-full border border-white/15 bg-black/70 px-3 py-1.5 text-xs font-medium text-white opacity-0 backdrop-blur transition group-hover:opacity-100">
                        View {project.images.length > 1 ? "Gallery" : "Image"}
                      </span>
                    </div>
                  </button>

                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-purple-400">
                      {project.number}
                    </span>

                    <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-gray-500">
                      {project.year}
                    </span>
                  </div>

                  <h3 className="mt-7 text-2xl font-bold transition group-hover:text-purple-300">
                    {project.title}
                  </h3>

                  <p className="mt-5 leading-7 text-gray-400">
                    {project.description}
                  </p>

                  <div className="mt-8 flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-full border border-white/10 bg-white/[0.035] px-3 py-1.5 text-xs text-gray-400"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>

                  <div className="mt-7 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => openGallery(project)}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-5 py-2.5 text-sm font-semibold text-gray-300 transition hover:border-purple-500/50 hover:text-purple-300"
                    >
                      {project.images.length > 1
                        ? `View ${project.images.length} Screens`
                        : "View Screenshot"}
                    </button>

                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-purple-500/40 bg-purple-500/10 px-5 py-2.5 text-sm font-semibold text-purple-300 transition hover:-translate-y-1 hover:bg-purple-600 hover:text-white"
                      >
                        <GithubIcon />
                        View Code
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* EDUCATION */}
        <section className="section-space border-y border-white/[0.06] bg-[#0a0a0a]">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="section-heading">
              <p>Education</p>
              <h2>Academic Background</h2>
            </div>

            <div className="mt-14 grid gap-6 md:grid-cols-2">
              <article className="education-card">
                <p className="text-sm font-semibold text-purple-400">
                  2022 - 2026
                </p>

                <h3 className="mt-5 text-2xl font-bold">
                  Bachelor of Technology
                </h3>

                <p className="mt-2 text-lg text-gray-300">
                  Information Technology
                </p>

                <p className="mt-6 leading-7 text-gray-400">
                  Kalasalingam Academy of Research and Education
                </p>

                <div className="mt-7 inline-flex rounded-full border border-purple-500/20 bg-purple-500/10 px-4 py-2 text-sm font-semibold text-purple-300">
                  CGPA: 8.33 / 10
                </div>
              </article>

              <article className="education-card">
                <p className="text-sm font-semibold text-purple-400">
                  2021 - 2022
                </p>

                <h3 className="mt-5 text-2xl font-bold">
                  Senior Secondary
                </h3>

                <p className="mt-2 text-lg text-gray-300">
                  Higher Secondary Certificate
                </p>

                <p className="mt-6 leading-7 text-gray-400">
                  Vailankanni Matha Matriculation School
                </p>

                <div className="mt-7 inline-flex rounded-full border border-purple-500/20 bg-purple-500/10 px-4 py-2 text-sm font-semibold text-purple-300">
                  Percentage: 78.9%
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* PUBLICATIONS */}
        <section
          id="publications"
          className="section-space scroll-mt-24"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="section-heading">
              <p>Research</p>
              <h2>IEEE Publications</h2>
            </div>

            <div className="mt-14 grid gap-6 lg:grid-cols-2">
              {publications.map((publication) => (
                <article key={publication.title} className="publication-card">
                  <div className="flex items-center justify-between gap-5">
                    <span className="text-sm font-bold text-purple-400">
                      Publication {publication.number}
                    </span>

                    <span className="text-sm text-gray-500">
                      {publication.date}
                    </span>
                  </div>

                  <h3 className="mt-7 text-xl font-bold leading-8">
                    {publication.title}
                  </h3>

                  <p className="mt-6 leading-7 text-gray-400">
                    {publication.conference}
                  </p>

                  <p className="mt-4 text-sm text-gray-500">
                    {publication.location}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section
          id="contact"
          className="scroll-mt-24 border-t border-white/[0.06] bg-[#0a0a0a] py-28"
        >
          <div className="mx-auto max-w-5xl px-5 text-center sm:px-8">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-purple-400">
              Contact
            </p>

            <h2 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              Let&apos;s build something
              <span className="text-purple-400"> meaningful.</span>
            </h2>

            <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-gray-400">
              I&apos;m open to opportunities where I can contribute my skills,
              gain real-world experience and continue growing as a developer.
            </p>

            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <a
                href="mailto:lakshmipriyad219@gmail.com"
                className="inline-flex items-center gap-2 rounded-full bg-purple-600 px-7 py-3.5 font-semibold transition hover:-translate-y-1 hover:bg-purple-500"
              >
                <MailIcon />
                Email Me
              </a>

              <a
                href="https://www.linkedin.com/in/lakshmipriya-d-65a699268/"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-button"
              >
                <LinkedinIcon />
                LinkedIn
              </a>

              <a
                href="https://github.com/lakshmipriyad219-os"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-button"
              >
                <GithubIcon />
                GitHub
              </a>
            </div>

            <a
              href="/Lakshmipriya_D_Resume.pdf"
              download
              className="mt-9 inline-block text-sm font-medium text-gray-500 underline decoration-purple-500 underline-offset-4 transition hover:text-purple-300"
            >
              Download my resume
            </a>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="border-t border-white/[0.08] bg-black">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-5 py-8 text-sm text-gray-500 sm:px-8 md:flex-row">
            <p>© 2026 Lakshmipriya D. All rights reserved.</p>

            <div className="flex items-center gap-6">
              <a
                href="https://www.linkedin.com/in/lakshmipriya-d-65a699268/"
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-purple-300"
              >
                LinkedIn
              </a>

              <a
                href="https://github.com/lakshmipriyad219-os"
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-purple-300"
              >
                GitHub
              </a>

              <a
                href="#home"
                className="transition hover:text-purple-300"
              >
                Back to top ↑
              </a>
            </div>
          </div>
        </footer>
      </main>

      {/* PROJECT GALLERY */}
      {gallery && (
        <div
          className="fixed inset-0 z-[100] overflow-y-auto bg-black/90 p-3 backdrop-blur-md sm:p-4"
          onClick={closeGallery}
        >
          <div className="flex min-h-full items-start justify-center py-3 sm:items-center sm:py-6">
            <div
              className="relative w-full max-w-6xl rounded-3xl border border-white/10 bg-[#0d0d0d] p-3 shadow-2xl sm:p-6"
              onClick={(event) => event.stopPropagation()}
            >
              {/* GALLERY HEADER */}
              <div className="mb-4 flex items-start justify-between gap-4 sm:mb-5">
                <div>
                  <p className="text-xs font-semibold text-purple-400 sm:text-sm">
                    Project Preview
                  </p>

                  <h3 className="mt-1 text-xl font-bold sm:text-2xl">
                    {gallery.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={closeGallery}
                  className="flex h-10 w-10 flex-none items-center justify-center rounded-full border border-white/10 bg-white/5 text-xl text-gray-300 transition hover:border-purple-500 hover:text-white"
                  aria-label="Close gallery"
                >
                  ×
                </button>
              </div>

              {/* MAIN IMAGE */}
              <div className="relative h-[38vh] min-h-[220px] overflow-hidden rounded-2xl border border-white/10 bg-black sm:h-[55vh] sm:min-h-[300px]">
                <Image
                  src={gallery.images[gallery.index]}
                  alt={`${gallery.title} screenshot ${gallery.index + 1}`}
                  fill
                  sizes="100vw"
                  className="object-contain"
                />
              </div>

              {/* GALLERY CONTROLS */}
              <div className="mt-4 flex items-center justify-between gap-3 sm:mt-5">
                <p className="flex-none text-sm text-gray-500">
                  {gallery.index + 1} / {gallery.images.length}
                </p>

                {gallery.images.length > 1 && (
                  <div className="flex gap-2 sm:gap-3">
                    <button
                      type="button"
                      onClick={previousImage}
                      className="rounded-full border border-white/10 bg-white/5 px-4 py-2.5 text-xs font-semibold text-gray-300 transition hover:border-purple-500/50 hover:text-purple-300 sm:px-5 sm:text-sm"
                    >
                      ← Previous
                    </button>

                    <button
                      type="button"
                      onClick={nextImage}
                      className="rounded-full bg-purple-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-purple-500 sm:px-5 sm:text-sm"
                    >
                      Next →
                    </button>
                  </div>
                )}
              </div>

              {/* THUMBNAILS */}
              {gallery.images.length > 1 && (
                <div className="mt-4 flex gap-3 overflow-x-auto pb-2 sm:mt-5">
                  {gallery.images.map((image, index) => (
                    <button
                      key={image}
                      type="button"
                      onClick={() =>
                        setGallery((current) =>
                          current
                            ? {
                                ...current,
                                index,
                              }
                            : null
                        )
                      }
                      className={`relative h-16 w-24 flex-none overflow-hidden rounded-xl border transition sm:h-20 sm:w-32 ${
                        gallery.index === index
                          ? "border-purple-500"
                          : "border-white/10 hover:border-white/30"
                      }`}
                    >
                      <Image
                        src={image}
                        alt={`${gallery.title} thumbnail ${index + 1}`}
                        fill
                        sizes="128px"
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}