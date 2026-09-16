import { useEffect, useMemo, useRef, useState } from "react";

const ASSETS = `${import.meta.env.BASE_URL}assets/`;

const services = [
  {
    title: "Video Editing",
    text: "Reels, brand films, YouTube edits and motion graphics cut to stop the scroll.",
    tags: ["Reels", "Brand films", "Motion"],
    kind: "video",
  },
  {
    title: "Graphic Design",
    text: "Logos, brand systems, social creatives and print that look sharp everywhere.",
    tags: ["Identity", "Social", "Print"],
    kind: "design",
  },
  {
    title: "Web & App Development",
    text: "Fast websites and product interfaces for web, Android and iOS.",
    tags: ["React", "Web", "Mobile"],
    kind: "code",
  },
  {
    title: "SEO & Growth",
    text: "Technical SEO, content structure and analytics that help customers find you.",
    tags: ["Technical", "Content", "Analytics"],
    kind: "seo",
  },
  {
    title: "Content Writing",
    text: "Blogs, web copy, scripts and product messaging with a clear brand voice.",
    tags: ["Blogs", "Web copy", "Scripts"],
    kind: "copy",
  },
  {
    title: "Digital Marketing",
    text: "Paid ads, funnels, email and social campaigns shaped by performance data.",
    tags: ["Paid ads", "Email", "Social"],
    kind: "growth",
  },
];

const clients = [
  {
    label: "Political Campaigns",
    names: ["BJP", "BJD", "TMC", "Congress"],
    text: "Campaign creatives, reels and rapid-turnaround social for election cycles.",
  },
  {
    label: "Healthcare",
    names: ["Peerless Hospital", "Doctor Clinics"],
    text: "Branding, patient education videos and local SEO for hospitals and practices.",
  },
  {
    label: "Business & Real Estate",
    names: ["Pratishtha BBSR", "+ more"],
    text: "Identity, websites and growth marketing for private firms and developers.",
  },
];

const steps = [
  {
    step: "01",
    title: "Discover",
    text: "We map your goals, audience and brand before a single pixel is placed.",
    tags: ["Strategy", "Research", "Moodboard"],
  },
  {
    step: "02",
    title: "Craft",
    text: "Design, edit and build in focused feedback loops, with every asset working toward the brief.",
    tags: ["Design", "Build", "Review"],
  },
  {
    step: "03",
    title: "Launch",
    text: "Ship, measure and optimize so the work keeps performing after it goes live.",
    tags: ["Ship", "Measure", "Optimize"],
  },
];

function useScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;
    let current = 0;

    const tick = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight || 1;
      const target = Math.max(0, Math.min(1, window.scrollY / max));
      current += (target - current) * 0.15;
      setProgress(current);
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return progress;
}

