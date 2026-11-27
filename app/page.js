"use client";
import { useState, useEffect } from "react";
import { createPortal } from "react-dom";

const email = "shakiramaniego@gmail.com";
const handle = "@shakiramaniego";

const photos = Array(8).fill("Client Name");
const brands = Array(6).fill("Brand");
const videos = Array(4).fill("Client Name");
const testimonials = [
  { quote: "Add your client's testimonial here.", by: "Brand Name" },
  { quote: "Add your client's testimonial here.", by: "Brand Name" },
];
const services = [
  "Going out with friends",
  "Swimming",
  "Playing",
  "Watching movie",
];

const servicePhotos = {
  "Going out with friends": "/going out.jpg",
  "Swimming": "/swimming.jpg",
  "Playing": "/play.jpg",
  "Watching movie": "/movie.jpg",
};

const steps = [
  ["Brief", "You share your product and goals."],
  ["Concept", "I plan content that fits your brand."],
  ["Create", "Natural light, thoughtful composition."],
  ["Deliver", "Edited content, ready to post."],
];
const results = [
  { n: "120%", label: "Engagement growth", sub: "Instagram · Case Study 1" },
  { n: "120%", label: "Engagement growth", sub: "TikTok · Case Study 2" },
  { n: "180%", label: "Engagement growth", sub: "Instagram · Case Study 3" },
];
const cases = [
  {
    brand: "Brand Name",
    text: "End-to-end Instagram strategy covering content development, Reels planning and campaign execution.",
    stats: ["+ 50K Followers", "+ 325K Reels Views", "+ 10K Posts Shares"],
  },
  {
    brand: "Brand Name",
    text: "Full TikTok strategy combining content creation, trend-driven Reels and campaign execution.",
    stats: ["+ 670K Followers", "+ 1M TikTok Views", "+ 20K Posts Shares"],
  },
  {
    brand: "Brand Name",
    text: "Full Instagram strategy with content development, Reels planning and campaign execution.",
    stats: ["+ 100K Followers", "+ 780K Reels Views", "+ 25K Posts Shares"],
  },
];


const Slide = ({ id, tone, children }) => (
  <section className={`slide ${tone}`} id={id}>
    <div className="in">{children}</div>
  </section>
);
const H = ({ children, className = "" }) => <h2 className={`h ${className}`}>{children}</h2>;
const Arch = ({ className = "" }) => <div className={`arch ${className}`} />;
const Spark = ({ style }) => (
  <span className="spark" style={style} aria-hidden="true">✦</span>
);

