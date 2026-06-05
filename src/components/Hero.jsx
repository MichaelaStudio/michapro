import { useEffect, useMemo, useState } from "react";
import profileImage from "../assets/hero.png";

function Hero({ hero, socials }) {
  const [text, setText] = useState("");
  const [phase, setPhase] = useState("typing");
  const [phraseIndex, setPhraseIndex] = useState(0);

  const phrases = useMemo(() => hero.phrases, [hero.phrases]);

  useEffect(() => {
    let timeout;
    const currentPhrase = phrases[phraseIndex];

    if (phase === "typing") {
      if (text.length < currentPhrase.length) {
        timeout = setTimeout(() => setText(currentPhrase.slice(0, text.length + 1)), 80);
      } else {
        timeout = setTimeout(() => setPhase("pause"), 1200);
      }
    }

    if (phase === "pause") {
      timeout = setTimeout(() => setPhase("deleting"), 900);
    }

    if (phase === "deleting") {
      if (text.length > 0) {
        timeout = setTimeout(() => setText(text.slice(0, -1)), 40);
      } else {
        setPhraseIndex((index) => (index + 1) % phrases.length);
        setPhase("typing");
      }
    }

    return () => clearTimeout(timeout);
  }, [text, phase, phraseIndex, phrases]);

  return (
    <section id="home" className="hero">
      <div className="container hero-inner">
        <div className="hero-left">
          <div className="hero-heading">
            <span className="hero-badge">Welcome</span>
            <h1 className="hero-title">Hi, I'm {hero.name}</h1>
            <p className="hero-subtitle">
              {hero.title}
              <br />
              <strong className="typewriter">{text}</strong>
            </p>
          </div>

          <div className="hero-actions">
            {hero.actions.map((action) => (
              <a key={action.label} href={action.href} className={action.type === "primary" ? "cta-button" : "secondary-button"}>
                {action.label}
              </a>
            ))}
          </div>

          <div className="social-links">
            {socials.map((item) => (
              <a key={item.label} href={item.href} className="social-icon" target="_blank" rel="noreferrer">
                <span>{item.icon}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="hero-right">
          <div className="profile-image">
            <div className="profile-circle">
              <img 
                src={profileImage}
                alt="Michaela Masresha - Professional Profile" 
                className="profile-photo"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
