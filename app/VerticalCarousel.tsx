"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Play } from "lucide-react";
import VideoModal, { type ModalVideo } from "./VideoModal";

const verticalStories = [
  {
    number: "01",
    title: "Golden Goose × Venice Airport",
    category: "Fashion / Short form",
    image: "https://i.ytimg.com/vi/RxlHN1hBqpA/maxresdefault.jpg",
    embed: "https://www.youtube-nocookie.com/embed/RxlHN1hBqpA?autoplay=1&rel=0",
    format: "portrait" as const,
  },
  {
    number: "02",
    title: "De'Longhi Rivelia",
    category: "Commercial / Product",
    image: "/vertical-reel-02.jpg",
    embed: "https://www.instagram.com/reel/DODk2RqjRc1/embed/",
    videoSrc: "/vertical-reel-02.mp4",
    poster: "/vertical-reel-02.jpg",
    format: "portrait" as const,
  },
  {
    number: "03",
    title: "EYEWEAR by DAVID BECKHAM",
    category: "Commercial / Detail",
    image: "/vertical-reel-03.jpg",
    embed: "https://www.instagram.com/reel/DalCQpqjEsc/embed/",
    videoSrc: "/vertical-reel-03.mp4",
    poster: "/vertical-reel-03.jpg",
    format: "portrait" as const,
  },
  {
    number: "04",
    title: "Club Session",
    category: "Event / Social",
    image: "/vertical-reel-04-cover.webp",
    embed: "https://www.instagram.com/reel/DKO9ny5od5J/embed/",
    videoSrc: "/vertical-reel-04.mp4",
    poster: "/vertical-reel-04-cover.webp",
    format: "portrait" as const,
  },
  {
    number: "05",
    title: "ELLE",
    category: "Fashion / Social",
    image: "/vertical-reel-05.jpg",
    embed: "https://www.instagram.com/reel/DJzGxA0zLWt/embed/",
    videoSrc: "/vertical-reel-05.mp4",
    poster: "/vertical-reel-05.jpg",
    format: "portrait" as const,
  },
  {
    number: "06",
    title: "Gym Session",
    category: "Fitness / Social",
    image: "/vertical-reel-06.jpg",
    embed: "https://www.instagram.com/reel/DOvbg5IjdJH/embed/",
    videoSrc: "/vertical-reel-06.mp4",
    poster: "/vertical-reel-06.jpg",
    format: "portrait" as const,
  },
];

// Presentation times of the five stills in venezia-sequenza.webp, in seconds.
const cuts = [0.92, 6.56, 9.44, 14.96, 23.48];

export function FilmSequence() {
  const film = verticalStories[1];
  const [active, setActive] = useState<ModalVideo | null>(null);
  const close = useCallback(() => setActive(null), []);
  return (
    <figure className="sequence">
      <div className="sequence-frames">
        <img src="/venezia-sequenza.webp" alt="" width="1390" height="332" loading="lazy" />
        {cuts.map((startAt) => (
          <button key={startAt} type="button" onClick={() => setActive({ ...film, startAt })}
            aria-label={`Guarda ${film.title} da ${startAt.toLocaleString("it-IT")} secondi`}>
            <Play size={18} fill="currentColor" />
          </button>
        ))}
      </div>
      <figcaption><span>De’Longhi Rivelia, Venezia</span><span><Play size={10} fill="currentColor" /> Scegli un fotogramma</span></figcaption>
      <VideoModal video={active} total="06" onClose={close} />
    </figure>
  );
}

export default function VerticalCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeStory, setActiveStory] = useState<ModalVideo | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [position, setPosition] = useState({ start: true, end: false });
  const closeStory = useCallback(() => setActiveStory(null), []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const update = () => {
      setPosition({
        start: track.scrollLeft < 4,
        end: track.scrollLeft + track.clientWidth >= track.scrollWidth - 4,
      });
    };
    update();
    track.addEventListener("scroll", update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(track);
    return () => { track.removeEventListener("scroll", update); observer.disconnect(); };
  }, []);

  function move(direction: -1 | 1) {
    const track = trackRef.current;
    if (!track) return;
    const item = track.firstElementChild as HTMLElement | null;
    track.scrollBy({
      left: direction * ((item?.offsetWidth ?? 230) + 20),
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  return (
    <section className="vertical-stories" aria-labelledby="vertical-title">
      <div className="vertical-heading">
        <h2 className="collection-title" id="vertical-title">Vertical stories</h2>
        <div className="vertical-controls" hidden={position.start && position.end}>
          <button type="button" onClick={() => move(-1)} disabled={position.start} aria-label="Contenuto precedente" title="Contenuto precedente"><ArrowLeft size={20} /></button>
          <button type="button" onClick={() => move(1)} disabled={position.end} aria-label="Contenuto successivo" title="Contenuto successivo"><ArrowRight size={20} /></button>
        </div>
      </div>
      <div className="vertical-track" ref={trackRef} aria-label="Video verticali">
        {verticalStories.map((story) => (
          <article className="vertical-card" key={story.number}>
            <button type="button" className="vertical-image"
              onClick={() => { setPreview(null); setActiveStory(story); }}
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse" && story.videoSrc && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPreview(story.number);
              }}
              onPointerLeave={() => setPreview(null)}
              aria-label={`Guarda ${story.title}`}>
              <img src={story.image} alt={`Frame da ${story.title}`} loading="lazy" decoding="async" />
              {preview === story.number && story.videoSrc && <video src={story.videoSrc} poster={story.image} autoPlay muted loop playsInline preload="none" aria-hidden="true" />}
              <span className="vertical-number">{story.number} / 06</span>
              <span className="vertical-play-icon" aria-hidden="true"><Play size={16} fill="currentColor" /></span>
            </button>
            <div className="vertical-meta"><h3>{story.title}</h3><p>{story.category}</p></div>
          </article>
        ))}
      </div>
      <VideoModal video={activeStory} total="06" onClose={closeStory} />
    </section>
  );
}
