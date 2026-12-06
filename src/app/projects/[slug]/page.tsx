import type { Metadata } from "next";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjectBySlug, projects } from "@/content/projects";
import { pacBizExperience, pacBizProjectSlug, profile, projects as homepageProjects } from "@/lib/home-portfolio-data";
import { CaseStudyNavigation } from "./case-study-navigation";
import { ProjectGallery } from "./project-gallery";
import styles from "./project-detail.module.css";

type ProjectPageProps = { params: Promise<{ slug: string }> };

const screenshotLabels: Record<string, string> = {
  "FUSOMS-Login.png": "Sign-in screen",
  "FUSOMS-AdminView.png": "Administrator dashboard",
  "FUSOMS-Orgview.png": "Student organization dashboard",
  "Pasokpay-login.png": "Sign-in screen",
  "Pasokpay-adminhrview.png": "HR administrator dashboard",
  "Pasokpay-empview.png": "Employee dashboard",
  "Pac-Biz-Login.png": "Sign-in screen",
  "Pac-Biz-TechView.png": "IT technician dashboard",
  "Pac-Biz-HRview.png": "HR dashboard",
  "Pac-Biz-EmpView.png": "Employee dashboard",
  "Tappark-Login.png": "Sign-in screen",
  "Tappark-dashboard-Admin.png": "Parking administrator dashboard",
  "Tappark-parkingmanagement.png": "Parking area management",
  "Tappark-layoutdesigner.png": "Parking layout designer",
};

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const project = getProjectBySlug((await params).slug);
  if (!project) notFound();

  const description = project.slug === pacBizProjectSlug
    ? "How I helped build the PacBiz ticketing dashboard during my internship and continue improving it as an IT Support Specialist."
    : project.summary;
  const preview = homepageProjects.find(({ slug }) => slug === project.slug)?.image ?? project.image;

  return {
    title: project.title,
    description,
    openGraph: { title: project.title, description, images: [preview] },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const project = getProjectBySlug((await params).slug);
  if (!project) notFound();

  const isPacBiz = project.slug === pacBizProjectSlug;
  const projectIndex = homepageProjects.findIndex(({ slug }) => slug === project.slug);
  const nextProject = homepageProjects[(projectIndex + 1) % homepageProjects.length];
  const preview = homepageProjects.find(({ slug }) => slug === project.slug)?.image ?? project.image;
  const orderedImages = [preview, ...project.proofImages.filter((src) => src !== preview)];
  const screenshots = orderedImages.map((src) => ({
    src,
    label: screenshotLabels[src.split("/").at(-1) ?? ""] ?? "Project screenshot",
  }));

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <nav aria-label="Portfolio" className={styles.topBar}>
          <Link aria-label={`${profile.name}, homepage`} className="portfolio-wordmark" href="/">
            <span className="portfolio-monogram" aria-hidden="true">KD</span>
            <span className="portfolio-wordmark-name">{profile.name}</span>
          </Link>
          <div className={styles.topLinks}>
            <Link className={styles.backLink} href="/#projects">
              <ArrowLeft aria-hidden="true" size={17} /> All projects
            </Link>
            <Link className={styles.contactLink} href="/#contact">
              Discuss a Project <ArrowRight aria-hidden="true" size={17} />
            </Link>
          </div>
        </nav>

        <header className={styles.header}>
          <div>
            <p className={styles.eyebrow}>Case study <span aria-hidden="true">/</span> {project.year}</p>
            <h1>{project.title}</h1>
          </div>
          <div className={styles.headerMeta}>
            <p className={styles.summary}>{project.summary}</p>
            <dl className={styles.role}>
              <dt>My role</dt>
              <dd>{isPacBiz ? `IT Intern → ${pacBizExperience.role}` : project.role}</dd>
            </dl>
          </div>
        </header>

        <CaseStudyNavigation />
        <ProjectGallery projectTitle={project.title} screenshots={screenshots} />

        <div className={styles.detailGrid}>
          <div className={styles.story}>
            <section className={styles.caseSection} id="problem" tabIndex={-1}>
              <h2>Problem</h2>
              <p>{project.problem}</p>
            </section>
            <section className={styles.caseSection} id="what-i-built" tabIndex={-1}>
              <h2>What I built</h2>
              <p>{project.solution}</p>
            </section>
            <section className={styles.caseSection} id="outcome" tabIndex={-1}>
              <h2>Outcome</h2>
              <p>{project.outcome}</p>
            </section>
          </div>
          <div className={styles.sidebar}>
            {isPacBiz ? (
              <section className={styles.detailCard}>
                <h2>Ongoing work</h2>
                <p><time dateTime={pacBizExperience.startDate}>{pacBizExperience.startLabel}</time> – Present</p>
                <ul className={styles.responsibilities}>
                  {pacBizExperience.responsibilities.map((responsibility) => (
                    <li key={responsibility}>{responsibility}</li>
                  ))}
                </ul>
                <Link className={styles.backLink} href="/#experience">
                  View my experience <ArrowRight aria-hidden="true" size={16} />
                </Link>
              </section>
            ) : null}
            <section className={styles.detailCard}>
              <h2>Technology</h2>
              <ul className={styles.technology}>
                {project.stack.map((technology) => <li key={technology}>{technology}</li>)}
              </ul>
            </section>
          </div>
        </div>
        <nav aria-label="More projects" className={styles.moreWork}>
          <Link className={styles.backLink} href="/#projects">
            <ArrowLeft aria-hidden="true" size={17} /> All projects
          </Link>
          <Link className={styles.nextProject} href={`/projects/${nextProject.slug}`}>
            <span><small>Next project</small><strong>{nextProject.title}</strong></span>
            <ArrowRight aria-hidden="true" size={21} />
          </Link>
        </nav>
      </div>
    </main>
  );
}
