"use client";

import {
  AnimatePresence,
  MotionConfig,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Briefcase,
  CheckCircle2,
  ChevronDown,
  Copy,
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
import Link from "next/link";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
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
  navItems,
  pacBizExperience,
  pacBizProjectSlug,
  profile,
  projectAvailability,
  projects,
  quickFacts,
  socialLinks,
  stackCategories,
  techMarquee,
  valuePills,
} from "@/lib/home-portfolio-data";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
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

const projectInquiryHref = `mailto:${profile.email}?subject=${encodeURIComponent("Website or web app project inquiry")}&body=${encodeURIComponent(
  "Hi Kenny,\r\n\r\nI’d like to discuss a project.\r\n\r\nProject type (website or web app):\r\nGoals and main features:\r\nPreferred timeline:\r\n\r\nThanks!",
)}`;

function scrollToSection(target: string) {
  const section = document.getElementById(target);
  if (!section) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  section.focus({ preventScroll: true });
  section.scrollIntoView({ behavior: reduceMotion ? "instant" : "smooth" });
  window.history.replaceState(null, "", `#${target}`);
}

function normalizeStackValue(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "");
}

function horizontalTabIndex(key: string, index: number, count: number) {
  switch (key) {
    case "ArrowLeft": return (index - 1 + count) % count;
    case "ArrowRight": return (index + 1) % count;
    case "Home": return 0;
    case "End": return count - 1;
  }
}