function ServicesSlide() {
  const [photo, setPhoto] = useState(null);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setPhoto(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const open = (s) => setPhoto({ src: servicePhotos[s], title: s });

  return (
    <Slide id="services" tone="dark">
      <div className="row">
        <H className="vert">Hobbies</H>
        <div className="svc-grid">
          {services.map((s, i) => (
            <div
              className="svc"
              key={s}
              role="button"
              tabIndex={0}
              onClick={() => open(s)}
              onKeyDown={(e) => e.key === "Enter" && open(s)}
            >
              <span className="num">{String(i + 1).padStart(2, "0")}</span>
              {s}
            </div>
          ))}
        </div>
      </div>

      {photo &&
        createPortal(
          <div className="lightbox" onClick={() => setPhoto(null)}>
            <button
              className="lightbox-close"
              aria-label="Close"
              onClick={() => setPhoto(null)}
            >
              ×
            </button>
            <img
              src={photo.src}
              alt={photo.title}
              onClick={(e) => e.stopPropagation()}
            />
          </div>,
          document.body
        )}
    </Slide>
  );
}

export default function Home() {
  return (
    <main>
{/* 1. Cover */}
<Slide id="home" tone="dark">
  <div className="cover">
    <div className="cover-wrap">
      <svg
        viewBox="0 -40 400 400"
        className="cover-svg"
        role="img"
        aria-label="Shakira's Portfolio"
      >
        <defs>
          <path id="arc" d="M 20 200 A 180 180 0 0 1 380 200" />
          <clipPath id="photo-clip">
            <circle cx="200" cy="200" r="125" />
          </clipPath>
        </defs>

        {/* Curved title */}
        <text className="cover-text">
          <textPath
            href="#arc"
            startOffset="50%"
            textAnchor="middle"
            textLength="500"
            lengthAdjust="spacing"
          >
            {"SHAKIRA'S PORTFOLIO"}
          </textPath>
        </text>

        {/* Outer glow ring */}
        <circle cx="200" cy="200" r="137" className="cover-glow" />

        {/* Circular photo */}
        <image
          href="/shakira.pnj.jpg"
          x="64"
          y="47.5"
          width="272"
          height="362"
          clipPath="url(#photo-clip)"
        />

        {/* Ring */}
        <circle cx="200" cy="200" r="125" className="cover-ring" />
      </svg>
    </div>
  </div>

  <p className="eyebrow cover-meta">PASSION • PURPOSE • PROGRESS</p>
  <p className="eyebrow cover-meta cover-meta-r">DAVAO, PHILIPPINES</p>
</Slide>

{/* 2. About */}
<Slide id="about" tone="dark">
  <div className="row mid">
    <div className="col">
      <H>Who am <i>I?</i></H>
      <p className="p">{"My name is Shakira Joy I. Maniego, and this portfolio represents my journey as a student, including my skills, experiences, projects, and achievements. I believe that every experience is an opportunity to learn, grow, and become a better person. I am passionate about improving myself, discovering new things, and working hard to reach my goals. Through this portfolio, I want to share my progress, the lessons I have learned, and the experiences that have helped shape who I am today."}</p>
    </div>

    {/* Arch with photo */}
    <div
      style={{
        width: "clamp(175px, 23vw, 235px)",
        aspectRatio: "3 / 4",
        flexShrink: 0,
        border: "3px solid #fae8e0",
        borderRadius: "999px 999px 12px 12px",
        overflow: "hidden",
        boxShadow: "0 10px 30px rgba(0,0,0,0.35)",
        background: "rgba(255,255,255,0.08)",
      }}
    >
      <img
        src="/aki.jpg"
        alt="Shakira sitting at a cafe"
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "73% center",
          display: "block",
        }}
      />
    </div>

    <div className="col">
      <H>What are my <i>STRENGTHS?</i></H>
      <p className="p">{"My strengths are being honest, flexible, determined, hardworking, and responsible. I always try to do my best in everything I do. I can adjust to new situations, finish my tasks, and face challenges. I do not give up easily, and I am always willing to learn new things. I believe these strengths help me improve myself and become a better person."}</p>
    </div>
  </div>
  <Spark style={{ top: "14%", left: "46%" }} />
  <Spark style={{ bottom: "12%", left: "6%" }} />
</Slide>

{/* 5. My Work */}
<Slide id="work" tone="dark">
  <div className="head-row">
    <H className="xl">My <i>Work</i></H>
    <p className="eyebrow">Recent Projects</p>
  </div>

  <div
    style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "flex-start",
      gap: "2%",
      marginTop: "5vh",
      width: "100%",
    }}
  >
    {[
      {
        name: "Bite",
        img: "/bite-landscape.png",
        link: "https://www.figma.com/proto/6htBTkip6ob92a0aHmWuB3/maniego_act1?node-id=0-3&p=f&t=PnLO2aDaYKotq1J8-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=0%3A3&show-proto-sidebar=1",
      },
      {
        name: "Grillhaus",
        img: "/grillhaus.png",
        link: "https://1drv.ms/u/c/f094d7821a9d8d11/IQB0QHqSs1RWSJEdTGE-BbnVAYwoQIDdKgqn5VtR5KnPEV0?e=TatlXp",
      },
    ].map((p) => (
      <figure key={p.name} style={{ margin: 0, width: "48%" }}>
        <a
          href={p.link}
          target="_blank"
          rel="noopener noreferrer"
          style={{ display: "block", textDecoration: "none" }}
        >
          <div
            style={{
              width: "100%",
              aspectRatio: "1401 / 596",
              overflow: "hidden",
              borderRadius: 14,
              border: "1px solid #f5e6df",
              cursor: "pointer",
            }}
          >
            <img
              src={p.img}
              alt={p.name}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
              }}
            />
          </div>
        </a>
        <figcaption
          style={{ textAlign: "center", marginTop: 12, fontSize: 18 }}
        >
          {p.name}
        </figcaption>
      </figure>
    ))}
  </div>
</Slide>

      {/* 7. Services (Hobbies) */}
      <ServicesSlide />

     {/* 11. Contact */}
      <Slide id="contact" tone="light">
        <div className="row mid">
          <div className="col wide">
            <p className="eyebrow">PASSION • PURPOSE • PROGRESS</p>
            <H className="xl">{"Let's"} <i>work together</i></H>
            <p className="p">{email}</p>
            <p className="p">DAVAO, PHILIPPINES · {handle}</p>
            <a className="btn solid" href={`mailto:${email}`}>Say hello</a>
          </div>

          {/* Circle photo */}
          <div
            style={{
              width: "calc(var(--u) * 24)",
              aspectRatio: "1 / 1",
              flexShrink: 0,
              alignSelf: "center",
              borderRadius: "50%",
              overflow: "hidden",
              border: "3px solid #5b0f1e",
              boxShadow: "0 10px 30px rgba(60, 10, 20, 0.3)",
              background: "#fff",
            }}
          >
            <img
              src="/shakira.pnj.jpg"
              alt="Shakira Joy I. Maniego"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "50% 22%",
                display: "block",
              }}
            />
          </div>
        </div>
        <Spark style={{ top: "12%", right: "30%" }} />
      </Slide>
    </main>
  );
}
