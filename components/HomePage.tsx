"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import type { CareerItem, NewsItem } from "@/lib/firebase";
import { GlassButton, GlassFilter, SocialGlassDock, type SocialLink } from "@/components/ui/liquid-glass";
import { SplineScene } from "@/components/ui/spline-scene";
import { Spotlight } from "@/components/ui/spotlight";

const isFirebaseConfigured = Boolean(
  process.env.NEXT_PUBLIC_FIREBASE_API_KEY &&
    process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID &&
    process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
);

const divisions = [
  {
    index: "01",
    name: "ZDHOORKYA",
    label: "Advanced Systems",
    copy: "Engineering resilient systems for the infrastructure challenges that define the next century.",
    note: "SYSTEMS / INFRASTRUCTURE",
    href: "https://zdhoorkya.com",
  },
  {
    index: "02",
    name: "PRIMPLA AI",
    label: "Intelligence",
    copy: "Developing applied intelligence that expands human capability across industries and borders.",
    note: "INTELLIGENCE / RESEARCH",
    href: "https://primpla.com",
  },
  {
    index: "03",
    name: "ECLYPSA Mobility",
    label: "Movement",
    copy: "Reimagining how people, goods, and cities move through a connected, autonomous world.",
    note: "MOBILITY / LOGISTICS",
    comingSoon: true,
  },
  {
    index: "04",
    name: "ECLYPSA Aerospace",
    label: "Beyond Earth",
    copy: "Building the platforms and technologies that move civilization beyond familiar limits.",
    note: "AEROSPACE / EXPLORATION",
    comingSoon: true,
  },
  {
    index: "05",
    name: "ECLYPSA Energy",
    label: "Power",
    copy: "Advancing dependable energy systems for a world that cannot afford to stand still.",
    note: "ENERGY / RESILIENCE",
    comingSoon: true,
  },
  {
    index: "06",
    name: "ECLYPSA Capital",
    label: "Scale",
    copy: "Allocating patient capital to ambitious ideas with the power to compound for generations.",
    note: "CAPITAL / GROWTH",
    comingSoon: true,
  },
];

const timeline = [
  {
    year: "2026",
    title: "Foundation",
    copy: "A unified platform for enduring companies, built with uncommon patience.",
  },
  {
    year: "2030",
    title: "Acceleration",
    copy: "Multiple industries begin to converge through shared intelligence and infrastructure.",
  },
  {
    year: "2040",
    title: "Expansion",
    copy: "The ecosystem scales across borders, connecting new markets and new frontiers.",
  },
  {
    year: "2050",
    title: "Legacy",
    copy: "A generation of category-defining companies built to serve the century ahead.",
  },
];

const defaultNews: NewsItem[] = [
  {
    id: "01",
    category: "Perspective",
    date: "06.01.2026",
    title: "Building For The Long Term Is A Competitive Advantage.",
    excerpt:
      "A note on patient architecture, generational thinking, and the systems tomorrow requires.",
  },
  {
    id: "02",
    category: "Ecosystem",
    date: "05.18.2026",
    title: "The Case For Connected Industry.",
    excerpt:
      "Why the next generation of companies will be measured by the strength of their relationships.",
  },
  {
    id: "03",
    category: "Dispatch",
    date: "04.29.2026",
    title: "A New Standard For Ambition.",
    excerpt:
      "Scale is not a finish line. It is a responsibility to make each decision count.",
  },
];

const defaultCareers: CareerItem[] = [
  { id: "01", title: "Strategic Initiatives Lead", location: "Global", type: "Full-time" },
  { id: "02", title: "Applied Intelligence Engineer", location: "Bengaluru", type: "Full-time" },
  { id: "03", title: "Design Systems Director", location: "Global", type: "Full-time" },
  { id: "04", title: "Investment Associate", location: "Mumbai", type: "Full-time" },
];

