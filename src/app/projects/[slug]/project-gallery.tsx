"use client";

import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import Image from "next/image";
import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import styles from "./project-detail.module.css";

type Screenshot = { src: string; label: string };

export function ProjectGallery({
  projectTitle,
  screenshots,
}: {
  projectTitle: string;
  screenshots: Screenshot[];
}) {
  const [{ index: selected, direction }, setSlide] = useState({ index: 0, direction: "next" });
  const [viewerOpen, setViewerOpen] = useState(false);
  const viewerRef = useRef<HTMLDialogElement>(null);
  const expandRef = useRef<HTMLButtonElement>(null);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const screenshot = screenshots[selected];

  if (!screenshot) return null;

  function changeSlide(direction: number) {
    setSlide(({ index }) => ({
      index: (index + direction + screenshots.length) % screenshots.length,
      direction: direction > 0 ? "next" : "previous",
    }));
  }

  function selectSlide(index: number) {
    setSlide((previous) => previous.index === index ? previous : {
      index,
      direction: index > previous.index ? "next" : "previous",
    });
  }

  function openViewer() {
    const viewer = viewerRef.current;
    if (!viewer || viewer.open) return;

    viewer.showModal();
    setViewerOpen(true);
  }

  function closeViewer() {
    setViewerOpen(false);
    expandRef.current?.focus({ preventScroll: true });
  }

  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;

    switch (event.key) {
      case "ArrowLeft":
        changeSlide(-1);
        break;
      case "ArrowRight":
        changeSlide(1);
        break;
      case "Home":
        selectSlide(0);
        break;
      case "End":
        selectSlide(screenshots.length - 1);
        break;
      default:
        return;
    }

    event.preventDefault();
  }

  function handleSwipeStart(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch" && event.isPrimary) {
      swipeStart.current = { x: event.clientX, y: event.clientY };
    }
  }

  function handleSwipeEnd(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "touch" || !event.isPrimary) return;

    const start = swipeStart.current;
    swipeStart.current = null;
    if (!start) return;

    const horizontal = event.clientX - start.x;
    const vertical = event.clientY - start.y;
    if (Math.abs(horizontal) > 48 && Math.abs(horizontal) > Math.abs(vertical)) {
      changeSlide(horizontal > 0 ? -1 : 1);
    }
  }

  function renderScreenshot(fullScreen = false) {
    return (
      <div
        className={fullScreen ? `${styles.galleryFrame} ${styles.viewerFrame}` : styles.galleryFrame}
        data-direction={direction}
        onPointerCancel={() => { swipeStart.current = null; }}
        onPointerDown={handleSwipeStart}
        onPointerUp={handleSwipeEnd}
      >
        <Image
          alt={`${projectTitle} ${screenshot.label.toLowerCase()}`}
          className={styles.galleryImage}
          draggable={false}
          fill
          key={screenshot.src}
          loading="eager"
          sizes={fullScreen ? "94vw" : "(min-width: 1320px) 1250px, 95vw"}
          src={screenshot.src}
        />
      </div>
    );
  }

  function renderArrows() {
    if (screenshots.length <= 1) return null;

    return (
      <div className={styles.galleryArrows}>
        <button aria-label="Previous screenshot" onClick={() => changeSlide(-1)} type="button">
          <ChevronLeft aria-hidden="true" size={21} />
        </button>
        <button aria-label="Next screenshot" onClick={() => changeSlide(1)} type="button">
          <ChevronRight aria-hidden="true" size={21} />
        </button>
      </div>
    );
  }

  return (
    <section
      aria-label="Project screenshots"
      className={`${styles.gallery} ${styles.caseSection}`}
      id="screenshots"
      onKeyDown={handleKeyDown}
      tabIndex={-1}
    >
      <figure>
        {renderScreenshot()}
        <figcaption className={styles.galleryBar}>
          <p aria-live={viewerOpen ? "off" : "polite"} className={styles.galleryCaption}>
            <span>{selected + 1} / {screenshots.length}</span> {screenshot.label}
          </p>
          <div className={styles.galleryControls}>
            <button
              aria-label="Open screenshot full screen"
              className={styles.expandButton}
              onClick={openViewer}
              ref={expandRef}
              type="button"
            >
              <Maximize2 aria-hidden="true" size={17} />
              <span>Full screen</span>
            </button>
            {renderArrows()}
          </div>
        </figcaption>
      </figure>

      {screenshots.length > 1 ? (
        <div aria-label="Choose a screenshot" className={styles.thumbnails} role="group">
          {screenshots.map(({ src, label }, index) => (
            <button
              aria-label={`Screenshot ${index + 1}, ${label}`}
              aria-pressed={selected === index}
              key={src}
              onClick={() => selectSlide(index)}
              type="button"
            >
              <Image alt="" draggable={false} fill sizes="160px" src={src} />
            </button>
          ))}
        </div>
      ) : null}

      <dialog
        aria-label={`${projectTitle} screenshots, full screen`}
        className={styles.galleryViewer}
        data-lenis-prevent
        onClose={closeViewer}
        ref={viewerRef}
      >
        <div className={styles.viewerLayout}>
          <header className={styles.viewerHeader}>
            <h2>{projectTitle}</h2>
            <button
              aria-label="Close full-screen screenshot"
              className={styles.expandButton}
              onClick={() => viewerRef.current?.close()}
              type="button"
            >
              <X aria-hidden="true" size={20} />
            </button>
          </header>
          {viewerOpen ? renderScreenshot(true) : null}
          <div className={styles.galleryBar}>
            <p aria-live="polite" className={styles.galleryCaption}>
              <span>{selected + 1} / {screenshots.length}</span> {screenshot.label}
            </p>
            {renderArrows()}
          </div>
        </div>
      </dialog>
    </section>
  );
}
