"use client";

import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionStyle,
  type Variants,
} from "framer-motion";
import {
  ArrowRight,
  Award,
  Briefcase,
  CheckCircle2,
  ChevronDown,
  Cpu,
  Download,
  GraduationCap,
  Lock,
  Mail,
  MapPin,
  Menu,
  Shield,
  X,
} from "lucide-react";
import Image from "next/image";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent,
  type ReactNode,
} from "react";
import {
  FacebookIcon,
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  TechIcon,
} from "@/components/ui/brand-icons";
import {
  aboutParagraphs,
  certifications,
  contactMethods,
  currently,
  education,
  heroStats,
  navItems,
  profile,
  projects,
  quickFacts,
  socialLinks,
  stackCategories,
  techMarquee,
  valuePills,
} from "@/lib/home-portfolio-data";
import styles from "./home-portfolio.module.css";

const ease = [0.76, 0, 0.24, 1] as const;

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 34 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.72, ease },
  },
};

const sectionReveal: Variants = {
  hidden: { opacity: 0, y: 54 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.82, ease },
  },
};

const socialIcons = {
  Facebook: FacebookIcon,
  GitHub: GitHubIcon,
  Instagram: InstagramIcon,
  LinkedIn: LinkedInIcon,
};

const factIcons = [MapPin, GraduationCap, Award, Briefcase];

const certIcons = {
  cpu: Cpu,
  shield: Shield,
  lock: Lock,
};

const heroConsoleLines = [
  { command: "whoami", response: profile.fullName },
  { command: "ship --focus", response: "Dashboards, APIs, workflows" },
  { command: "status", response: "Open for web developer roles" },
];

const heroConsoleMetrics = [
  { label: "Systems", value: "4" },
  { label: "Core", value: "Next.js + PHP" },
  { label: "Mode", value: "Build-ready" },
];

function scrollToSection(target: string) {
  document.getElementById(target)?.scrollIntoView({ behavior: "smooth" });
  window.history.replaceState(null, "", `#${target}`);
}

function normalizeStackValue(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "");
}

export function HomePortfolio() {
  const [activeSection, setActiveSection] = useState(navItems[0].target);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [homeAnimationKey, setHomeAnimationKey] = useState(0);
  const hasScrolledAwayFromTop = useRef(false);

  useEffect(() => {
    let frame = 0;

    function updateActiveSection() {
      const trackingLine = window.scrollY + window.innerHeight * 0.38;
      let current = navItems[0].target;

      for (const item of navItems) {
        const section = document.getElementById(item.target);

        if (!section) {
          continue;
        }

        const top = section.getBoundingClientRect().top + window.scrollY - 80;

        if (top <= trackingLine) {
          current = item.target;
        }
      }

      setActiveSection((previous) => (previous === current ? previous : current));
    }

    function onScroll() {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(updateActiveSection);

      if (window.scrollY > 320) {
        hasScrolledAwayFromTop.current = true;
      }

      if (window.scrollY < 24 && hasScrolledAwayFromTop.current) {
        hasScrolledAwayFromTop.current = false;
        setHomeAnimationKey((key) => key + 1);
      }
    }

    updateActiveSection();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  function navigate(target: string) {
    setIsMenuOpen(false);
    scrollToSection(target);
  }

  function backToHome() {
    hasScrolledAwayFromTop.current = false;
    setHomeAnimationKey((key) => key + 1);
    scrollToSection("home");
  }

  return (
    <div className={styles.shell}>
      <ScrollProgress />
      <CustomCursor />
      <Navbar
        activeSection={activeSection}
        isMenuOpen={isMenuOpen}
        onHome={backToHome}
        onNavigate={navigate}
        onToggleMenu={() => setIsMenuOpen((open) => !open)}
      />
      <HeroSection key={homeAnimationKey} />
      <AboutSection />
      <TechStackSection />
      <ProjectsSection />
      <EducationSection />
      <CertificationsSection />
      <ContactSection />
      <Footer />
      <BackToTop onClick={backToHome} />
    </div>
  );
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return <motion.div className={styles.scrollProgress} style={{ scaleX: scrollYProgress }} />;
}

function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isActive, setIsActive] = useState(false);
  const [label, setLabel] = useState("");

  useEffect(() => {
    function move(event: PointerEvent) {
      const target = (event.target as HTMLElement | null)?.closest<HTMLElement>(
        "a, button, [data-cursor]",
      );

      setPosition({ x: event.clientX, y: event.clientY });
      setIsActive(Boolean(target));
      setLabel(target?.dataset.cursorLabel ?? "");
    }

    window.addEventListener("pointermove", move, { passive: true });

    return () => window.removeEventListener("pointermove", move);
  }, []);

  return (
    <div
      aria-hidden="true"
      className={`${styles.cursor} ${isActive ? styles.cursorActive : ""}`}
      style={{
        transform: `translate3d(${position.x}px, ${position.y}px, 0) translate(-50%, -50%)`,
      }}
    >
      {label ? <span className={styles.cursorLabel}>{label}</span> : null}
    </div>
  );
}

