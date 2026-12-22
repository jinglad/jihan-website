import Head from "next/head";
import Image from "next/image";
import { useState } from "react";

const profiles = [
  { name: "GitHub", href: "https://github.com/jinglad" },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/jihan-chowdhury-7135411b4/",
  },
  { name: "Medium", href: "https://medium.com/@jihanchowdhury70" },
];
const projects = [
  {
    company: "Fixlane / RepairWise",
    kind: "AUTOMOTIVE SAAS",
    date: "2025–Present",
    headline: "Making production workflows more reliable.",
    metric: "1,000+",
    metricLabel: "audit events recorded daily",
    body: "Built the repair-order audit system end to end, led three NestJS module migrations, and improved production observability. Own features from architecture and data modeling through release.",
    tags: ["Next.js", "React", "NestJS", "PostgreSQL", "Prisma"],
    image: "/fixlane-live.jpg",
    url: "https://www.fixlane.com/",
    points: [
      "Audit history across orders, tasks, services and parts",
      "Contract-first backend migrations; about 125 audit call sites",
      "Sentry rollout reduced debugging time by about 50%",
    ],
  },
  {
    company: "Carga / OceanSmart",
    kind: "MARITIME SOFTWARE",
    date: "2024–2025",
    headline: "Speeding up complex operational interfaces.",
    metric: "≈50%",
    metricLabel: "lower Schedule View load time",
    body: "Worked across planning, architecture, delivery and maintenance of a maritime operations platform, building APIs, data integrations and responsive interfaces.",
    tags: ["TypeScript", "React", "Node.js", "GraphQL", "Redis"],
    image: "/carga-live.jpg",
    url: "https://carga.com/",
    points: [
      "Optimized complex scheduling workflows",
      "Built backend services and data integrations",
      "Shipped features and resolved production issues",
    ],
  },
  {
    company: "RLDataCoach",
    kind: "GAMING ANALYTICS",
    date: "Astha-IT",
    headline: "Analytics for a global gaming community.",
    metric: "30K+",
    metricLabel: "platform users",
    body: "Built player-facing analytics, secure Epic Games sign-in, multi-file uploads, and subscription workflows for a Rocket League coaching and analytics platform.",
    tags: ["Next.js", "React Query", "Zustand", "Stripe", "PayPal"],
    image: "/datacoach-live.jpg",
    url: "https://www.datacoach.gg/esports/rocket-league",
    points: [
      "Interactive data visualization",
      "Paid membership and subscriptions",
      "User and admin features",
    ],
  },
  {
    company: "Apex",
    kind: "E-COMMERCE",
    date: "Astha-IT",
    headline: "A faster online shopping experience.",
    metric: "0.3s",
    metricLabel: "frontend load time after optimization",
    body: "Improved storefront performance and delivered customer and admin features, including navigation, product sliders, shopping cart and order flows.",
    tags: ["Next.js", "React Query", "Tailwind CSS", "Zustand"],
    image: "/apex-live.jpg",
    url: "https://apex4u.com/",
    points: [
      "Frontend performance optimization",
      "Shopping and order flows",
      "Admin workflows",
    ],
  },
];
const roles = [
  {
    title: "Senior Software Engineer",
    company: "Fixlane (RepairWise)",
    date: "Dec 2025 – Present",
    location: "Remote · US team",
    description:
      "Own full-stack features and technical migrations on a production repair-order platform, with a focus on clear architecture, observability, quality and reliability.",
  },
  {
    title: "Software Engineer",
    company: "Carga (OceanSmart)",
    date: "Oct 2024 – Dec 2025",
    location: "Remote · US team, via Astha-IT",
    description:
      "Delivered backend services, APIs, frontend features and data integrations for a maritime operations product. Improved performance and reliability of existing workflows.",
  },
  {
    title: "Software Engineer IV",
    company: "Astha-IT",
    date: "Jul 2022 – Dec 2025",
    location: "Bangladesh",
    description:
      "Built and improved SaaS analytics, e-commerce and document-processing products, and mentored developers through code review and problem solving.",
  },
  {
    title: "Software Engineer",
    company: "Inverse.AI",
    date: "Oct 2021 – Apr 2022",
    location: "Bangladesh",
    description:
      "Developed responsive Next.js applications for online grocery and noise reduction products.",
  },
  {
    title: "Earlier engineering roles",
    company: "Urbanstop · Abasas Technologies",
    date: "Mar 2020 – Jul 2021",
    location: "Bangladesh / remote",
    description:
      "Built web applications, booking experiences, custom WordPress themes and internal tools.",
  },
];
const skills = [
  {
    title: "Frontend",
    words: [
      "React",
      "Next.js",
      "TypeScript",
      "TanStack Query",
      "Zustand",
      "Tailwind CSS",
      "React Native",
    ],
  },
  {
    title: "Backend & data",
    words: [
      "Node.js",
      "NestJS",
      "Express",
      "Fastify",
      "REST",
      "GraphQL",
      "PostgreSQL",
      "Prisma",
      "Supabase",
      "Redis",
      "MongoDB",
    ],
  },
  {
    title: "Delivery & quality",
    words: [
      "Docker",
      "Sentry",
      "Vercel",
      "GitHub",
      "Trigger.dev",
      "Playwright",
      "Jest",
      "Vitest",
      "CI/CD",
    ],
  },
];