const eclypsaSocialLinks: SocialLink[] = [
  { platform: "pinterest", label: "ZDHOORKYA on Pinterest", href: "https://www.pinterest.com/zdhoorkya/" },
  { platform: "instagram", label: "ZDHOORKYA on Instagram", href: "https://www.instagram.com/zdhoorkya/" },
  { platform: "x", label: "ZDHOORKYA on X", href: "https://x.com/zdhoorkya" },
];

const primplaSocialLinks: SocialLink[] = [
  { platform: "instagram", label: "PRIMPLA AI on Instagram", href: "https://www.instagram.com/primplaai/" },
  { platform: "x", label: "PRIMPLA AI on X", href: "https://x.com/primplaai" },
];

const heroSplineScene = "https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode";

const navItems = [
  ["Socials", "#socials"],
  ["Ecosystem", "#ecosystem"],
  ["Vision", "#vision"],
  ["Impact", "#impact"],
  ["Newsroom", "#newsroom"],
  ["Careers", "#careers"],
];

function splitLetters(text: string) {
  return text.split("").map((character, index) => (
    <span className="hero-char" key={`${character}-${index}`} aria-hidden="true">
      {character === " " ? "\u00A0" : character}
    </span>
  ));
}

function splitTypewriterText(text: string) {
  return text.split("").map((character, index) => (
    <span className="typewriter-char" key={`${character}-${index}`} aria-hidden="true">
      {character === " " ? "\u00A0" : character}
    </span>
  ));
}

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 18 18"
    >
      <path d="M3 15 15 3M7 3h8v8" stroke="currentColor" strokeLinecap="round" />
    </svg>
  );
}

