import { useEffect, useRef, useState } from "react";

const files = import.meta.glob<string>(
  ["./assets/*", "./imgs/*", "./certificates/*"],
  { eager: true, query: "?url", import: "default" },
);
export const media = Object.fromEntries(
  Object.entries(files).map(([path, url]) => [path.split("/").pop()!, url]),
);

const sections = {
  skills: "About",
  certificates: "Certificates",
  projects: "Projects",
  play: "Play",
  contact: "Contact",
};

function Music() {
  const [playing, setPlaying] = useState(false);
  const audio = useRef<AudioContext | null>(null);
  useEffect(() => {
    if (!playing) return;
    const ctx = audio.current!;
    const notes = [
      220, 330, 415, 494, 330, 277, 370, 330, 185, 277, 330, 415, 247, 330, 370,
      277,
    ];
    let step = 0;
    function chime() {
      const oscillator = ctx.createOscillator();
      const volume = ctx.createGain();
      const now = ctx.currentTime;
      oscillator.frequency.value = notes[step++ % notes.length];
      volume.gain.setValueAtTime(0, now);
      volume.gain.linearRampToValueAtTime(0.038, now + 0.04);
      volume.gain.exponentialRampToValueAtTime(0.0001, now + 2);
      oscillator.connect(volume).connect(ctx.destination);
      oscillator.start();
      oscillator.stop(now + 2);
    }
    chime();
    const timer = setInterval(chime, 560);
    return () => clearInterval(timer);
  }, [playing]);
  function toggle() {
    const ctx = (audio.current ??= new AudioContext());
    if (playing) void ctx.suspend();
    else void ctx.resume();
    setPlaying(!playing);
  }
  const label = playing ? "Pause music" : "Play music";
  return (
    <button
      id="sound"
      onClick={toggle}
      aria-label={label}
      title={label}
      aria-pressed={playing}
    >
      <i />
      <i />
      <i />
      <i />
      <i />
    </button>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  useEffect(() => {
    const root = document.documentElement;
    const links = Object.keys(sections).map(
      (id) => document.getElementById(id)!,
    );
    function update() {
      const length = root.scrollHeight - innerHeight;
      root.style.setProperty(
        "--progress",
        String(scrollY / Math.max(1, length)),
      );
      root.style.setProperty(
        "--scroll",
        String(Math.min(1, Math.max(0, scrollY / innerHeight))),
      );
      const current = links
        .filter((el) => el.getBoundingClientRect().top < innerHeight * 0.45)
        .pop();
      setActive(scrollY >= length - 2 ? "contact" : (current?.id ?? ""));
    }
    function close(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("keydown", close);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("keydown", close);
    };
  }, []);
  return (
    <header>
      <div className="progress" />
      <a className="brand" href="#home" onClick={() => setOpen(false)}>
        Pranjal Kharel<span>.</span>
      </a>
      <nav
        aria-label="Portfolio"
        id="navigation"
        className={open ? "open" : ""}
      >
        {Object.entries(sections).map(([id, title]) => (
          <a
            key={id}
            href={"#" + id}
            onClick={() => setOpen(false)}
            aria-current={active === id ? "location" : undefined}
          >
            {title}
          </a>
        ))}
      </nav>
      <Music />
      <a
        className="button resume"
        href={media["Pranjal_KhareL_Resume.pdf"]}
        target="_blank"
        rel="noopener"
      >
        Résumé ↗
      </a>
      <button
        id="menu"
        aria-controls="navigation"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? "Close" : "Menu"}
      </button>
    </header>
  );
}

type Entry = {
  id: string;
  title: string;
  image?: string;
  category?: string;
  site?: string;
  repo?: string;
  story?: string;
  tech?: string;
};
const certificates: Entry[] = [
  {
    id: "cloud",
    title: "AWS Academy Graduate – Cloud Operations",
    image: Object.keys(media).find((key) => key.startsWith("AWS_")),
  },
  {
    id: "management",
    title: "Project Management",
    image: "skill_lab_project_mgmt.png",
  },
  { id: "hult", title: "Hult Prize", image: "Hult_prize.jpg" },
  { id: "it", title: "IT Essentials", image: "IT_essential.jpg" },
  { id: "linux", title: "Linux Unhatched", image: "NDG_linux.jpg" },
];
const projects: Entry[] = [
  {
    id: "fuchey",
    title: "Fuchey",
    image: "fuchey-device.jpg",
    category: "ESP32",
    site: "https://fuchey.xyz/",
    repo: "Fuchey",
    tech: "ESP32-S3 · Solana · Web Serial",
    story:
      "A pocket hardware wallet with a USB web companion. The browser prepares a Solana transaction. The device shows the details and waits for a physical button press before signing.",
  },
  {
    id: "climate",
    title: "Indoor Climate Monitoring System",
    image: "climate.jpg",
    category: "ESP32",
    repo: "IndoorClimateMonitoring_ESP32",
    tech: "ESP32 · Sensors · Node.js",
    story:
      "A weather station for the room. The ESP32 collects readings from the sensors and sends them to a server so I can check indoor conditions in a browser.",
  },
  {
    id: "servo",
    title: "Arduino Servo Controller",
    category: "Arduino",
    site: "https://wokwi.com/projects/433176812535179265",
    tech: "Arduino · C++ · Wokwi",
    story:
      "Type an angle in the serial monitor and watch the servo turn. The sketch checks the input against the motor’s 0–180° range before sending it to the servo.",
  },
  {
    id: "firebase",
    title: "ESP32 Firebase Realtime Monitoring and Control",
    image: "firebase.jpg",
    category: "ESP32",
    site: "https://pk-esp32-rtdb.web.app/",
    repo: "esp_firebase",
    tech: "ESP32 · Firebase · JavaScript",
    story:
      "A two-way connection between a web dashboard and a microcontroller. A light sensor sends readings to Firebase while dashboard controls adjust the LED brightness.",
  },
  {
    id: "grantha",
    title: "Grantha Bookstore",
    image: "grantha.jpg",
    category: "JavaScript",
    site: "https://bookstore-pk.netlify.app/",
    repo: "grantha_bookstore",
    tech: "React · JavaScript",
    story:
      "An online bookstore where readers can browse categories, explore individual books and put together a shopping cart.",
  },
  {
    id: "judicial",
    title: "National Judicial Portal",
    image: "judicial.jpg",
    category: "JavaScript",
    site: "https://judicialportal.netlify.app/",
    repo: "judicial_portal",
    tech: "JavaScript · e-Governance",
    story:
      "A prototype that organizes case filing, tracking, judgments and legal help around the tasks a visitor comes to complete.",
  },
  {
    id: "todo",
    title: "To Do List",
    image: "todo.jpg",
    category: "JavaScript",
    site: "https://belly1v123.github.io/js_to_do_list/",
    repo: "js_to_do_list",
    tech: "HTML · CSS · JavaScript",
    story:
      "A small browser-based list for capturing tasks and tracking what’s done. I used plain JavaScript to connect the input, list and task actions.",
  },
];