export default function Home() {
  const [menu, setMenu] = useState(false);
  return (
    <>
      <Head>
        <title>Jihan Chowdhury — Senior Full-Stack Engineer</title>
        <meta
          name="description"
          content="Senior full-stack software engineer in Bangladesh. 6+ years building reliable production web applications with TypeScript, React, Next.js, Node.js and PostgreSQL."
        />
        <meta
          property="og:title"
          content="Jihan Chowdhury — Senior Full-Stack Engineer"
        />
        <meta
          property="og:description"
          content="Production engineering, full-stack product ownership and measurable outcomes. Open to remote opportunities."
        />
        <meta property="og:type" content="website" />
        <meta name="theme-color" content="#101b2a" />
      </Head>
      <a className="skip-link" href="#about">
        Skip to content
      </a>
      <header className="nav-shell">
        <div className="nav wrap">
          <a className="brand" href="#hero">
            <span className="mark">JC</span>
            <span>Jihan Chowdhury</span>
          </a>
          <button
            type="button"
            className="nav-toggle"
            aria-expanded={menu}
            aria-controls="main-nav"
            onClick={() => setMenu(!menu)}
          >
            {menu ? "Close" : "Menu"}
          </button>
          <nav
            className={menu ? "open" : ""}
            id="main-nav"
            aria-label="Main navigation"
          >
            {[
              ["Work", "projects"],
              ["Experience", "experience"],
              ["Skills", "skills"],
              ["Contact", "contact"],
            ].map(([name, id]) => (
              <a key={id} href={"#" + id} onClick={() => setMenu(false)}>
                {name}
              </a>
            ))}
          </nav>
          <a className="nav-contact" href="mailto:jihanchowdhury70@gmail.com">
            Get in touch
          </a>
        </div>
      </header>
      <main id="hero">
        <section id="about" className="hero wrap">
          <div className="hero-copy">
            <div className="status">
              <i /> Open to remote engineering roles
            </div>
            <p className="eyebrow">
              Senior full-stack engineer · Bangladesh, UTC+6
            </p>
            <h1>
              Build software.
              <br />
              Make it <em>work better.</em>
            </h1>
            <p className="lead">
              I’m Jihan, a senior engineer with 6+ years of experience shipping
              production web applications. I design reliable backends, build
              intuitive interfaces, and own features all the way to production.
            </p>
            <p className="sublead">
              Working with US-based product teams remotely since 2024. My core
              stack is TypeScript, React, Next.js, Node.js and PostgreSQL.
            </p>
            <div className="actions">
              <a className="button primary" href="#projects">
                Explore my work
              </a>
              <a
                className="button secondary"
                href="mailto:jihanchowdhury70@gmail.com"
              >
                Contact me
              </a>
            </div>
            <div className="hero-socials">
              {profiles.map((p) => (
                <a key={p.name} href={p.href} target="_blank" rel="noreferrer">
                  {p.name}
                </a>
              ))}
            </div>
          </div>
          <div className="hero-visual">
            <div className="portrait">
              <Image
                priority
                src="/jin.jpg"
                alt="Jihan Chowdhury"
                fill
                sizes="(max-width: 700px) 90vw, 400px"
                style={{ objectFit: "cover", objectPosition: "center 75%" }}
              />
            </div>
            <div className="portrait-info">
              <div>
                <strong>Jihan Chowdhury</strong>
                <span>Senior Full-Stack Engineer</span>
              </div>
              <span className="portrait-location">BD · UTC+6</span>
            </div>
          </div>
        </section>
        <div
          className="metrics wrap"
          aria-label="Selected engineering outcomes"
        >
          <div>
            <strong>6+</strong>
            <span>Years of experience</span>
          </div>
          <div>
            <strong>1,000+</strong>
            <span>Daily audit events at Fixlane</span>
          </div>
          <div>
            <strong>≈50%</strong>
            <span>Schedule View load-time reduction</span>
          </div>
          <div>
            <strong>30K+</strong>
            <span>RLDataCoach users</span>
          </div>
        </div>
        <section className="section wrap" id="projects">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Selected work</p>
              <h2>Engineering in production.</h2>
            </div>
            <p>
              Real product outcomes, from architecture and performance to
              customer experience.
            </p>
          </div>
          <div className="project-grid">
            {projects.map((p) => (
              <article className="project" key={p.company}>
                <a className="project-media" href={p.url} target="_blank" rel="noreferrer" aria-label={`Visit ${p.company} website (opens in a new tab)`}>
                  <Image
                    src={p.image}
                    alt={`Screenshot of ${p.company}'s public website`}
                    fill
                    sizes="(max-width: 700px) 90vw, 45vw"
                    style={{ objectFit: "cover", objectPosition: "center top" }}
                  />
                </a>
                <div className="project-body">
                  <div className="project-kicker">
                    <span>{p.kind}</span>
                    <span>{p.date}</span>
                  </div>
                  <h3>{p.company}</h3>
                  <a className="project-link" href={p.url} target="_blank" rel="noreferrer">Visit public website</a>
                  <h4>{p.headline}</h4>
                  <div className="project-metric">
                    <strong>{p.metric}</strong>
                    <span>{p.metricLabel}</span>
                  </div>
                  <p>{p.body}</p>
                  <ul className="project-points">
                    {p.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <ul className="tags" aria-label="Technologies">
                    {p.tags.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
          <p className="project-note">
            Also built One Quality Solutions, a pharmaceutical training and
            payments platform, and Amjadia, an inventory and sales management
            application.
          </p>
        </section>
        <section className="section experience-band" id="experience">
          <div className="wrap">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Career</p>
                <h2>Experience & ownership.</h2>
              </div>
              <p>
                From early web development to senior product engineering and
                technical leadership.
              </p>
            </div>
            <div className="timeline">
              {roles.map((r) => (
                <article className="role" key={r.company}>
                  <div className="role-meta">
                    <strong>{r.date}</strong>
                    <span>{r.location}</span>
                  </div>
                  <div>
                    <h3>{r.title}</h3>
                    <p className="company">{r.company}</p>
                    <p>{r.description}</p>
                  </div>
                </article>
              ))}
            </div>
            <div className="education">
              <span>EDUCATION</span>
              <strong>B.Sc. in Computer Science & Engineering</strong>
              <span>Sylhet Engineering College · 2018–2022</span>
            </div>
          </div>
        </section>
        <section className="section wrap" id="skills">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Technical toolkit</p>
              <h2>Built across the stack.</h2>
            </div>
            <p>
              Hands-on technologies for shipping maintainable, scalable
              applications.
            </p>
          </div>
          <div className="skill-grid">
            {skills.map((s) => (
              <article className="skill-card" key={s.title}>
                <h3>{s.title}</h3>
                <ul className="tags">
                  {s.words.map((w) => (
                    <li key={w}>{w}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <div className="principles">
            <div>
              <h3>Reliable by design</h3>
              <p>
                Written architecture decisions, contract-first migrations,
                production debugging and clear acceptance criteria.
              </p>
            </div>
            <div>
              <h3>Build and teach</h3>
              <p>
                I also run Jihan Codes, a Bangla-language channel on coding and
                system design for developers.
              </p>
            </div>
          </div>
        </section>
        <section id="contact" className="contact">
          <div className="wrap contact-inner">
            <div>
              <p className="eyebrow">Let’s talk</p>
              <h2>
                Looking for your next
                <br />
                senior engineer?
              </h2>
              <p>
                I’m open to remote full-stack, frontend and backend engineering
                roles.
              </p>
            </div>
            <div className="contact-links">
              <a
                className="button primary"
                href="mailto:jihanchowdhury70@gmail.com"
              >
                Email me
              </a>
              <a href="mailto:jihanchowdhury70@gmail.com">
                jihanchowdhury70@gmail.com
              </a>
              <div>
                {profiles.map((p) => (
                  <a
                    key={p.name}
                    href={p.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {p.name}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="wrap footer">
        <span>© {new Date().getFullYear()} Jihan Chowdhury</span>
        <a href="#hero">Back to top</a>
      </footer>
    </>
  );
}