function Navbar({
  activeSection,
  isMenuOpen,
  onHome,
  onNavigate,
  onToggleMenu,
}: {
  activeSection: string;
  isMenuOpen: boolean;
  onHome: () => void;
  onNavigate: (target: string) => void;
  onToggleMenu: () => void;
}) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      setIsScrolled(window.scrollY > 80);
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        className={`${styles.navWrap} ${isScrolled ? styles.navWrapScrolled : ""}`}
        initial={{ y: -56, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease }}
      >
        <nav className={styles.navPill} aria-label="Portfolio sections">
          <button
            aria-label="Go to top"
            className={styles.logoButton}
            onClick={onHome}
            type="button"
          >
            <span>KD</span>
            <i />
          </button>

          <div className={styles.navLinks}>
            {navItems.map((item) => {
              const isActive = activeSection === item.target;

              return (
                <button
                  aria-current={isActive ? "page" : undefined}
                  className={`${styles.navLink} ${isActive ? styles.navLinkActive : ""}`}
                  key={item.target}
                  onClick={() => onNavigate(item.target)}
                  type="button"
                >
                  {item.label}
                  {isActive ? <motion.span layoutId="nav-active-pill" /> : null}
                </button>
              );
            })}
          </div>

          <button
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className={styles.menuButton}
            onClick={onToggleMenu}
            type="button"
          >
            {isMenuOpen ? <X aria-hidden="true" size={19} /> : <Menu aria-hidden="true" size={19} />}
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {isMenuOpen ? (
          <motion.div
            className={styles.mobileOverlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
          >
            <motion.div
              className={styles.mobilePanel}
              initial="hidden"
              animate="visible"
              exit="hidden"
              variants={{
                hidden: { opacity: 0, y: 24 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.3, ease, staggerChildren: 0.06 },
                },
              }}
            >
              {navItems.map((item) => (
                <motion.button
                  key={item.target}
                  onClick={() => onNavigate(item.target)}
                  type="button"
                  variants={fadeUp}
                >
                  {item.label}
                  <ArrowRight aria-hidden="true" size={18} />
                </motion.button>
              ))}
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

function SectionTag({ children }: { children: ReactNode }) {
  return <p className={styles.sectionTag}>{children}</p>;
}

function SectionHeader({
  tag,
  title,
  subtext,
  center = false,
}: {
  tag: string;
  title: ReactNode;
  subtext?: string;
  center?: boolean;
}) {
  return (
    <motion.header
      className={`${styles.sectionHeader} ${center ? styles.sectionHeaderCenter : ""}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, margin: "-120px" }}
      variants={sectionReveal}
    >
      <SectionTag>{tag}</SectionTag>
      <h2>{title}</h2>
      {subtext ? <p>{subtext}</p> : null}
    </motion.header>
  );
}

function MagneticButton({
  children,
  cursorLabel,
  href,
  variant = "primary",
  target,
}: {
  children: ReactNode;
  cursorLabel?: string;
  href: string;
  variant?: "primary" | "secondary";
  target?: string;
}) {
  const shouldReduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 160, damping: 16 });
  const springY = useSpring(y, { stiffness: 160, damping: 16 });

  function onMouseMove(event: MouseEvent<HTMLAnchorElement>) {
    if (shouldReduceMotion) {
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    x.set(((event.clientX - rect.left) / rect.width - 0.5) * 14);
    y.set(((event.clientY - rect.top) / rect.height - 0.5) * 14);
  }

  function reset() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.a
      className={`${styles.magneticButton} ${
        variant === "secondary" ? styles.magneticButtonSecondary : ""
      }`}
      data-cursor-label={cursorLabel}
      href={href}
      onMouseLeave={reset}
      onMouseMove={onMouseMove}
      rel={target === "_blank" ? "noreferrer noopener" : undefined}
      style={{ x: springX, y: springY }}
      target={target}
      whileHover={shouldReduceMotion ? undefined : { scale: 1.04 }}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
    >
      {children}
    </motion.a>
  );
}

function AnimatedStat({ value, label }: { value: string; label: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: false, margin: "-80px" });

  useEffect(() => {
    if (!isInView || !ref.current) {
      if (ref.current) {
        ref.current.textContent = "0";
      }

      return;
    }

    const match = value.match(/^(\d+)/);

    if (!match) {
      ref.current.textContent = value;
      return;
    }

    const target = Number(match[1]);
    const suffix = value.replace(match[1], "");
    const controls = animate(0, target, {
      duration: target > 100 ? 1.7 : 1.1,
      ease: "easeOut",
      onUpdate: (latest) => {
        if (ref.current) {
          ref.current.textContent = `${Math.round(latest)}${suffix}`;
        }
      },
    });

    return () => controls.stop();
  }, [isInView, value]);

  return (
    <div className={styles.statItem}>
      <span ref={ref}>0</span>
      <p>{label}</p>
    </div>
  );
}

function HeroSection() {
  const shouldReduceMotion = useReducedMotion();
  const imageX = useMotionValue(0);
  const imageY = useMotionValue(0);
  const rotateY = useTransform(imageX, [-0.5, 0.5], [-8, 8]);
  const rotateX = useTransform(imageY, [-0.5, 0.5], [8, -8]);

  function onImageMove(event: MouseEvent<HTMLDivElement>) {
    if (shouldReduceMotion) {
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    imageX.set((event.clientX - rect.left) / rect.width - 0.5);
    imageY.set((event.clientY - rect.top) / rect.height - 0.5);
  }

  function resetImageTilt() {
    imageX.set(0);
    imageY.set(0);
  }

  return (
    <section className={`${styles.section} ${styles.hero}`} id="home">
      <div className={styles.heroGrid}>
        <motion.div
          className={styles.heroCopy}
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.08, delayChildren: 0.18 } },
          }}
        >
          <motion.div className={styles.availabilityBadge} variants={fadeUp}>
            <span />
            Open for Opportunities
          </motion.div>

          <h1 className={styles.heroName}>
            {["Kenny Dee", "Amorgiente"].map((line, index) => (
              <motion.span
                className={index === 1 ? styles.gradientText : ""}
                key={line}
                variants={{
                  hidden: { opacity: 0, y: 58, rotateX: -14 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    rotateX: 0,
                    transition: { duration: 0.8, ease },
                  },
                }}
              >
                {line}
              </motion.span>
            ))}
          </h1>

          <motion.p className={styles.heroTagline} variants={fadeUp}>
            Dashboard builder for support queues, payroll, parking, and campus workflows.
          </motion.p>

          <motion.div className={styles.heroConsole} data-cursor-label="Live profile" variants={fadeUp}>
            <div className={styles.consoleTop} aria-hidden="true">
              <span />
              <span />
              <span />
              <strong>portfolio://kenny-dee</strong>
            </div>
            <div className={styles.consoleBody}>
              {heroConsoleLines.map((line, index) => (
                <motion.div
                  className={styles.consoleLine}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.72 + index * 0.14, duration: 0.32, ease }}
                  key={line.command}
                >
                  <span>$ {line.command}</span>
                  <strong>{line.response}</strong>
                </motion.div>
              ))}
            </div>
            <div className={styles.consoleMetrics}>
              {heroConsoleMetrics.map((metric) => (
                <span key={metric.label}>
                  {metric.label}
                  <strong>{metric.value}</strong>
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div className={styles.heroActions} variants={fadeUp}>
            <MagneticButton cursorLabel="Projects" href="#projects">
              View My Work <ArrowRight aria-hidden="true" size={18} />
            </MagneticButton>
            <MagneticButton
              cursorLabel="Open PDF"
              href={profile.resume}
              target="_blank"
              variant="secondary"
            >
              Download Resume <Download aria-hidden="true" size={18} />
            </MagneticButton>
          </motion.div>

          <motion.div className={styles.socialRow} variants={fadeUp}>
            {socialLinks.map((link) => {
              const Icon = socialIcons[link.platform as keyof typeof socialIcons] ?? Mail;
              const isExternal = link.url.startsWith("http");

              return (
                <a
                  aria-label={link.platform}
                  href={link.url}
                  key={link.platform}
                  rel={isExternal ? "noreferrer noopener" : undefined}
                  target={isExternal ? "_blank" : undefined}
                >
                  <Icon aria-hidden="true" height={18} width={18} />
                </a>
              );
            })}
          </motion.div>

          <motion.div className={styles.statsRow} variants={fadeUp}>
            {heroStats.map((stat) => (
              <AnimatedStat key={stat.label} label={stat.label} value={stat.value} />
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          className={styles.heroVisual}
          initial={{ opacity: 0, scale: 0.86 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.36, duration: 0.72, type: "spring", stiffness: 80, damping: 18 }}
        >
          <motion.div
            className={styles.profileFrame}
            data-cursor="image"
            data-cursor-label="Profile"
            onMouseLeave={resetImageTilt}
            onMouseMove={onImageMove}
            style={{ rotateX, rotateY }}
          >
            <span className={styles.ghostName}>KENNY DEE</span>
            <div className={styles.profileGlow} />
            <div className={styles.profileImageWrap}>
              <Image
                alt={`${profile.fullName} profile photo`}
                className={styles.profileImage}
                fill
                priority
                sizes="(min-width: 1024px) 460px, 82vw"
                src={profile.avatar}
              />
            </div>
            <FloatingBadge className={styles.tagNext}>
              <TechIcon aria-hidden="true" className={styles.techIcon} name="Next.js" />
              Next.js
            </FloatingBadge>
            <FloatingBadge className={styles.tagNode}>
              <TechIcon aria-hidden="true" className={styles.techIcon} name="Node.js" />
              Node.js
            </FloatingBadge>
            <FloatingBadge className={styles.tagGraduated}>
              <GraduationCap aria-hidden="true" size={14} />
              Graduated 2026
            </FloatingBadge>
            <div className={styles.dotGrid} aria-hidden="true" />
          </motion.div>

          <button className={styles.scrollIndicator} onClick={() => scrollToSection("about")} type="button">
            <span />
            Scroll
          </button>
        </motion.div>
      </div>
    </section>
  );
}

function FloatingBadge({ children, className }: { children: ReactNode; className: string }) {
  return <div className={`${styles.floatingBadge} ${className}`}>{children}</div>;
}

function AboutSection() {
  return (
    <section className={`${styles.section} ${styles.about}`} id="about">
      <div className={styles.container}>
        <div className={styles.aboutGrid}>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, margin: "-120px" }}
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }}
          >
            <motion.div variants={fadeUp}>
              <SectionTag>{"{ about }"}</SectionTag>
              <h2 className={styles.aboutTitle}>
                Building systems that
                <span>actually work.</span>
              </h2>
            </motion.div>

            <div className={styles.aboutCopy}>
              {aboutParagraphs.map((paragraph) => (
                <motion.p key={paragraph} variants={fadeUp}>
                  {paragraph}
                </motion.p>
              ))}
            </div>

            <motion.div className={styles.quickFacts} variants={fadeUp}>
              {quickFacts.map((fact, index) => {
                const Icon = factIcons[index] ?? CheckCircle2;

                return (
                  <div key={fact}>
                    <Icon aria-hidden="true" size={17} />
                    <span>{fact}</span>
                  </div>
                );
              })}
            </motion.div>

            <motion.button
              className={styles.textArrow}
              onClick={() => scrollToSection("projects")}
              type="button"
              variants={fadeUp}
            >
              See My Projects <ArrowRight aria-hidden="true" size={18} />
            </motion.button>
          </motion.div>

          <motion.aside
            className={styles.aboutPanel}
            initial={{ opacity: 0, x: 42 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, margin: "-120px" }}
            transition={{ duration: 0.72, ease }}
          >
            <div className={styles.aboutIdentity}>
              <Image
                alt={profile.fullName}
                height={84}
                src={profile.avatar}
                width={84}
              />
              <div>
                <h3>{profile.fullName}</h3>
                <p>{profile.title}</p>
                <span>{profile.location}</span>
              </div>
            </div>

            <div className={styles.panelGroup}>
              <p>I value</p>
              <div className={styles.traitPills}>
                {valuePills.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>

            <div className={styles.panelGroup}>
              <p>Currently</p>
              <ul className={styles.currentList}>
                {currently.map((item) => (
                  <li key={item}>
                    <CheckCircle2 aria-hidden="true" size={15} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}

function TechStackSection() {
  const [activeTab, setActiveTab] = useState(stackCategories[0].id);
  const activeCategory = useMemo(
    () => stackCategories.find((category) => category.id === activeTab) ?? stackCategories[0],
    [activeTab],
  );
  const activeProjectSignals = useMemo(() => {
    const activeSkillKeys = new Set(activeCategory.skills.map(normalizeStackValue));

    return projects
      .map((project) => {
        const stackValues = Object.values(project.stack).flat();
        const matches = Array.from(
          new Set(stackValues.filter((value) => activeSkillKeys.has(normalizeStackValue(value)))),
        );

        return {
          matches,
          project,
          strength: Math.min(100, Math.max(22, matches.length * 28)),
        };
      })
      .filter((signal) => signal.matches.length > 0);
  }, [activeCategory]);

  return (
    <section className={`${styles.section} ${styles.stack}`} id="tech-stack">
      <div className={styles.container}>
        <SectionHeader
          tag="{ stack }"
          title="The stack I actually build with."
          subtext="My work sits between backend logic and frontend execution - user roles, forms, dashboards, APIs, and interfaces that make workflows easier."
        />
      </div>

      <div className={styles.marqueeBlock} aria-label="Technology list">
        <MarqueeRow items={techMarquee} />
        <MarqueeRow items={[...techMarquee].reverse()} reverse />
      </div>

      <div className={styles.container}>
        <div className={styles.stackTabs} role="tablist" aria-label="Tech stack categories">
          {stackCategories.map((category) => {
            const isActive = category.id === activeTab;

            return (
              <button
                aria-selected={isActive}
                className={`${styles.stackTab} ${isActive ? styles.stackTabActive : ""}`}
                key={category.id}
                onClick={() => setActiveTab(category.id)}
                role="tab"
                type="button"
              >
                <span>{category.id}</span>
                {category.label}
                {isActive ? <motion.i layoutId="stack-tab-indicator" /> : null}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            className={styles.stackPanel}
            exit={{ opacity: 0, y: -12 }}
            initial={{ opacity: 0, y: 18 }}
            key={activeCategory.id}
            transition={{ duration: 0.28, ease }}
          >
            <div className={styles.stackPanelHeader}>
              <span>{activeCategory.id}</span>
              <h3>{activeCategory.label}</h3>
            </div>
            <div className={styles.skillGrid}>
              {activeCategory.skills.map((skill, index) => (
                <motion.span
                  animate={{ opacity: 1, y: 0 }}
                  className={styles.techChip}
                  initial={{ opacity: 0, y: 20 }}
                  key={skill}
                  transition={{ delay: index * 0.025, duration: 0.28 }}
                >
                  <TechIcon aria-hidden="true" className={styles.techIcon} name={skill} />
                  {skill}
                </motion.span>
              ))}
            </div>

            <div className={styles.stackSignalBoard}>
              <div className={styles.stackSignalHeader}>
                <span>Project signal</span>
                <strong>{activeProjectSignals.length || "Ready"}</strong>
              </div>

              <div className={styles.stackSignalList}>
                {activeProjectSignals.length ? (
                  activeProjectSignals.map((signal, index) => (
                    <motion.div
                      animate={{ opacity: 1, x: 0 }}
                      className={styles.stackSignalItem}
                      initial={{ opacity: 0, x: -18 }}
                      key={signal.project.id}
                      transition={{ delay: 0.08 + index * 0.05, duration: 0.28 }}
                    >
                      <span>{signal.project.id}</span>
                      <div>
                        <strong>{signal.project.title}</strong>
                        <p>{signal.matches.join(" / ")}</p>
                      </div>
                      <i style={{ "--signal-strength": `${signal.strength}%` } as CSSProperties} />
                    </motion.div>
                  ))
                ) : (
                  <div className={styles.stackSignalEmpty}>
                    <strong>Research lane</strong>
                    <p>AI tooling and vector workflows are ready for the next build.</p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

function MarqueeRow({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  const doubled = [...items, ...items];

  return (
    <div className={styles.marqueeMask}>
      <div className={`${styles.marqueeTrack} ${reverse ? styles.marqueeTrackReverse : ""}`}>
        {doubled.map((item, index) => (
          <span className={styles.marqueeItem} key={`${item}-${index}`}>
            <TechIcon aria-hidden="true" className={styles.techIcon} name={item} />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

function ProjectsSection() {
  const [expandedProjectId, setExpandedProjectId] = useState<string | null>(null);

  return (
    <section className={`${styles.section} ${styles.projects}`} id="projects">
      <div className={styles.container}>
        <SectionHeader
          tag="{ work }"
          title={
            <>
              Real work,
              <br />
              real systems.
            </>
          }
          subtext="4 case studies - internship, part-time, capstone, and university project. Each with role, problem, solution, and full stack breakdown."
        />

        <div
          className={`${styles.projectStack} ${
            expandedProjectId ? styles.projectStackExpanded : ""
          }`}
        >
          {projects.map((project, index) => (
            <ProjectCard
              index={index}
              isExpanded={expandedProjectId === project.id}
              key={project.id}
              onToggle={() =>
                setExpandedProjectId((current) => (current === project.id ? null : project.id))
              }
              project={project}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({
  index,
  isExpanded,
  onToggle,
  project,
}: {
  index: number;
  isExpanded: boolean;
  onToggle: () => void;
  project: (typeof projects)[number];
}) {
  const cardRef = useRef<HTMLElement>(null);
  const detailsRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const pointerX = useMotionValue(50);
  const pointerY = useMotionValue(50);
  const cursorX = useTransform(pointerX, (latest) => `${latest}%`);
  const cursorY = useTransform(pointerY, (latest) => `${latest}%`);
  const cardRotateY = useTransform(pointerX, [0, 100], [-4.5, 4.5]);
  const cardRotateX = useTransform(pointerY, [0, 100], [3.5, -3.5]);
  const smoothRotateX = useSpring(cardRotateX, { stiffness: 180, damping: 20 });
  const smoothRotateY = useSpring(cardRotateY, { stiffness: 180, damping: 20 });
  const style = {
    "--project-accent": project.accentColor,
    "--project-top": `${96 + index * 16}px`,
    "--project-z": 10 + index,
  } as CSSProperties;
  const motionStyle = {
    ...style,
    "--cursor-x": cursorX,
    "--cursor-y": cursorY,
    rotateX: shouldReduceMotion ? 0 : smoothRotateX,
    rotateY: shouldReduceMotion ? 0 : smoothRotateY,
  } as MotionStyle & CSSProperties;

  function onCardMove(event: MouseEvent<HTMLElement>) {
    if (shouldReduceMotion) {
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set(((event.clientX - rect.left) / rect.width) * 100);
    pointerY.set(((event.clientY - rect.top) / rect.height) * 100);
  }

  function resetCardTilt() {
    pointerX.set(50);
    pointerY.set(50);
  }

  useEffect(() => {
    if (!isExpanded) {
      return;
    }

    const timer = window.setTimeout(() => {
      const details = detailsRef.current;

      if (!details) {
        return;
      }

      const rect = details.getBoundingClientRect();
      const topSafeArea = 104;
      const bottomSafeArea = window.innerHeight - 28;

      if (rect.top < topSafeArea || rect.bottom > bottomSafeArea) {
        details.scrollIntoView({
          behavior: shouldReduceMotion ? "auto" : "smooth",
          block: "nearest",
        });
      }
    }, 360);

    return () => window.clearTimeout(timer);
  }, [isExpanded, shouldReduceMotion]);

  return (
    <div className={styles.projectScene}>
      <motion.article
        className={`${styles.projectCard} ${isExpanded ? styles.projectCardExpanded : ""}`}
        data-cursor-label="Inspect"
        initial={{ opacity: 0, y: 70 }}
        onMouseLeave={resetCardTilt}
        onMouseMove={onCardMove}
        ref={cardRef}
        style={motionStyle}
        viewport={{ once: false, margin: "-120px" }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.72, ease }}
      >
        <div className={styles.projectInfo}>
          <div className={styles.projectMeta}>
            <span>{project.badge}</span>
            <strong>{project.id}</strong>
          </div>
          <h3>{project.title}</h3>
          <p className={styles.projectRole}>{project.role}</p>
          <ProjectFact label="Problem" value={project.problem} />
          <ProjectFact label="Solution" value={project.solution} />
          <ProjectFact label="Outcome" value={project.outcome} />
        </div>

        <div className={styles.projectMediaColumn}>
          <div className={styles.projectImageWrap}>
            <span className={styles.projectImageTopFrame} aria-hidden="true">
              <i />
              <i />
              <i />
              <strong>{project.id}.preview</strong>
            </span>
            <span className={styles.projectImageSideFrame} aria-hidden="true">
              <span>{project.title}</span>
              <span>{project.role}</span>
            </span>
            <Image
              alt={`${project.title} preview`}
              className={styles.projectImage}
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              src={project.image}
            />
          </div>

          <div className={styles.projectStackGroups}>
            {(Object.entries(project.stack) as Array<[string, string[]]>).map(([label, values]) => (
              <div key={label}>
                <p>{label}</p>
                <div>
                  {values.map((value) => (
                    <span key={value}>
                      <TechIcon aria-hidden="true" className={styles.techIcon} name={value} />
                      {value}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.projectBottom}>
          <button onClick={onToggle} type="button">
            {isExpanded ? "Hide Details" : "Expand Details"}
            <motion.span animate={{ rotate: isExpanded ? 180 : 0 }}>
              <ChevronDown aria-hidden="true" size={17} />
            </motion.span>
          </button>
        </div>

        <AnimatePresence initial={false}>
          {isExpanded ? (
            <motion.div
              animate={{ height: "auto", opacity: 1 }}
              className={styles.projectDetails}
              exit={{ height: 0, opacity: 0 }}
              initial={{ height: 0, opacity: 0 }}
              ref={detailsRef}
              transition={{ duration: 0.34, ease }}
            >
              <ul>
                {project.details.map((detail) => (
                  <li key={detail}>
                    <CheckCircle2 aria-hidden="true" size={16} />
                    {detail}
                  </li>
                ))}
              </ul>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </motion.article>
    </div>
  );
}

function ProjectFact({ label, value }: { label: string; value: string }) {
  return (
    <div className={styles.projectFact}>
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  );
}

function EducationSection() {
  return (
    <section className={`${styles.section} ${styles.education}`} id="education">
      <div className={styles.container}>
        <SectionHeader
          tag="{ education }"
          title={
            <>
              Academic foundation
              <br />
              behind the work.
            </>
          }
        />

        <div className={styles.timeline}>
          <div className={styles.timelineLine} aria-hidden="true" />
          {education.map((entry, index) => (
            <motion.article
              className={`${styles.timelineCard} ${index % 2 ? styles.timelineCardLeft : ""}`}
              initial={{ opacity: 0, x: index % 2 ? -52 : 52 }}
              key={entry.period}
              style={{ "--education-accent": entry.accent } as CSSProperties}
              transition={{ duration: 0.7, ease }}
              viewport={{ once: false, margin: "-120px" }}
              whileInView={{ opacity: 1, x: 0 }}
            >
              <div className={styles.timelineNode}>{entry.period.slice(0, 4)}</div>
              <div className={styles.timelineContent}>
                <span>{entry.period}</span>
                <h3>{entry.degree}</h3>
                <p>
                  {entry.institution} - {entry.location}
                </p>
                <strong>{entry.honors}</strong>
                <ul>
                  {entry.achievements.map((achievement) => (
                    <li key={achievement}>
                      <CheckCircle2 aria-hidden="true" size={15} />
                      {achievement}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function CertificationsSection() {
  return (
    <section className={`${styles.section} ${styles.certifications}`} id="certifications">
      <div className={styles.container}>
        <SectionHeader
          tag="{ certs }"
          title={
            <>
              Verified learning
              <br />
              and technical baseline.
            </>
          }
          subtext="Cisco Networking Academy certifications supporting practical project work across IT fundamentals, cybersecurity, and systems thinking."
        />

        <div className={styles.certGrid}>
          {certifications.map((certification, index) => {
            const Icon = certIcons[certification.icon as keyof typeof certIcons] ?? Award;

            return (
              <motion.article
                className={styles.certCard}
                initial={{ opacity: 0, y: 42 }}
                key={certification.title}
                style={{ "--cert-accent": certification.accent } as CSSProperties}
                transition={{ delay: index * 0.1, duration: 0.62, ease }}
                viewport={{ once: false, margin: "-120px" }}
                whileInView={{ opacity: 1, y: 0 }}
              >
                <div className={styles.certTop}>
                  <span>
                    <Icon aria-hidden="true" size={21} />
                  </span>
                  <time>{certification.date}</time>
                </div>
                <h3>{certification.title}</h3>
                <p>{certification.issuer}</p>
                <div>
                  {certification.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section className={`${styles.section} ${styles.contact}`} id="contact">
      <div className={styles.container}>
        <SectionHeader
          center
          tag="{ contact }"
          title={
            <>
              Let&apos;s build
              <br />
              something real.
            </>
          }
          subtext="I'm open to web developer roles, internships, part-time work, and project collaborations. If you have a workflow problem that needs a proper system, let's talk."
        />

        <div className={styles.contactGrid}>
          <motion.div
            className={styles.contactMethods}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, margin: "-120px" }}
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }}
          >
            <motion.div className={styles.availabilityLine} variants={fadeUp}>
              <span />
              Currently available for opportunities
            </motion.div>
            {contactMethods.map((method) => (
              <motion.a
                aria-disabled={!method.href}
                className={styles.contactMethod}
                href={method.href ?? undefined}
                key={method.type}
                rel={method.href?.startsWith("http") ? "noreferrer noopener" : undefined}
                target={method.href?.startsWith("http") ? "_blank" : undefined}
                variants={fadeUp}
              >
                <span>{method.type}</span>
                <strong>{method.value}</strong>
                {method.href ? <ArrowRight aria-hidden="true" size={17} /> : null}
              </motion.a>
            ))}
          </motion.div>

          <motion.div
            className={styles.ctaCard}
            initial={{ opacity: 0, y: 60 }}
            transition={{ duration: 0.72, ease }}
            viewport={{ once: false, margin: "-120px" }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <SectionTag>{"{ ready }"}</SectionTag>
            <h3>Have a workflow problem?</h3>
            <p>
              Send the messy process. I will help turn it into a dashboard, API, database flow, or
              complete system that people can actually use.
            </p>
            <MagneticButton href={`mailto:${profile.email}`}>
              Email Kenny <Mail aria-hidden="true" size={18} />
            </MagneticButton>
            <div className={styles.socialRow}>
              {socialLinks.slice(0, 4).map((link) => {
                const Icon = socialIcons[link.platform as keyof typeof socialIcons] ?? Mail;

                return (
                  <a
                    aria-label={link.platform}
                    href={link.url}
                    key={link.platform}
                    rel="noreferrer noopener"
                    target="_blank"
                  >
                    <Icon aria-hidden="true" height={18} width={18} />
                  </a>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className={styles.footer}>
      <div>
        <strong>{profile.name}</strong>
        <span>{profile.title}</span>
      </div>
      <p>Copyright 2026 Kenny Dee Amorgiente. Built with Next.js.</p>
      <div>
        {navItems.map((item) => (
          <button key={item.target} onClick={() => scrollToSection(item.target)} type="button">
            {item.label}
          </button>
        ))}
      </div>
    </footer>
  );
}

function BackToTop({ onClick }: { onClick: () => void }) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    function onScroll() {
      setIsVisible(window.scrollY > 400);
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible ? (
        <motion.button
          aria-label="Back to top"
          className={styles.backToTop}
          initial={{ opacity: 0, scale: 0.86, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.86, y: 16 }}
          onClick={onClick}
          type="button"
        >
          <ArrowRight aria-hidden="true" size={18} />
        </motion.button>
      ) : null}
    </AnimatePresence>
  );
}