function useSwarm(canvasRef, enabled, pointerRef) {
  useEffect(() => {
    if (!enabled || !canvasRef.current) return undefined;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let raf = 0;
    const points = [];

    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      width = canvas.clientWidth || 1200;
      height = canvas.clientHeight || 720;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      points.length = 0;
      const count = Math.max(70, Math.min(130, Math.floor((width * height) / 12000)));
      for (let i = 0; i < count; i += 1) {
        points.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          size: Math.random() * 1.6 + 0.8,
          green: Math.random() < 0.42,
        });
      }
    };

    const loop = () => {
      ctx.clearRect(0, 0, width, height);
      const rect = canvas.getBoundingClientRect();
      const pointer = pointerRef.current;
      const mx = pointer.active ? pointer.x - rect.left : -9999;
      const my = pointer.active ? pointer.y - rect.top : -9999;

      points.forEach((point) => {
        point.x += point.vx;
        point.y += point.vy;
        if (point.x < -20) point.x = width + 20;
        if (point.x > width + 20) point.x = -20;
        if (point.y < -20) point.y = height + 20;
        if (point.y > height + 20) point.y = -20;

        const dx = point.x - mx;
        const dy = point.y - my;
        const distance = Math.sqrt(dx * dx + dy * dy) || 1;
        if (distance < 140) {
          const force = ((140 - distance) / 140) * 3.5;
          point.x += (dx / distance) * force;
          point.y += (dy / distance) * force;
        }
      });

      ctx.lineWidth = 1;
      for (let i = 0; i < points.length; i += 1) {
        for (let j = i + 1; j < points.length; j += 1) {
          const a = points[i];
          const b = points[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 116) {
            ctx.strokeStyle = `rgba(42,147,69,${((1 - dist / 116) * 0.18).toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      points.forEach((point) => {
        ctx.shadowBlur = point.green ? 8 : 0;
        ctx.shadowColor = "rgba(54,196,107,0.9)";
        ctx.fillStyle = point.green ? "#36c46b" : "rgba(240,244,240,0.82)";
        ctx.fillRect(point.x - point.size, point.y - point.size, point.size * 2, point.size * 2);
      });
      ctx.shadowBlur = 0;
      raf = requestAnimationFrame(loop);
    };

    resize();
    window.addEventListener("resize", resize);
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(raf);
    };
  }, [canvasRef, enabled, pointerRef]);
}

function ServiceVisual({ kind }) {
  if (kind === "video") {
    return (
      <>
        <div className="rec-dot">REC</div>
        <div className="service-icon bars">
          {[0, 1, 2, 3, 4].map((i) => (
            <span key={i} style={{ animationDelay: `${i * -0.19}s` }} />
          ))}
        </div>
        <div className="timeline">
          <span />
        </div>
      </>
    );
  }

  if (kind === "design") {
    return (
      <>
        <div className="service-icon design-chip" />
        <div className="swatches">
          {[0, 1, 2, 3, 4].map((i) => (
            <span key={i} style={{ animationDelay: `${i * -0.25}s` }} />
          ))}
        </div>
      </>
    );
  }

  if (kind === "code") {
    return (
      <>
        <div className="service-icon code-icon">&lt;/&gt;</div>
        <div className="code-block">
          <span>const app = build("antpixel")</span>
          <span>app.ship(web, mobile)</span>
          <span>await app.deploy()</span>
        </div>
      </>
    );
  }

  if (kind === "seo") {
    return (
      <>
        <div className="service-icon search-icon">#1</div>
        <div className="rank-list">
          {["best design studio", "video editing pros", "app developers", "antpixel studio"].map((item, index) => (
            <span key={item}>
              {item}
              <strong>#{4 - index}</strong>
            </span>
          ))}
        </div>
      </>
    );
  }

  if (kind === "copy") {
    return (
      <>
        <div className="service-icon copy-icon">Aa</div>
        <div className="type-line">
          <span>&gt; </span>Words that convert
        </div>
      </>
    );
  }

  return (
    <>
      <div className="service-icon bars small">
        {[0, 1, 2].map((i) => (
          <span key={i} style={{ animationDelay: `${i * -0.22}s` }} />
        ))}
      </div>
      <div className="growth-chart">
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <span key={i} style={{ animationDelay: `${i * -0.18}s` }} />
        ))}
      </div>
    </>
  );
}

function TagList({ tags }) {
  return (
    <div className="tag-list">
      {tags.map((tag) => (
        <span key={tag}>{tag}</span>
      ))}
    </div>
  );
}

function App() {
  const [toast, setToast] = useState("");
  const pointerRef = useRef({ x: 0, y: 0, active: false });
  const rootRef = useRef(null);
  const swarmRef = useRef(null);
  const toastTimerRef = useRef(0);
  const progress = useScrollProgress();

  useSwarm(swarmRef, true, pointerRef);

  const currentYear = useMemo(() => new Date().getFullYear(), []);

  useEffect(() => {
    const onMove = (event) => {
      pointerRef.current = { x: event.clientX, y: event.clientY, active: true };

      const card = event.target.closest?.("[data-tilt]");
      rootRef.current?.querySelectorAll("[data-tilt].is-tilting").forEach((item) => {
        if (item !== card) {
          item.classList.remove("is-tilting");
          item.style.transform = "";
        }
      });
      if (card) {
        const rect = card.getBoundingClientRect();
        const px = event.clientX - rect.left;
        const py = event.clientY - rect.top;
        card.classList.add("is-tilting");
        card.style.transform = `perspective(900px) rotateY(${((px / rect.width - 0.5) * 8).toFixed(2)}deg) rotateX(${(-(py / rect.height - 0.5) * 8).toFixed(2)}deg) translateZ(8px)`;
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  const handlePillClick = (message) => {
    setToast(message);
    window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(""), 2200);
  };

  return (
    <div ref={rootRef} className="site-shell">
      <div className={`toast ${toast ? "is-visible" : ""}`}>
        <span />
        {toast || "Let's go"}
      </div>

      <div className="scroll-progress" aria-hidden="true">
        <span style={{ height: `${progress * 100}%` }} />
        <i style={{ top: `${progress * 100}%` }} />
      </div>

      <div className="ambient one" />
      <div className="ambient two" />

      <nav className="top-nav">
        <a href="#top" aria-label="AntPixel home">
          <img src={`${ASSETS}antpixel-logo-light.png`} alt="AntPixel" />
        </a>
        <div className="nav-links">
          <a href="#services">Services</a>
          <a href="#clients">Clients</a>
          <a href="#approach">Approach</a>
          <a href="#contact">Contact</a>
          <a href="https://antpixel-tracker.antpixel-studio.workers.dev/admin">Admin</a>
          <a className="pill primary" href="#contact" onClick={() => handlePillClick("Let's build - scroll down")}>
            Start a project
          </a>
        </div>
      </nav>

      <main>
        <section id="top" className="hero hero-swarm">
          <div className="hero-visual">
            <canvas ref={swarmRef} />
            <div className="visual-fade" />
          </div>

          <div className="hero-content">
            <p className="eyebrow">// CREATIVE + CODE STUDIO</p>
            <h1>
              Ideas, rendered in <span>pixels</span> that perform.
            </h1>
            <p className="hero-copy">
              AntPixel is a creative + code studio. Video editing, graphic design, web and mobile apps, SEO,
              content, and digital marketing under one roof.
            </p>
            <div className="hero-actions">
              <a className="pill primary" href="#contact" onClick={() => handlePillClick("Let's build - scroll down")}>
                Start a project
              </a>
              <a className="pill secondary" href="#clients" onClick={() => handlePillClick("Trusted work below")}>
                See who we work with
              </a>
            </div>
          </div>
          <div className="scroll-hint">SCROLL / MOVE YOUR CURSOR</div>
        </section>

        <div className="marquee">
          <div>
            {["Video editing", "Motion graphics", "Brand identity", "UI / UX design", "Web development", "SEO & growth", "Social media"]
              .concat(["Video editing", "Motion graphics", "Brand identity", "UI / UX design", "Web development", "SEO & growth", "Social media"])
              .map((item, index) => (
                <span key={`${item}-${index}`}>{item}</span>
              ))}
          </div>
        </div>

        <section id="services" className="section">
          <div className="section-head">
            <div>
              <p className="eyebrow">// WHAT WE DO</p>
              <h2>One studio. Every pixel covered.</h2>
            </div>
            <p>From the first frame to the final ranking, strategy, craft, and code work together.</p>
          </div>
          <div className="service-grid">
            {services.map((service) => (
              <article key={service.title} className="card service-card" data-tilt>
                <ServiceVisual kind={service.kind} />
                <h3>{service.title}</h3>
                <p>{service.text}</p>
                <TagList tags={service.tags} />
              </article>
            ))}
          </div>
        </section>

        <section id="clients" className="section clients-section">
          <div className="section-head">
            <div>
              <p className="eyebrow">// TRUSTED ACROSS INDUSTRIES</p>
              <h2>From national campaigns to hospital floors.</h2>
            </div>
            <p>Brands, political teams and healthcare practices have trusted AntPixel to make their message land.</p>
          </div>

          <div className="stat-row">
            <strong>4+<span>political parties</span></strong>
            <strong>12+<span>clinics and hospitals</span></strong>
            <strong>30+<span>brands and firms</span></strong>
          </div>

          <div className="client-grid">
            {clients.map((client) => (
              <article key={client.label} className="card client-card" data-tilt>
                <p className="mini-title">{client.label}</p>
                <div className="client-names">
                  {client.names.map((name) => (
                    <span key={name}>{name}</span>
                  ))}
                </div>
                <p>{client.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="approach" className="section approach-section">
          <div className="section-head solo">
            <div>
              <p className="eyebrow">// HOW WE WORK</p>
              <h2>A clear path from idea to impact.</h2>
            </div>
          </div>
          <div className="timeline-steps">
            {steps.map((item) => (
              <article key={item.step} className="step-row">
                <div className="step-node">{item.step}</div>
                <div className="card step-card" data-tilt>
                  <span>{`STEP ${item.step}`}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  <TagList tags={item.tags} />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="contact-section">
          <div className="contact-glow" />
          <p className="eyebrow">// LET'S BUILD</p>
          <h2>Let's make something worth watching.</h2>
          <p>Tell us what you are working on. We reply within one business day.</p>
          <div className="contact-actions">
            <a className="pill primary" href="mailto:antpixel360@gmail.com" onClick={() => handlePillClick("Opening your email")}>
              Start a project
            </a>
            <a className="pill secondary mono" href="mailto:antpixel360@gmail.com">
              antpixel360@gmail.com
            </a>
            <a className="pill secondary mono phone-pill" href="tel:+918658888593">
              <span aria-hidden="true">&#9742;</span>
              8658888593
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <img src={`${ASSETS}antpixel-logo-light.png`} alt="AntPixel" />
            <p>A creative + code studio crafting video, design, web &amp; growth that performs - for brands, parties and practices.</p>
            <div className="footer-socials" aria-label="Social links">
              <a href="https://www.facebook.com/share/1HoqrE3aCp/" aria-label="Facebook" target="_blank" rel="noreferrer">FB</a>
              <a href="https://www.instagram.com/antpixel360?igsh=eXBlNm1ybmtzMzg3" aria-label="Instagram" target="_blank" rel="noreferrer">IG</a>
            </div>
          </div>

          <nav className="footer-column" aria-label="Services">
            <h3>Services</h3>
            <a href="#services">Video Editing</a>
            <a href="#services">Graphic Design</a>
            <a href="#services">Web &amp; App Dev</a>
            <a href="#services">SEO &amp; Marketing</a>
          </nav>

          <nav className="footer-column" aria-label="Studio">
            <h3>Studio</h3>
            <a href="#clients">Clients</a>
            <a href="#approach">How we work</a>
            <a href="#contact">Start a project</a>
          </nav>

          <div className="footer-column footer-contact">
            <h3>Get in touch</h3>
            <a href="mailto:antpixel360@gmail.com">antpixel360@gmail.com</a>
            <a href="tel:+918658888593">8658888593</a>
            <p>Bhubaneswar, Odisha, India</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>{"\u00A9"} {currentYear} AntPixel Studio - All rights reserved.</p>
          <div>
            <a href="#top">Privacy</a>
            <a href="#top">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