export default function HomePage() {
  const root = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [headerSolid, setHeaderSolid] = useState(false);
  const [contactState, setContactState] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );
  const [news, setNews] = useState(defaultNews);
  const [careers, setCareers] = useState(defaultCareers);

  useEffect(() => {
    void import("@/lib/firebase").then(({ fetchCareers, fetchNews, initializeAnalytics }) => {
      void initializeAnalytics();
      void fetchNews()
        .then((items) => items.length && setNews(items))
        .catch(() => undefined);
      void fetchCareers()
        .then((items) => items.length && setCareers(items))
        .catch(() => undefined);
    });
  }, []);

  useEffect(() => {
    const onScroll = () => setHeaderSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
    const context = gsap.context(() => {
      if (reducedMotion) return;

      gsap.from(".hero-char", {
        yPercent: 125,
        opacity: 0,
        rotateX: -48,
        stagger: 0.035,
        duration: 1.25,
        ease: "power4.out",
        delay: 0.18,
      });

      gsap.from(".hero-enter", {
        y: 24,
        opacity: 0,
        stagger: 0.09,
        duration: 1,
        ease: "power3.out",
        delay: 0.75,
      });

      gsap.to(".hero-symbol", {
        yPercent: 22,
        rotate: 7,
        scale: 1.08,
        ease: "none",
        scrollTrigger: {
          trigger: "#hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.utils.toArray<HTMLElement>(".reveal").forEach((element) => {
        gsap.from(element, {
          y: 46,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start: "top 88%",
          },
        });
      });

      gsap.from(".intro-word", {
        yPercent: 110,
        opacity: 0,
        stagger: 0.1,
        duration: 1.1,
        ease: "power4.out",
        scrollTrigger: {
          trigger: ".intro-title",
          start: "top 78%",
        },
      });

      gsap.utils.toArray<HTMLElement>(".stat-value").forEach((element) => {
        const value = Number(element.dataset.value ?? 0);
        const suffix = element.dataset.suffix ?? "";
        const proxy = { value: 0 };
        gsap.to(proxy, {
          value,
          duration: 1.8,
          ease: "power3.out",
          onUpdate: () => {
            element.textContent = `${Math.round(proxy.value)}${suffix}`;
          },
          scrollTrigger: {
            trigger: element,
            start: "top 88%",
          },
        });
      });

      gsap.fromTo(
        ".typewriter-char",
        { opacity: 0.08 },
        {
          opacity: 1,
          stagger: 0.045,
          ease: "none",
          scrollTrigger: {
            trigger: ".impact-statement",
            start: "top 82%",
            end: "bottom 48%",
            scrub: 0.65,
          },
        },
      );

      if (!coarsePointer) {
        const track = document.querySelector<HTMLElement>(".ecosystem-track");
        if (track) {
          const horizontal = () => Math.max(0, track.scrollWidth - window.innerWidth + 72);
          gsap.to(track, {
            x: () => -horizontal(),
            ease: "none",
            scrollTrigger: {
              trigger: ".ecosystem-pin",
              start: "top top",
              end: () => `+=${horizontal() + window.innerHeight * 0.7}`,
              pin: true,
              scrub: 0.8,
              invalidateOnRefresh: true,
            },
          });
        }

        document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((element) => {
          const move = (event: MouseEvent) => {
            const rect = element.getBoundingClientRect();
            gsap.to(element, {
              x: (event.clientX - rect.left - rect.width / 2) * 0.16,
              y: (event.clientY - rect.top - rect.height / 2) * 0.16,
              duration: 0.35,
              ease: "power2.out",
            });
          };
          const leave = () => gsap.to(element, { x: 0, y: 0, duration: 0.5, ease: "power3.out" });
          element.addEventListener("mousemove", move);
          element.addEventListener("mouseleave", leave);
        });
      }
    }, root);

    if (reducedMotion) return () => context.revert();

    const lenis = new Lenis({
      duration: coarsePointer ? 0.85 : 1.18,
      smoothWheel: !coarsePointer,
      touchMultiplier: 1.05,
    });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      context.revert();
    };
  }, []);

  const scrollTo = (selector: string) => {
    setMenuOpen(false);
    document.querySelector(selector)?.scrollIntoView({ behavior: "smooth" });
  };

  const handleContact = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setContactState("sending");

    try {
      const { submitContact } = await import("@/lib/firebase");
      await submitContact({
        name: String(data.get("name") ?? ""),
        email: String(data.get("email") ?? ""),
        company: String(data.get("company") ?? ""),
        message: String(data.get("message") ?? ""),
      });
      form.reset();
      setContactState("sent");
    } catch {
      setContactState("error");
    }
  };

  return (
    <div ref={root}>
      <GlassFilter />
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <header className={`site-header ${headerSolid || menuOpen ? "is-solid" : ""}`}>
        <a href="#hero" className="brand-link" aria-label="ECLYPSA Global home">
          <Image
            className="brand-wordmark"
            src="/brand/wordmark-black.png"
            width={1125}
            height={68}
            priority
            alt="ECLYPSA Global"
          />
        </a>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {navItems.map(([label, href]) => (
            <button key={label} onClick={() => scrollTo(href)}>
              {label}
            </button>
          ))}
        </nav>
        <button
          className={`menu-toggle ${menuOpen ? "is-open" : ""}`}
          type="button"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            <div className="mobile-menu-meta">ECLYPSA / GLOBAL OPERATIONS</div>
            <nav aria-label="Mobile navigation">
              {navItems.map(([label, href], index) => (
                <motion.button
                  key={label}
                  onClick={() => scrollTo(href)}
                  initial={{ opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + index * 0.07, duration: 0.5 }}
                >
                  <span>0{index + 1}</span>
                  {label}
                </motion.button>
              ))}
            </nav>
            <div className="mobile-menu-footer">
              <span>INDIA / GLOBAL</span>
              <span>2026 — 2050</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main id="main-content">
        <section className="hero hero-enhanced" id="hero">
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-symbol" aria-hidden="true">
            <Image src="/brand/mark-black.png" fill priority sizes="(max-width: 767px) 66vw, 38vw" alt="" />
          </div>
          <div className="hero-top hero-enter">
            <span>INDEPENDENT GLOBAL ENTERPRISE</span>
            <span>EST. MMXXVI</span>
          </div>
          <div className="hero-content">
            <div className="hero-copy">
              <p className="eyebrow hero-enter">BUILDING INDUSTRIES THAT SHAPE TOMORROW</p>
              <h1 aria-label="ECLYPSA GLOBAL">
                <span className="hero-line">{splitLetters("ECLYPSA")}</span>
                <span className="hero-line">{splitLetters("GLOBAL")}</span>
              </h1>
              <div className="hero-bottom hero-enter">
                <p>
                  A global ecosystem of companies built to endure, expand, and move civilization
                  forward.
                </p>
                <div className="hero-actions">
                  <button className="button button-dark" data-magnetic onClick={() => scrollTo("#ecosystem")}>
                    <span>Explore Ecosystem</span>
                    <Arrow />
                  </button>
                  <button className="button button-light" data-magnetic onClick={() => scrollTo("#vision")}>
                    <span>Our Vision</span>
                    <Arrow />
                  </button>
                </div>
              </div>
              <div className="hero-socials hero-enter" aria-label="ECLYPSA social links">
                <div>
                  <span className="hero-social-label">ZDHOORKYA / ECLYPSA SIGNAL</span>
                  <SocialGlassDock links={eclypsaSocialLinks} />
                </div>
                <div>
                  <span className="hero-social-label">PRIMPLA AI SIGNAL</span>
                  <SocialGlassDock links={primplaSocialLinks} />
                </div>
              </div>
            </div>
            <div className="hero-spline-card hero-enter" aria-label="Interactive ECLYPSA 3D command scene">
              <Spotlight className="-top-44 left-0 md:left-32 md:-top-24" fill="white" />
              <div className="hero-spline-meta">
                <span>LIVE ECOSYSTEM INTERFACE</span>
                <span>AI / MOBILITY / ENERGY</span>
              </div>
              <div className="hero-spline-stage">
                <SplineScene scene={heroSplineScene} className="h-full w-full" />
              </div>
              <div className="hero-spline-footer">
                <span>GLOBAL COMMAND SURFACE</span>
                <GlassButton href="https://zdhoorkya.com">Enter ZDHOORKYA</GlassButton>
              </div>
            </div>
          </div>
          <div className="hero-aside hero-enter">
            <span>SCROLL TO EXPLORE</span>
            <i />
          </div>
        </section>

        <section className="intro section-shell">
          <p className="section-index reveal">01 / A LONGER HORIZON</p>
          <div className="intro-grid">
            <h2 className="intro-title" aria-label="We Build For The Next Century.">
              {["WE", "BUILD", "FOR", "THE", "NEXT", "CENTURY."].map((word) => (
                <span className="intro-mask" key={word}>
                  <span className="intro-word">{word}</span>
                </span>
              ))}
            </h2>
            <div className="intro-note reveal">
              <p>
                The future is not inherited. It is engineered with clarity, discipline, and the
                courage to invest beyond the next quarter.
              </p>
              <span>ECLYPSA / MANIFESTO 001</span>
            </div>
          </div>
          <div className="marquee" aria-hidden="true">
            <div className="marquee-track">
              <span>INTELLIGENCE</span><i /> <span>MOBILITY</span><i /> <span>AEROSPACE</span><i />
              <span>ENERGY</span><i /> <span>CAPITAL</span><i /> <span>INTELLIGENCE</span><i />
              <span>MOBILITY</span><i /> <span>AEROSPACE</span><i /> <span>ENERGY</span><i />
              <span>CAPITAL</span><i />
            </div>
          </div>
        </section>

        <section className="social-section section-shell" id="socials">
          <div className="social-section-heading reveal">
            <p className="section-index">02 / SOCIAL SIGNALS</p>
            <h2>Follow the ecosystem.</h2>
            <p>
              Official social channels for ECLYPSA&apos;s operating network and PRIMPLA AI&apos;s
              independent intelligence signal.
            </p>
          </div>
          <div className="social-grid">
            <article className="social-card reveal">
              <div>
                <span>ZDHOORKYA / ECLYPSA</span>
                <h3>Global build signals.</h3>
                <p>Pinterest, Instagram, and X updates from the core ECLYPSA operating network.</p>
              </div>
              <SocialGlassDock links={eclypsaSocialLinks} />
            </article>
            <article className="social-card social-card-dark reveal">
              <div>
                <span>PRIMPLA AI</span>
                <h3>AI research signal.</h3>
                <p>Dedicated Instagram and X channels for PRIMPLA AI announcements and product direction.</p>
              </div>
              <SocialGlassDock links={primplaSocialLinks} />
            </article>
          </div>
        </section>

        <section className="ecosystem" id="ecosystem">
          <div className="ecosystem-pin">
            <div className="ecosystem-heading section-shell">
              <div>
                <p className="section-index">03 / THE ECOSYSTEM</p>
                <h2>One vision.<br />Many frontiers.</h2>
              </div>
              <p>
                Six divisions. One operating philosophy. Each built for the challenges that matter
                next.
              </p>
            </div>
            <div className="ecosystem-track">
              {divisions.map((division) => {
                const cardContent = (
                  <>
                  <div className="division-card-top">
                    <span>{division.index}</span>
                    <span>{division.comingSoon ? "COMING SOON" : division.note}</span>
                  </div>
                  <div className="division-card-main">
                    <p>{division.label}</p>
                    <h3>{division.name}</h3>
                    <div className="division-card-line" />
                    <p className="division-copy">{division.copy}</p>
                  </div>
                  <div className="division-card-bottom">
                    <span>{division.href ? "VISIT WEBSITE" : "PROJECT COMING SOON"}</span>
                    {division.href ? <Arrow /> : <i aria-hidden="true" />}
                  </div>
                  </>
                );

                return division.href ? (
                  <a
                    className="division-card division-card-link"
                    href={division.href}
                    key={division.name}
                    aria-label={`Visit ${division.name} website`}
                  >
                    {cardContent}
                  </a>
                ) : (
                  <article className="division-card is-coming-soon" key={division.name}>
                    {cardContent}
                  </article>
                );
              })}
              <div className="ecosystem-end">
                <Image src="/brand/mark-black.png" width={569} height={813} alt="" />
                <p>BUILT TO COMPOUND.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="vision" id="vision">
          <div className="vision-orbit orbit-one" aria-hidden="true" />
          <div className="vision-orbit orbit-two" aria-hidden="true" />
          <div className="vision-mark" aria-hidden="true">
            <Image src="/brand/mark-white.png" fill sizes="38vw" alt="" />
          </div>
          <div className="section-shell vision-inner">
            <div className="vision-heading reveal">
              <p className="section-index">04 / OUR VISION</p>
              <h2>A CENTURY,<br /><em>IN MOTION.</em></h2>
              <p>
                We measure progress differently: in decades of consequence, not moments of
                attention.
              </p>
            </div>
            <div className="timeline">
              {timeline.map((step) => (
                <article className="timeline-step reveal" key={step.year}>
                  <div className="timeline-year">{step.year}</div>
                  <div>
                    <span>{step.title}</span>
                    <p>{step.copy}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="impact section-shell" id="impact">
          <div className="impact-heading reveal">
            <div>
              <p className="section-index">05 / GLOBAL IMPACT</p>
              <h2>BUILT HERE.<br /><em>DESIGNED FOR EVERYWHERE.</em></h2>
            </div>
            <p>
              ECLYPSA connects disciplined thinking with global opportunity. The network is only
              beginning.
            </p>
          </div>
          <div className="impact-statement" aria-label="From India to the world. We build to endure.">
            <span className="impact-statement-line">
              {splitTypewriterText("FROM INDIA TO THE WORLD.")}
            </span>
            <span className="impact-statement-line impact-statement-line-serif">
              {splitTypewriterText("WE BUILD TO ENDURE.")}
            </span>
            <span className="typewriter-cursor" aria-hidden="true" />
          </div>
          <div className="stats-grid">
            <div className="stat reveal">
              <span className="stat-value" data-value="6">0</span>
              <small>ACTIVE DIVISIONS</small>
            </div>
            <div className="stat reveal">
              <span className="stat-value" data-value="4">0</span>
              <small>STRATEGIC REGIONS</small>
            </div>
            <div className="stat reveal">
              <span className="stat-value" data-value="24" data-suffix="/7">0</span>
              <small>GLOBAL OPERATIONS</small>
            </div>
            <div className="stat reveal">
              <span className="stat-value" data-value="2050">0</span>
              <small>LONG-RANGE HORIZON</small>
            </div>
          </div>
        </section>

        <section className="newsroom section-shell" id="newsroom">
          <div className="section-heading reveal">
            <p className="section-index">06 / NEWSROOM</p>
            <h2>Ideas in motion.</h2>
            <p>Perspectives, dispatches, and signals from across the ECLYPSA ecosystem.</p>
          </div>
          <div className="news-grid">
            {news.slice(0, 3).map((article, index) => (
              <article className={`news-card reveal ${index === 0 ? "news-featured" : ""}`} key={article.id}>
                <div className="news-card-visual">
                  <span>0{index + 1}</span>
                  <i />
                  <Image src="/brand/mark-black.png" width={569} height={813} alt="" />
                </div>
                <div className="news-meta">
                  <span>{article.category}</span>
                  <span>{article.date}</span>
                </div>
                <h3>{article.title}</h3>
                <p>{article.excerpt}</p>
                <button className="text-link">
                  READ PERSPECTIVE <Arrow />
                </button>
              </article>
            ))}
          </div>
        </section>

        <section className="careers" id="careers">
          <div className="section-shell careers-inner">
            <div className="careers-heading reveal">
              <p className="section-index">07 / CAREERS</p>
              <h2>DO THE WORK<br /><em>THAT OUTLASTS YOU.</em></h2>
              <p>
                We are building a team for people who think deeply, execute precisely, and choose
                the hard problems.
              </p>
              <button className="button button-invert" data-magnetic onClick={() => scrollTo("#open-roles")}>
                <span>View Open Roles</span>
                <Arrow />
              </button>
            </div>
            <div className="career-list" id="open-roles">
              {careers.slice(0, 4).map((career, index) => (
                <article className="career-card reveal" key={career.id}>
                  <span>0{index + 1}</span>
                  <div>
                    <h3>{career.title}</h3>
                    <p>{career.location} / {career.type}</p>
                  </div>
                  <Arrow />
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="section-shell">
          <div className="footer-top">
            <div className="footer-intro">
              <p className="section-index">08 / CONTACT</p>
              <h2>LET&apos;S BUILD<br /><em>BEYOND NOW.</em></h2>
              <p>For partnerships, opportunities, and meaningful conversations.</p>
            </div>
            <form className="contact-form" onSubmit={handleContact}>
              <label>
                <span>Name</span>
                <input required name="name" type="text" autoComplete="name" placeholder="Your name" />
              </label>
              <label>
                <span>Work email</span>
                <input required name="email" type="email" autoComplete="email" placeholder="name@company.com" />
              </label>
              <label>
                <span>Company</span>
                <input name="company" type="text" autoComplete="organization" placeholder="Organization" />
              </label>
              <label className="form-full">
                <span>Message</span>
                <textarea required name="message" rows={3} placeholder="How can we build together?" />
              </label>
              <div className="form-footer form-full">
                <p role="status">
                  {contactState === "sent" && "Thank you. Your message has been received."}
                  {contactState === "error" &&
                    (isFirebaseConfigured
                      ? "Something went wrong. Please try again."
                      : "Firebase is ready to connect. Add your environment values to enable submissions.")}
                </p>
                <button className="button button-invert" type="submit" disabled={contactState === "sending"}>
                  <span>{contactState === "sending" ? "Sending..." : "Send Enquiry"}</span>
                  <Arrow />
                </button>
              </div>
            </form>
          </div>
          <div className="footer-wordmark" aria-label="ECLYPSA Global">
            <Image src="/brand/wordmark-white.png" width={1122} height={68} alt="ECLYPSA Global" />
          </div>
          <div className="footer-bottom">
            <span>© 2026 ECLYPSA GLOBAL</span>
            <span>INDIA / GLOBAL OPERATIONS</span>
            <span>PRIVACY / TERMS</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
