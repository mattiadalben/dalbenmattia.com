"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type TouchEvent } from "react";
import { ArrowLeft, ArrowRight, Play } from "lucide-react";
import StillButton from "./StillButton";
import VideoModal, { type ModalVideo } from "./VideoModal";

const projects = [
  {
    number: "01",
    id: "villa-tania",
    title: "Villa Tania",
    category: "Hospitality film",
    year: "2026",
    image:
      "https://i.vimeocdn.com/video/2185113255-6e55f7d3bd0a99c90e1b2c1d990a369a522fe763b6bf17e469072f09a85b3734-d_1280x720?region=us",
    embed: "https://player.vimeo.com/video/1214241491?autoplay=1&title=0&byline=0&portrait=0",
  },
  {
    number: "02",
    id: "cesaro-mac-import",
    title: "Cesaro Mac Import",
    category: "Corporate film",
    year: "2025",
    image: "/project-02-cesaro-cover.webp",
    embed: "https://www.youtube-nocookie.com/embed/L0iOfGwfcU8?autoplay=1&rel=0",
    youtubeId: "L0iOfGwfcU8",
    startAt: 37,
  },
  {
    number: "03",
    id: "alium-restaurant",
    title: "Alium Restaurant",
    category: "Hospitality film",
    year: "2025",
    image:
      "https://i.vimeocdn.com/video/1974099067-7e9b7a36b074039d30112fea2e9c269618c6b1fc453ddc1138ab20b9f828b5ba-d_1280x720?region=us",
    embed: "https://player.vimeo.com/video/1049705710?autoplay=1&title=0&byline=0&portrait=0",
  },
  {
    number: "04",
    id: "matteo-melody",
    title: "Matteo & Melody",
    category: "Wedding film",
    year: "2024",
    image: "https://i.ytimg.com/vi/ahg4CTJGpq0/maxresdefault.jpg",
    embed: "https://www.youtube-nocookie.com/embed/ahg4CTJGpq0?autoplay=1&rel=0",
  },
  {
    number: "05",
    id: "cleopatra-ink",
    title: "Cleopatra Ink – Ocean Colors",
    category: "Tattoo cinematic · Playa del Carmen",
    year: "2026",
    image:
      "https://i.vimeocdn.com/video/2234397878-67435be938ccb3f2d388e37d4cfc6fe927dd1cc5ef0869469e24ef719ac9030e-d_1280x720?region=us",
    embed: "https://player.vimeo.com/video/1253073095?autopause=0&player_id=0&app_id=58479&autoplay=1",
  },
  {
    number: "06",
    id: "maisonb-interiors",
    title: "MaisonB interiors",
    category: "Store presentation",
    image: "https://i.ytimg.com/vi/lgQzaLV3VcE/maxresdefault.jpg?v=20261229",
    embed: "https://www.youtube-nocookie.com/embed/lgQzaLV3VcE?autoplay=1&rel=0",
  },
];

const total = String(projects.length).padStart(2, "0");

export default function ProjectShowcase() {
  const [selected, setSelected] = useState(0);
  const [activeProject, setActiveProject] = useState<ModalVideo | null>(null);
  const closeProject = useCallback(() => setActiveProject(null), []);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const skipClick = useRef(false);

  useEffect(() => {
    function selectFromHash() {
      const index = projects.findIndex(project => "#" + project.id === window.location.hash);
      if (index >= 0) setSelected(index);
    }
    selectFromHash();
    window.addEventListener("hashchange", selectFromHash);
    return () => window.removeEventListener("hashchange", selectFromHash);
  }, []);

  function step(direction: number) {
    setSelected(current => (current + direction + projects.length) % projects.length);
  }

  function handleKeys(event: KeyboardEvent<HTMLElement>) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const next = (selected + (event.key === "ArrowRight" ? 1 : -1) + projects.length) % projects.length;
    setSelected(next);
    const group = event.currentTarget.querySelector(".film-strip:focus-within, .film-thumbs:focus-within");
    if (group) {
      requestAnimationFrame(() => group.querySelectorAll("button")[next].focus({ preventScroll: true }));
    }
  }

  function startSwipe(event: TouchEvent) {
    skipClick.current = false;
    const touch = event.touches[0];
    touchStart.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
  }

  function endSwipe(event: TouchEvent) {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start) return;
    const dx = event.changedTouches[0].clientX - start.x;
    const dy = event.changedTouches[0].clientY - start.y;
    if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      skipClick.current = true;
      step(dx < 0 ? 1 : -1);
    }
  }

  return (
    <>
      <div className="film-gallery" role="region" aria-label="Film selezionati"
        aria-roledescription="carosello" onKeyDown={handleKeys}>
        {projects.map(project => <span className="film-anchor" key={project.id} id={project.id} />)}
        <div className="film-strip" onTouchStart={startSwipe} onTouchEnd={endSwipe}
          onTouchCancel={() => { touchStart.current = null; }}
          onPointerDown={() => { skipClick.current = false; }}>
          {projects.map((project, index) => {
            const current = index === selected;
            return (
              <StillButton key={project.id} className="film-panel" shots={4}
                sheet={current ? `/film-${project.number}.webp` : undefined}
                aria-current={current ? "true" : undefined}
                aria-label={`${current ? "Guarda" : "Seleziona"} ${project.title}`}
                onClick={event => {
                  if (skipClick.current && event.detail) return;
                  if (current) setActiveProject(project);
                  else setSelected(index);
                }}>
                <img className={`film-cover cover-${project.id}`} src={project.image}
                  alt="" loading="lazy" decoding="async" draggable={false} />
                <span className="film-number">{project.number}</span>
                <span className="film-spine">{project.title}</span>
                <span className="film-caption">
                  <span className="film-title">{project.title}</span>
                  <span className="film-detail">{project.category}{project.year && " · " + project.year}</span>
                </span>
                <span className="play-disc" aria-hidden="true"><Play size={22} fill="currentColor" /></span>
              </StillButton>
            );
          })}
        </div>
        <div className="film-thumbs">
          {projects.map((project, index) => (
            <button type="button" key={project.id} aria-label={`Seleziona ${project.title}`}
              aria-pressed={selected === index} onClick={() => setSelected(index)}>
              <img className={`film-cover cover-${project.id}`} src={project.image}
                alt="" loading="lazy" decoding="async" draggable={false} />
            </button>
          ))}
        </div>
        <div className="film-controls">
          <span aria-live="polite" aria-atomic="true">
            <span className="sr-only">{projects[selected].title} </span>
            <strong>{projects[selected].number}</strong> / {total}
          </span>
          <div className="film-progress" aria-hidden="true">
            {projects.map((project, index) => <span key={project.id} className={index === selected ? "is-current" : ""} />)}
          </div>
          <button type="button" className="icon-button" aria-label="Film precedente" onClick={() => step(-1)}><ArrowLeft size={20} /></button>
          <button type="button" className="icon-button" aria-label="Film successivo" onClick={() => step(1)}><ArrowRight size={20} /></button>
        </div>
      </div>
      <VideoModal video={activeProject} total={total} onClose={closeProject} />
    </>
  );
}
