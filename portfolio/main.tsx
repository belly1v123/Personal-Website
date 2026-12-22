import { useRef } from "react";
import { createRoot } from "react-dom/client";
import { Header, Gallery, media } from "./portfolio";
import { Circuit } from "./Circuit";

function App() {
  const beat = useRef<HTMLAudioElement>(null);
  function playBeat() {
    if (beat.current) {
      beat.current.currentTime = 0;
      void beat.current.play();
    }
  }
  return (
    <>
      <Header />
      <main>
        <section id="home">
          <div className="stage">
            <div className="stars" aria-hidden="true"></div>
            <div className="orbit" aria-hidden="true">
              <i className="sprite moon"></i>
              <i className="sprite chip"></i>
              <i className="sprite mountains"></i>
              <i className="sprite camera"></i>
              <i className="sprite pen"></i>
              <i className="sprite pack"></i>
            </div>
            <h1>
              <span>Pranjal</span>
              <img src={media["pranjal.png"]} alt="" width="680" height="680" />
              <span>Kharel</span>
            </h1>
            <p className="intro">IoT &amp; Embedded Systems</p>
            <a className="scroll" href="#skills">
              Scroll to explore<i></i>
            </a>
          </div>
        </section>
        <section id="skills" className="wrap">
          <div>
            <h2>
              Hi, I’m Pranjal<span>.</span>
            </h2>
            <p>
              I’m a B.Sc. CSIT student and a self-taught IoT developer. I like
              building things I can hold in my hands, then writing the software
              that brings them to life.
            </p>
            <p>
              I work with ESP32 and Arduino, from wiring sensors to sending data
              to a server and updating firmware over the air. With{" "}
              <a href="#project-fuchey">Fuchey</a>, I’ve also been exploring how
              a physical device can work with a web wallet.
            </p>
            <p>
              I’ve mentored students in IoT and served as Campus Director for
              the Hult Prize OnCampus program in 2024–25. Away from the
              breadboard, I enjoy photography.
            </p>
            <ul className="skills">
              <li>C / C++</li>
              <li>Arduino</li>
              <li>ESP32</li>
              <li>JavaScript</li>
              <li>HTML / CSS</li>
              <li>Canva</li>
            </ul>
          </div>
          <figure>
            <img
              src={media["heroimage.jpg"]}
              alt="Pranjal Kharel"
              loading="lazy"
            />
            <i className="sprite camera"></i>
          </figure>
        </section>
        <section className="wrap interests">
          <img
            src={media["street.jpg"]}
            loading="lazy"
            alt="Pixel art of a street photographer at dusk in Kathmandu"
          />
          <div>
            <h2>Off the clock</h2>
            <p>
              I love trekking and photographing the street. Sometimes I’m
              looking for a face in a crowd, sometimes it’s the moon over a
              ridgeline.
            </p>
            <p>
              I’m also fond of fountain pens. There’s something about the way a
              nib meets paper that keeps me coming back.
            </p>
            <a
              className="button"
              href="https://www.instagram.com/pranjalkharel/"
            >
              Instagram ↗
            </a>
          </div>
        </section>
        <img
          className="trail"
          src={media["trail.jpg"]}
          alt="A trekker overlooking the Himalayas under a full moon"
          loading="lazy"
        />
        <Gallery />
        <Circuit />
        <section id="contact" className="wrap">
          <div>
            <i className="sprite pen"></i>
            <h2>
              Say hello<span>.</span>
            </h2>
            <p>Have a project in mind, or want to talk hardware?</p>
            <div className="social">
              <a href="https://github.com/belly1v123">GitHub ↗</a>
              <a href="https://www.linkedin.com/in/pranjal-kharel-35489819a/">
                LinkedIn ↗
              </a>
              <a href="https://www.instagram.com/pranjalkharel/">
                Instagram ↗
              </a>
            </div>
          </div>
          <form action="https://formspree.io/f/xblydonk" method="post">
            <label>
              Name
              <input name="name" autoComplete="name" required />
            </label>
            <label>
              Email
              <input
                name="_replyto"
                type="email"
                autoComplete="email"
                required
              />
            </label>
            <label>
              Message<textarea name="message" rows={4} required></textarea>
            </label>
            <button className="button">Send message ↗</button>
          </form>
        </section>
      </main>
      <footer className="wrap">
        Made with{" "}
        <button id="heart" onClick={playBeat} aria-label="Play heartbeat">
          ♥
        </button>{" "}
        by Pranjal Kharel<a href="#home">Back to top ↑</a>
      </footer>
      <audio ref={beat} src={media["heart-sound.m4a"]} preload="none"></audio>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