function Links({ entry }: { entry: Entry }) {
  return (
    <div className="links">
      {entry.site && (
        <a href={entry.site} target="_blank" rel="noopener">
          {entry.id === "servo" ? "Simulate" : "Live site"} ↗
        </a>
      )}
      {entry.repo && (
        <a
          href={"https://github.com/belly1v123/" + entry.repo}
          target="_blank"
          rel="noopener"
        >
          GitHub ↗
        </a>
      )}
      {!entry.category && entry.image && (
        <a href={media[entry.image]} target="_blank" rel="noopener">
          Full certificate ↗
        </a>
      )}
    </div>
  );
}

function Preview({ entry }: { entry: Entry }) {
  return entry.image ? (
    <img loading="lazy" src={media[entry.image]} alt={entry.title} />
  ) : (
    <i className="sprite servo" />
  );
}

export function Gallery() {
  const [filter, setFilter] = useState("All");
  const [detail, setDetail] = useState<Entry>();
  const shelf = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    function sync() {
      const entry = [...projects, ...certificates].find(
        (item) => location.hash === "#project-" + item.id,
      );
      setDetail(entry);
      if (!entry) dialog.current?.close();
    }
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  useEffect(() => {
    if (detail) {
      dialog.current!.showModal();
      dialog.current!.scrollTop = 0;
    }
  }, [detail]);
  function show(entry: Entry) {
    history.pushState({ preview: true }, "", "#project-" + entry.id);
    setDetail(entry);
  }
  function close() {
    if (history.state?.preview) history.back();
    else {
      history.replaceState(null, "", location.pathname + location.search);
      dialog.current?.close();
      setDetail(undefined);
    }
  }
  function slide(direction: number) {
    const row = shelf.current!;
    const distance =
      row.children[1].getBoundingClientRect().left -
      row.children[0].getBoundingClientRect().left;
    if (
      direction > 0 &&
      row.scrollLeft + row.clientWidth >= row.scrollWidth - 2
    )
      row.scrollTo({ left: 0 });
    else if (direction < 0 && row.scrollLeft <= 1)
      row.scrollTo({ left: row.scrollWidth });
    else row.scrollBy({ left: direction * distance });
  }
  return (
    <>
      <section id="certificates" className="wrap">
        <div className="heading">
          <h2>Certificates</h2>
          <div className="arrows">
            <button aria-label="Previous certificate" onClick={() => slide(-1)}>
              ←
            </button>
            <button aria-label="Next certificate" onClick={() => slide(1)}>
              →
            </button>
          </div>
        </div>
        <div className="shelf" ref={shelf}>
          {certificates.map((entry) => (
            <button key={entry.id} onClick={() => show(entry)}>
              <Preview entry={entry} />
              <strong>{entry.title}</strong>
            </button>
          ))}
        </div>
      </section>
      <section id="projects" className="wrap">
        <h2>Selected projects</h2>
        <div className="filters" role="group" aria-label="Filter projects">
          {["All", "Arduino", "ESP32", "JavaScript"].map((label) => (
            <button
              key={label}
              aria-pressed={filter === label}
              onClick={() => setFilter(label)}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="grid">
          {projects
            .filter((entry) => filter === "All" || entry.category === filter)
            .map((entry) => (
              <article key={entry.id}>
                <button
                  className={"preview " + entry.id}
                  onClick={() => show(entry)}
                  aria-label={"View " + entry.title}
                >
                  <Preview entry={entry} />
                </button>
                <small>{entry.tech}</small>
                <h3>
                  <button onClick={() => show(entry)}>{entry.title}</button>
                </h3>
                <Links entry={entry} />
              </article>
            ))}
        </div>
      </section>
      <dialog
        ref={dialog}
        aria-labelledby="detail-title"
        onCancel={(event) => {
          event.preventDefault();
          close();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
      >
        <button id="close" aria-label="Close" onClick={close}>
          ×
        </button>
        {detail && (
          <div id="detail">
            <Preview entry={detail} />
            <small>{detail.tech}</small>
            <h3 id="detail-title">{detail.title}</h3>
            {detail.story && <p>{detail.story}</p>}
            <Links entry={detail} />
          </div>
        )}
      </dialog>
    </>
  );
}