export function HomePortfolio() {
  const [activeSection, setActiveSection] = useState("home");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  useEffect(() => {
    let frame = 0;

    function updateActiveSection() {
      const trackingLine = window.scrollY + window.innerHeight * 0.38;
      let current = "home";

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

  return (
    <MotionConfig reducedMotion="user">
      <div className={styles.shell}>
        <ScrollProgress />
        <Navbar
          activeSection={activeSection}
          isMenuOpen={isMenuOpen}
          onCloseMenu={() => setIsMenuOpen(false)}
          onHome={() => navigate("home")}
          onNavigate={navigate}
          onToggleMenu={() => setIsMenuOpen((open) => !open)}
        />
        <main>
          <HeroSection />
          <ProjectsSection />
          <ExperienceSection />
          <AboutSection />
          <TechStackSection />
          <EducationSection />
          <CertificationsSection />
          <ContactSection />
        </main>
        <Footer />
        <BackToTop onClick={() => scrollToSection("home")} />
      </div>
    </MotionConfig>
  );
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return <motion.div className={styles.scrollProgress} style={{ scaleX: scrollYProgress }} />;
}

function Navbar({
  activeSection,
  isMenuOpen,
  onCloseMenu,
  onHome,
  onNavigate,
  onToggleMenu,
}: {
  activeSection: string;
  isMenuOpen: boolean;
  onCloseMenu: () => void;
  onHome: () => void;
  onNavigate: (target: string) => void;
  onToggleMenu: () => void;
}) {
  const [isScrolled, setIsScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobilePanelRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (isMenuOpen) mobilePanelRef.current?.querySelector("button")?.focus();
  }, [isMenuOpen]);

  function handleMenuKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (!isMenuOpen) return;

    if (event.key === "Escape") {
      event.preventDefault();
      onCloseMenu();
      menuButtonRef.current?.focus();
    }

    if (event.key === "Tab") {
      const items = mobilePanelRef.current?.querySelectorAll("button");
      if (!items?.length) return;

      const first = items[0];
      const last = items[items.length - 1];
      if (event.target === menuButtonRef.current) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      } else if (event.target === (event.shiftKey ? first : last)) {
        event.preventDefault();
        menuButtonRef.current?.focus();
      }
    }
  }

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
      <header
        className={`${styles.navWrap} ${isScrolled ? styles.navWrapScrolled : ""}`}
        onKeyDown={handleMenuKeyDown}
      >
        <nav className={styles.navPill} aria-label="Portfolio sections">
          <button
            aria-label="Go to top"
            className={styles.logoButton}
            onClick={onHome}
            type="button"
          >
            <span className="portfolio-wordmark">
              <span className="portfolio-monogram" aria-hidden="true">KD</span>
              <span className="portfolio-wordmark-name">{profile.name}</span>
            </span>
          </button>

          <div className={styles.navLinks}>
            {navItems.map((item) => {
              const isActive = activeSection === item.target;

              return (
                <button
                  aria-current={isActive ? "location" : undefined}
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
            aria-controls={isMenuOpen ? "mobile-navigation" : undefined}
            aria-expanded={isMenuOpen}
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className={styles.menuButton}
            onClick={onToggleMenu}
            ref={menuButtonRef}
            type="button"
          >
            {isMenuOpen ? <X aria-hidden="true" size={19} /> : <Menu aria-hidden="true" size={19} />}
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {isMenuOpen ? (
          <motion.div
            className={styles.mobileOverlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
          >
            <motion.nav
              aria-label="Mobile portfolio sections"
              className={styles.mobilePanel}
              id="mobile-navigation"
              initial="hidden"
              animate="visible"
              exit="hidden"
              onKeyDown={handleMenuKeyDown}
              ref={mobilePanelRef}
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
            </motion.nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

function SectionHeader({
  title,
  subtext,
  center = false,
}: {
  title: ReactNode;
  subtext?: string;
  center?: boolean;
}) {
  return (
    <motion.header
      className={`${styles.sectionHeader} ${center ? styles.sectionHeaderCenter : ""}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={sectionReveal}
    >
      <h2>{title}</h2>
      {subtext ? <p>{subtext}</p> : null}
    </motion.header>
  );
}

function MagneticButton({
  children,
  href,
  variant = "primary",
}: {
  children: ReactNode;
  href: string;
  variant?: "primary" | "secondary";
}) {
  const shouldReduceMotion = usePrefersReducedMotion();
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
      href={href}
      onClick={(event) => {
        if (!href.startsWith("#") || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        scrollToSection(href.slice(1));
      }}
      onMouseLeave={reset}
      onMouseMove={onMouseMove}
      style={{ x: springX, y: springY }}
      whileHover={shouldReduceMotion ? undefined : { scale: 1.04 }}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
    >
      {children}
    </motion.a>
  );
}

function HeroSection() {
  return (
    <section className={`${styles.section} ${styles.hero}`} id="home" tabIndex={-1}>
      <div className={styles.heroGrid}>
        <div className={styles.heroCopy}>
          <div className={styles.heroIdentity}>
            <strong>{profile.name}</strong>
            <span>Web Developer &amp; IT Support Specialist</span>
          </div>

          <h1 className={styles.heroName}>
            Custom websites <span>and web apps.</span>
          </h1>

          <p className={styles.heroTagline}>
            I can help you plan and launch a new project or improve a website or app you already have.
          </p>

          <div className={styles.heroActions}>
            <MagneticButton href="#projects">
              Explore My Work <ArrowRight aria-hidden="true" size={18} />
            </MagneticButton>
            <MagneticButton href="#contact" variant="secondary">
              Discuss a Project <ArrowUpRight aria-hidden="true" size={18} />
            </MagneticButton>
          </div>

          <p className={styles.availabilityBadge}><span />{projectAvailability}</p>

          <div className={styles.heroLinks}>
            <a href={profile.resume} rel="noreferrer noopener" target="_blank">
              <Download aria-hidden="true" size={16} /> Download Resume
            </a>
            <div className={styles.socialRow}>
              {socialLinks.slice(0, 2).map((link) => {
                const Icon = socialIcons[link.platform as keyof typeof socialIcons];
                return (
                  <a aria-label={link.platform} href={link.url} key={link.platform} rel="noreferrer noopener" target="_blank">
                    <Icon aria-hidden="true" height={17} width={17} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <HeroShowcase />
      </div>
    </section>
  );
}

function HeroShowcase() {
  const [hovered, setHovered] = useState(false);
  const [pinned, setPinned] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const shouldReduceMotion = usePrefersReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const portraitX = useSpring(pointerX, { stiffness: 180, damping: 23 });
  const portraitY = useSpring(pointerY, { stiffness: 180, damping: 23 });
  const projectX = useTransform(portraitX, (value) => -value * 0.55);
  const projectY = useTransform(portraitY, (value) => -value * 0.55);
  const revealed = pinned || hovered;

  function moveLayers(event: PointerEvent<HTMLDivElement>) {
    if (shouldReduceMotion || event.pointerType !== "mouse") return;

    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 20);
    pointerY.set(((event.clientY - bounds.top) / bounds.height - 0.5) * 16);
  }

  function resetHover() {
    setHovered(false);
    pointerX.set(0);
    pointerY.set(0);
  }

  function handleEscape(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "Escape" || !revealed) return;

    event.preventDefault();
    resetHover();
    setPinned(false);
    toggleRef.current?.focus();
  }

  return (
    <div className={styles.heroVisual} onKeyDown={handleEscape}>
      <button
        aria-controls="hero-featured-project"
        aria-expanded={revealed}
        className={styles.heroRevealButton}
        onClick={() => {
          resetHover();
          setPinned(!revealed);
        }}
        ref={toggleRef}
        type="button"
      >
        {revealed ? "Hide featured project" : "Show featured project"}
        {revealed ? <X aria-hidden="true" size={17} /> : <ArrowUpRight aria-hidden="true" size={17} />}
      </button>

      <div
        className={styles.heroStage}
        data-revealed={revealed}
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") setHovered(true);
        }}
        onPointerLeave={resetHover}
        onPointerMove={moveLayers}
      >
        <motion.div
          className={styles.heroWorkLayer}
          style={{ x: shouldReduceMotion ? 0 : projectX, y: shouldReduceMotion ? 0 : projectY }}
        >
          <Link
            aria-hidden={!revealed}
            className={styles.heroFeaturedLink}
            href={`/projects/${pacBizProjectSlug}`}
            id="hero-featured-project"
            onFocus={() => setPinned(true)}
            tabIndex={revealed ? 0 : -1}
          >
            <span className={styles.heroFeaturedImage}>
              <Image
                alt="PacBiz ticketing dashboard"
                fill
                sizes="(max-width: 780px) 84vw, 480px"
                src={projects[0].image}
              />
            </span>
            <span className={styles.heroFeaturedText}>
              <small>Featured case study</small>
              <strong>PacBiz Ticketing System</strong>
              <ArrowUpRight aria-hidden="true" size={20} />
            </span>
          </Link>
        </motion.div>

        <motion.div
          className={styles.heroPortraitLayer}
          style={{ x: shouldReduceMotion ? 0 : portraitX, y: shouldReduceMotion ? 0 : portraitY }}
        >
          <figure className={styles.heroPortrait}>
            <Image
              alt={`${profile.name} in graduation attire`}
              className={styles.portrait}
              fill
              sizes="(max-width: 780px) 70vw, 435px"
              src={profile.avatar}
            />
          </figure>
        </motion.div>
      </div>
    </div>
  );
}

function AboutSection() {
  return (
    <section className={`${styles.section} ${styles.about}`} id="about" tabIndex={-1}>
      <div className={styles.container}>
        <div className={styles.aboutGrid}>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, margin: "-120px" }}
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }}
          >
            <motion.div variants={fadeUp}>
              <h2 className={styles.aboutTitle}>Web development <span>and IT support.</span></h2>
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
              onClick={() => scrollToSection("experience")}
              type="button"
              variants={fadeUp}
            >
              See My Experience <ArrowRight aria-hidden="true" size={18} />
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

function ExperienceSection() {
  return (
    <section className={`${styles.section} ${styles.experience}`} id="experience" tabIndex={-1}>
      <div className={`${styles.container} ${styles.experienceGrid}`}>
        <SectionHeader title="Work experience" />
        <motion.ol
          className={styles.experienceTimeline}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12 } } }}
        >
          <motion.li className={styles.experienceCurrent} variants={fadeUp}>
            <article>
              <div className={styles.experienceMeta}>
                <span className={styles.currentRoleBadge}>Current role</span>
                <span><time dateTime={pacBizExperience.startDate}>{pacBizExperience.startLabel}</time> – Present</span>
              </div>
              <h3>{pacBizExperience.role}</h3>
              <p>{pacBizExperience.company}</p>
              <ul>
                {pacBizExperience.responsibilities.map((responsibility) => (
                  <li key={responsibility}>{responsibility}</li>
                ))}
              </ul>
              <Link className={styles.textArrow} href={`/projects/${pacBizProjectSlug}`}>
                PacBiz Ticketing System case study <ArrowRight aria-hidden="true" size={17} />
              </Link>
            </article>
          </motion.li>
          <motion.li variants={fadeUp}>
            <article>
              <div className={styles.experienceMeta}>Previous role</div>
              <h3>IT Intern · Admin Dashboard Developer</h3>
              <p>{pacBizExperience.company}</p>
              <ul>
                <li>Built dashboard views for ticket status and support queues and helped integrate Gmail intake.</li>
              </ul>
            </article>
          </motion.li>
        </motion.ol>
      </div>
    </section>
  );
}

function TechStackSection() {
  const [activeTab, setActiveTab] = useState(stackCategories[0].id);
  const shouldReduceMotion = usePrefersReducedMotion();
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
        };
      })
      .filter((signal) => signal.matches.length > 0);
  }, [activeCategory]);

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const nextIndex = horizontalTabIndex(event.key, index, stackCategories.length);
    if (nextIndex === undefined) return;

    event.preventDefault();
    const nextTab = stackCategories[nextIndex];
    setActiveTab(nextTab.id);
    document.getElementById(`stack-tab-${nextTab.id}`)?.focus();
  }

  return (
    <section className={`${styles.section} ${styles.stack}`} id="tech-stack" tabIndex={-1}>
      <div className={styles.container}>
        <SectionHeader
          title="The stack I actually build with."
          subtext="My work sits between backend logic and frontend execution - user roles, forms, dashboards, APIs, and interfaces that make workflows easier."
        />
      </div>

      <div className={styles.marqueeBlock} aria-hidden="true">
        <MarqueeRow items={techMarquee} />
        <MarqueeRow items={[...techMarquee].reverse()} reverse />
      </div>

      <div className={styles.container}>
        <div className={styles.stackTabs} role="tablist" aria-label="Tech stack categories">
          {stackCategories.map((category, index) => {
            const isActive = category.id === activeTab;

            return (
              <button
                aria-controls={`stack-panel-${category.id}`}
                aria-selected={isActive}
                className={`${styles.stackTab} ${isActive ? styles.stackTabActive : ""}`}
                id={`stack-tab-${category.id}`}
                key={category.id}
                onClick={() => setActiveTab(category.id)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
                role="tab"
                tabIndex={isActive ? 0 : -1}
                type="button"
              >
                {category.label}
                {isActive ? <motion.i layoutId="stack-tab-indicator" /> : null}
              </button>
            );
          })}
        </div>

        {stackCategories.map((category) => (
          <div
            aria-labelledby={`stack-tab-${category.id}`}
            className={styles.stackPanel}
            hidden={category.id !== activeTab}
            id={`stack-panel-${category.id}`}
            key={category.id}
            role="tabpanel"
            tabIndex={0}
          >
            {category.id === activeTab ? (
              <motion.div
                animate={{ opacity: 1, y: 0 }}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                transition={{ duration: 0.24, ease }}
              >
                <div className={styles.skillGrid}>
                  {category.skills.map((skill, index) => (
                    <motion.span
                      animate={{ opacity: 1, y: 0 }}
                      className={styles.techChip}
                      initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                      key={skill}
                      transition={{ delay: index * 0.025, duration: 0.28 }}
                    >
                      <TechIcon aria-hidden="true" className={styles.techIcon} name={skill} />
                      {skill}
                    </motion.span>
                  ))}
                </div>

                {activeProjectSignals.length > 0 ? (
                  <div className={styles.stackSignalBoard}>
                    <div className={styles.stackSignalHeader}>
                      <span>Related projects</span>
                    </div>
                    <div className={styles.stackSignalList}>
                      {activeProjectSignals.map(({ project, matches }, index) => (
                        <motion.div
                          animate={{ opacity: 1, x: 0 }}
                          initial={shouldReduceMotion ? false : { opacity: 0, x: -12 }}
                          key={project.id}
                          transition={{ delay: 0.08 + index * 0.05, duration: 0.28 }}
                        >
                          <Link className={styles.stackSignalItem} href={`/projects/${project.slug}`}>
                            <div>
                              <strong>{project.title}</strong>
                              <p>{matches.join(" / ")}</p>
                            </div>
                            <ArrowRight aria-hidden="true" size={17} />
                          </Link>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                ) : null}
              </motion.div>
            ) : null}
          </div>
        ))}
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
  const [activeProject, setActiveProject] = useState(0);
  const shouldReduceMotion = usePrefersReducedMotion();
  const tiltX = useSpring(0, { stiffness: 220, damping: 25 });
  const tiltY = useSpring(0, { stiffness: 220, damping: 25 });
  const lift = useSpring(0, { stiffness: 220, damping: 25 });

  function tiltProject(event: PointerEvent<HTMLDivElement>) {
    if (shouldReduceMotion || event.pointerType !== "mouse") return;

    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    tiltX.set((0.5 - Math.max(0, Math.min(1, y))) * 11);
    tiltY.set((Math.max(0, Math.min(1, x)) - 0.5) * 14);
    lift.set(16);
  }

  function resetTilt() {
    tiltX.set(0);
    tiltY.set(0);
    lift.set(0);
  }

  function selectProject(index: number) {
    resetTilt();
    setActiveProject(index);
  }

  function navigateTabs(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const key = event.key === "ArrowDown" ? "ArrowRight" : event.key === "ArrowUp" ? "ArrowLeft" : event.key;
    const nextIndex = horizontalTabIndex(key, index, projects.length);
    if (nextIndex === undefined) return;

    event.preventDefault();
    selectProject(nextIndex);
    document.getElementById("project-tab-" + projects[nextIndex].slug)?.focus();
  }

  return (
    <section className={`${styles.section} ${styles.projects}`} id="projects" tabIndex={-1}>
      <div className={styles.container}>
        <SectionHeader title="Selected work" />

        <div className={styles.projectIndex}>
          <div className={styles.projectTabs} role="tablist" aria-label="Select a project">
            {projects.map((project, index) => (
              <button
                aria-controls={"project-panel-" + project.slug}
                aria-selected={activeProject === index}
                className={styles.projectTab}
                id={"project-tab-" + project.slug}
                key={project.slug}
                onClick={() => selectProject(index)}
                onKeyDown={(event) => navigateTabs(event, index)}
                role="tab"
                tabIndex={activeProject === index ? 0 : -1}
                type="button"
              >
                <span className={styles.projectTabName}>{project.title}</span>
                <span className={styles.projectTabCategory}>{project.category}</span>
                <ArrowRight className={styles.projectTabArrow} aria-hidden="true" size={17} />
              </button>
            ))}
          </div>

          {projects.map((project, index) => (
            <div
              aria-labelledby={"project-tab-" + project.slug}
              className={styles.projectTiltStage}
              hidden={activeProject !== index}
              id={"project-panel-" + project.slug}
              key={project.slug}
              onPointerCancel={resetTilt}
              onPointerLeave={resetTilt}
              onPointerMove={tiltProject}
              role="tabpanel"
              tabIndex={0}
            >
              {activeProject === index ? (
                <motion.article
                  animate={{ y: 0, opacity: 1 }}
                  className={styles.featuredProject}
                  initial={shouldReduceMotion ? false : { y: 12, opacity: 0.65 }}
                  style={{
                    rotateX: shouldReduceMotion ? 0 : tiltX,
                    rotateY: shouldReduceMotion ? 0 : tiltY,
                    z: shouldReduceMotion ? 0 : lift,
                  }}
                  transition={{ duration: 0.36, ease }}
                >
                  <Link aria-label={"View " + project.title + " screenshots"} className={styles.projectPreview} href={"/projects/" + project.slug}>
                    <Image
                      alt={project.title + " dashboard"}
                      className={styles.projectScreenshot}
                      fill
                      sizes="(min-width: 1100px) 880px, (min-width: 780px) 66vw, 94vw"
                      src={project.image}
                    />
                  </Link>

                  <div className={styles.projectInfo}>
                    <p className={styles.projectBadge}>{project.badge}</p>
                    <h3>{project.title}</h3>
                    <p className={styles.projectRole}>{project.role}</p>
                    <p className={styles.projectSolution}>{project.solution}</p>
                    <ul aria-label="Key technologies" className={styles.projectChips}>
                      {[...new Set([...project.stack.frontend, ...project.stack.database])].slice(0, 4).map((technology) => (
                        <li key={technology}><TechIcon aria-hidden="true" className={styles.techIcon} name={technology} />{technology}</li>
                      ))}
                    </ul>
                    <Link className={styles.caseStudyButton} href={"/projects/" + project.slug}>
                      Read Case Study <ArrowUpRight aria-hidden="true" size={17} />
                    </Link>
                  </div>

                  <details className={styles.projectDetails}>
                    <summary>Project details <ChevronDown aria-hidden="true" size={17} /></summary>
                    <dl>
                      <div><dt>Problem</dt><dd>{project.problem}</dd></div>
                      <div><dt>Outcome</dt><dd>{project.outcome}</dd></div>
                    </dl>
                    <ul>{project.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
                  </details>
                </motion.article>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function EducationSection() {
  return (
    <section className={`${styles.section} ${styles.education}`} id="education" tabIndex={-1}>
      <div className={styles.container}>
        <SectionHeader
          title="Education & honors"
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
              viewport={{ once: true, amount: 0.2 }}
              whileInView={{ opacity: 1, x: 0 }}
            >
              <div className={styles.timelineNode}>{entry.period.slice(0, 4)}</div>
              <div className={styles.timelineContent}>
                <span>{entry.period}</span>
                <h3>{entry.degree}</h3>
                <p>
                  {entry.institution} - {entry.location}
                </p>
                <strong className={styles.honorBadge}><Award aria-hidden="true" size={17} />{entry.honors}</strong>
                <ul>
                  {entry.achievements.map((achievement) => (
                    <li key={achievement}>
                      <CheckCircle2 aria-hidden="true" size={15} />
                      {achievement.startsWith("Special Recognition Award") ? (
                        <Link className={styles.awardLink} href="/projects/fusoms-organization-management-system">
                          {achievement}
                        </Link>
                      ) : achievement}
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
    <section className={`${styles.section} ${styles.certifications}`} id="certifications" tabIndex={-1}>
      <div className={styles.container}>
        <SectionHeader
          title="Certifications"
          subtext="Training from Cisco Networking Academy in IT support and cybersecurity."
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
                viewport={{ once: true, amount: 0.2 }}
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
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "unavailable">("idle");

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("unavailable");
    }
  }

  return (
    <section className={`${styles.section} ${styles.contact}`} id="contact" tabIndex={-1}>
      <div className={styles.container}>
        <SectionHeader
          center
          title="Let’s talk about your project."
        />

        <div className={styles.contactGrid}>
          <motion.div
            className={styles.contactMethods}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }}
          >
            <motion.div className={styles.availabilityLine} variants={fadeUp}>
              <span />
              {projectAvailability}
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
            viewport={{ once: true, amount: 0.15 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <h3>Start with a project brief</h3>
            <p>Tell me what you want to build, what it should do, and when you need it.</p>
            <div className={styles.contactActions}>
              <MagneticButton href={projectInquiryHref}>
                Email a Project Brief <Mail aria-hidden="true" size={18} />
              </MagneticButton>
              <button
                className={`${styles.magneticButton} ${styles.magneticButtonSecondary} ${styles.copyButton}`}
                onClick={copyEmail}
                type="button"
              >
                Copy Email <Copy aria-hidden="true" size={17} />
              </button>
            </div>
            <div aria-live="polite" className={styles.copyStatus}>
              {copyStatus === "copied" ? "Email address copied." : null}
              {copyStatus === "unavailable" ? `Copy unavailable. Select the address to copy it: ${profile.email}` : null}
            </div>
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
