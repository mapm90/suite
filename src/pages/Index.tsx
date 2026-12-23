import { useEffect} from "react";
import vdmm from "../medias/vdmm-services.png";
import HeroSection from "@/components/HeroSection";
import preview from "../medias/previw geoclima.png";
import previewdc from "../medias/previw data calc.png";
import previewcalc from "../medias/previw calc.png";
import previewcalorias from "../medias/previw calorias.png";
import previewcalculadoraIMC from "../medias/previw calculadora IMC.png";
import unidos from "../medias/sms_compacto_play_512.png";
import playmusic from "../medias/preview playmusic.png";

import parquegrande from "../medias/preview parquegrande.png";
import parquedelagua from "../medias/preview parquedelagua.png";
import belen from "../medias/preview belenzaragoza2026.png";
import andamios from "../medias/preview andamios.png";
import avatarwall from "../medias/avatarwall_play_512.png";
/* ── Inject Google Fonts once ── */
if (typeof document !== "undefined" && !document.getElementById("pf-fonts")) {
  const l = document.createElement("link");
  l.id = "pf-fonts";
  l.rel = "stylesheet";
  l.href =
    "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&display=swap";
  document.head.appendChild(l);
}


const EMAIL = "mpmorales05@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/miguel-alejandro-perez-morales-62360b26a";

const navLinks = [
  ["Work", "#work"],
  ["About", "#about"],
  ["Contact", `mailto:${EMAIL}`],
];

const footerLinks = [
  ["GitHub", "https://github.com/mapm90"],
  ["LinkedIn", LINKEDIN],
  ["Contact", `mailto:${EMAIL}`],
];
/* ── SVG Icons ── */
const IconExternal = () => (
  <svg
    width={10}
    height={10}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
);
const IconGithub = () => (
  <svg
    width={10}
    height={10}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22" />
  </svg>
);

/* ── Shared card styles ── */
const cardBase: React.CSSProperties = {
  background: "#0f1011",
  border: "1px solid #2a2d31",
  borderRadius: 12,
  overflow: "hidden",
  display: "flex",
  flexDirection: "column",
  position: "relative",
  transition: "border-color .25s, box-shadow .25s, transform .25s",
};

const CardFooter = ({
  vercelUrl,
  apkUrl,
  githubUrl,
}: {
  vercelUrl?: string;
  apkUrl?: string;
  githubUrl: string;
}) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      paddingTop: ".85rem",
      borderTop: "1px solid #1e2023",
    }}
  >
    <div style={{ display: "flex", gap: ".9rem" }}>
      {vercelUrl && (
      <a
        href={vercelUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="pf-lnk"
        style={{
          display: "flex",
          alignItems: "center",
          gap: ".28rem",
          fontSize: ".69rem",
          fontWeight: 500,
          textDecoration: "none",
          color: "#6b7280",
          transition: "color .15s",
          fontFamily: "'Inter',sans-serif",
        }}
      >
        <IconExternal /> Demo
      </a>
      )}
      {apkUrl && (
        <a
          href={apkUrl}
          className="pf-lnk"
          style={{ display: "flex", alignItems: "center", gap: ".28rem", fontSize: ".69rem", fontWeight: 500, textDecoration: "none", color: "#6b7280", transition: "color .15s", fontFamily: "'Inter',sans-serif" }}
        >
          ↓ Download APK
        </a>
      )}
      <a
        href={githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="pf-lnk"
        style={{
          display: "flex",
          alignItems: "center",
          gap: ".28rem",
          fontSize: ".69rem",
          fontWeight: 500,
          textDecoration: "none",
          color: "#6b7280",
          transition: "color .15s",
          fontFamily: "'Inter',sans-serif",
        }}
      >
        <IconGithub /> Source
      </a>
    </div>
    <span
      className="pf-arr"
      style={{
        fontSize: ".85rem",
        color: "#4b5260",
        transition: "color .2s, transform .2s",
        display: "inline-block",
      }}
    >
      ↗
    </span>
  </div>
);

const Tag = ({
  label,
  variant = "purple",
}: {
  label: string;
  variant?: "purple" | "cyan";
}) => (
  <span
    style={{
      fontSize: ".6rem",
      fontWeight: 500,
      letterSpacing: ".04em",
      padding: ".18rem .55rem",
      borderRadius: 5,
      background:
        variant === "cyan" ? "rgba(56,189,248,.10)" : "rgba(124,110,240,.10)",
      color: variant === "cyan" ? "#38bdf8" : "#7c6ef0",
      border:
        variant === "cyan"
          ? "1px solid rgba(56,189,248,.18)"
          : "1px solid rgba(124,110,240,.18)",
      fontFamily: "'Inter',sans-serif",
    }}
  >
    {label}
  </span>
);

const CardGlow = () => (
  <div
    className="pf-card-glow"
    style={{
      position: "absolute",
      inset: 0,
      borderRadius: 12,
      background:
        "linear-gradient(135deg,rgba(124,110,240,0.07) 0%,transparent 55%)",
      opacity: 0,
      transition: "opacity .3s",
      pointerEvents: "none",
      zIndex: 0,
    }}
  />
);

const CardImg = ({
  src,
  alt,
  height,
  iconBg,
}: {
  src: string;
  alt: string;
  height: number;
  iconBg?: string;
}) => (
  <div
    style={{
      width: "100%",
      height,
      overflow: "hidden",
      position: "relative",
      flexShrink: 0,
      zIndex: 1,
      borderBottom: "1px solid #2a2d31",
      background: iconBg,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}
  >
    <img
      src={src}
      alt={alt}
      className={iconBg ? "pf-card-icon" : "pf-card-img"}
      style={
        iconBg
          ? {
              height: "72%",
              aspectRatio: "1",
              borderRadius: "22%",
              boxShadow: "0 10px 30px rgba(0,0,0,.35)",
              transition: "transform .4s",
            }
          : {
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
              filter: "brightness(.72) saturate(.75)",
              transition: "transform .55s cubic-bezier(.25,.46,.45,.94), filter .3s",
            }
      }
    />
    <div
      className="pf-card-line"
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        height: 1.5,
        background: "linear-gradient(90deg,#7c6ef0,#38bdf8,transparent 80%)",
        transform: "scaleX(0)",
        transformOrigin: "left",
        transition: "transform .45s cubic-bezier(.25,.46,.45,.94)",
      }}
    />
  </div>
);

const CardNum = ({ n }: { n: number }) => (
  <span
    style={{
      fontSize: ".65rem",
      fontWeight: 500,
      color: "#4b5260",
      letterSpacing: ".06em",
      fontFamily: "'Inter',sans-serif",
    }}
  >
    {String(n).padStart(2, "0")}
  </span>
);
type Project = {
  title: string;
  desc: string;
  img: string;
  iconBg?: string;
  tags: string[];
  github: string;
  demo?: string;
  apk?: string;
  span?: 1 | 2 | 3;
  height?: number;
};

const GH = "https://github.com/mapm90/";
const CYAN = ["API", "Audio", "Jetpack Compose", "Material 3"];

// El orden y el "span" forman filas de 3 columnas
const projects: Project[] = [
  { title: "Parque Grande Expedition", img: parquegrande, tags: ["React", "Gamification"],
    desc: "Digital gymkhana for families: seven gnome challenges and seven letters that reveal a hidden word.",
    demo: "https://parquegrande.lastribusdelparque.es/", github: GH + "park-gnome-quest" },
  { title: "Parque del Agua Expedition", img: parquedelagua, tags: ["React", "Gamification"],
    desc: "Nature trail through Zaragoza’s water park: discover wildlife, collect letters and solve the secret word.",
    demo: "https://parquedelagua.lastribusdelparque.es/", github: GH + "water-park-expedition" },
  { title: "Belén de Zaragoza Crossword", img: belen, tags: ["HTML", "JavaScript"],
    desc: "Interactive, printable crossword about Zaragoza’s nativity scene, with a secret word to uncover.",
    demo: "https://belenzaragoza2026.lastribusdelparque.es/", github: GH + "Belen2026" },

  { title: "VDMM Services", img: vdmm, height: 256, tags: ["React", "TypeScript", "Tailwind", "API"],
    desc: "Responsive business website presenting tech services and expertise, guiding users toward contact — production-grade, client-facing platform.",
    demo: "https://vdmm-services.vercel.app/", github: GH + "vsolutions-frontend" },
  { title: "SMS Adapt", img: unidos, iconBg: "linear-gradient(135deg,#4F46E5,#14B8A6)", height: 256, tags: ["Kotlin", "Jetpack Compose", "Material 3"],
    desc: "An SMS app for when there’s little or no internet. It rewrites your messages in shorthand before sending them, so you can say more in fewer SMS and pay less. You choose how much to shorten.",
    apk: "https://drive.google.com/uc?export=download&id=1mqblcnIS7t3mHPLx9QjB8hnVPMHBdVeh", github: GH + "sms_shorter" },
  { title: "AvatarWall", img: avatarwall, iconBg: "#161228", height: 256, tags: ["Kotlin", "Material 3"],
    desc: "A small social network that lives on your wallpaper. Design your own avatar, join a room with friends and see the whole room, you and everyone in it, right on your home screen.",
    apk: "https://drive.google.com/uc?export=download&id=1_TZoQb2kjKGEmWA3e2JMGuRGoCwzMTFg", github: GH + "avataswall" },

  { title: "Clima Mundial", img: preview, tags: ["React", "API"],
    desc: "Real-time weather — temperature, humidity, wind and forecasts for any location worldwide.",
    demo: "https://geo-clima.vercel.app/", github: GH + "geo_clima" },
  { title: "Calorie Calculator", img: previewcalorias, tags: ["React", "TypeScript"],
    desc: "Estimate calories burned or required based on activity level and fitness goals.",
    demo: "https://caloriesreduct.vercel.app/", github: GH + "caloriesreduct" },
  { title: "BMI Calculator", img: previewcalculadoraIMC, tags: ["React", "TypeScript"],
    desc: "Calculate Body Mass Index, check weight category and track fitness progress.",
    demo: "https://bmicalculators.vercel.app/", github: GH + "bmicalculator" },

  { title: "Scientific Calculator", img: previewcalc, height: 256, tags: ["React", "TypeScript"],
    desc: "Accurate mathematical operations with smooth, intuitive UX designed for precision.",
    demo: "https://supcalculator.vercel.app/", github: GH + "calculator" },
  { title: "Music Player", img: playmusic, height: 256, tags: ["React", "TypeScript", "Audio"],
    desc: "Modern browser music player — search, playback, playlist management. Sleek interface with smooth performance.",
    demo: "https://playamusic.vercel.app/", github: GH + "playmusic" },
  { title: "Scaffold & Hoist Reports", img: andamios, height: 256, tags: ["React"],
    desc: "Reporting tool for electric scaffolds and construction hoists.",
    demo: "https://andamios-y-montacargas.vercel.app/", github: GH + "andamios-y-montacargas" },

  { title: "Elapsed Time Calculator", img: previewdc, span: 3, tags: ["React", "TypeScript"],
    desc: "Calculate time between two dates — years, months, days — instantly and accurately. A clean utility built for everyday use.",
    demo: "https://databetwen.vercel.app/", github: GH + "data_time" },
];

const ProjectCard = ({ p, n }: { p: Project; n: number }) => {
  const span = p.span ?? 1;
  const horizontal = span === 3;

  return (
    <div
      className={horizontal ? "pf-card pf-card-h" : "pf-card"}
      style={{ ...cardBase, gridColumn: `span ${span}`, flexDirection: horizontal ? "row" : "column" }}
    >
      <CardGlow />
      {horizontal ? (
        <div
          className="pf-card-img-wrap"
          style={{ width: 380, flexShrink: 0, overflow: "hidden", position: "relative", zIndex: 1, borderRight: "1px solid #2a2d31" }}
        >
          <img
            src={p.img}
            alt={p.title}
            className="pf-card-img"
            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", filter: "brightness(.72) saturate(.75)", transition: "transform .55s cubic-bezier(.25,.46,.45,.94), filter .3s" }}
          />
          <div
            className="pf-card-line-v"
            style={{ position: "absolute", top: 0, right: 0, width: 1.5, height: "100%", background: "linear-gradient(180deg,#7c6ef0,#38bdf8,transparent 80%)", transform: "scaleY(0)", transformOrigin: "top", transition: "transform .45s cubic-bezier(.25,.46,.45,.94)" }}
          />
        </div>
      ) : (
        <CardImg src={p.img} alt={p.title} height={p.height ?? 196} iconBg={p.iconBg} />
      )}
      <div style={{ padding: "1.35rem", display: "flex", flexDirection: "column", flex: 1, position: "relative", zIndex: 1 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: ".85rem" }}>
          <div style={{ display: "flex", gap: ".35rem", flexWrap: "wrap" }}>
            {p.tags.map((t) => (
              <Tag key={t} label={t} variant={CYAN.includes(t) ? "cyan" : "purple"} />
            ))}
          </div>
          <CardNum n={n} />
        </div>
        <h3
          className="pf-card-title"
          style={{ fontSize: span > 1 ? "1.2rem" : "1rem", fontWeight: 600, letterSpacing: "-.02em", color: "#e8e9ea", marginBottom: ".45rem", lineHeight: 1.3, transition: "color .2s", fontFamily: "'Inter',sans-serif" }}
        >
          {p.title}
        </h3>
        <p style={{ fontSize: ".79rem", color: "#6b7280", lineHeight: 1.68, flex: 1, fontFamily: "'Inter',sans-serif", marginBottom: "1rem" }}>
          {p.desc}
        </p>
        <CardFooter vercelUrl={p.demo} apkUrl={p.apk} githubUrl={p.github} />
      </div>
    </div>
  );
};
/* ── Main ── */
const Index = () => {
  

  useEffect(() => {
  const ro = new IntersectionObserver(
    (entries) =>
      entries.forEach((e, i) => {
        if (e.isIntersecting)
          setTimeout(() => e.target.classList.add("pf-v"), i * 60);
      }),
    { threshold: 0 },
  );
  document.querySelectorAll(".pf-r").forEach((el) => ro.observe(el));
  return () => ro.disconnect();
}, []);

  return (
    <>
      <style>{`
        .pf-root { font-family:'Inter',system-ui,sans-serif; -webkit-font-smoothing:antialiased; }
        .pf-grid-bg { position:fixed; inset:0; z-index:0; pointer-events:none; background-image:linear-gradient(rgba(42,45,49,.45) 1px,transparent 1px),linear-gradient(90deg,rgba(42,45,49,.45) 1px,transparent 1px); background-size:80px 80px; }

        /* Nav */
        .pf-nav { position:fixed; top:0; left:0; right:0; z-index:100; display:flex; align-items:center; justify-content:space-between; padding:0 2rem; height:52px; background:rgba(8,9,10,.88); backdrop-filter:blur(16px); border-bottom:1px solid #2a2d31; }
        .pf-nav-logo { font-size:.875rem; font-weight:600; letter-spacing:-.02em; color:#e8e9ea; font-family:'Inter',sans-serif; }
        .pf-nav-logo span { color:#7c6ef0; }
        .pf-nav-links { display:flex; border:1px solid #2a2d31; border-radius:8px; overflow:hidden; }
        .pf-nav-links a { padding:.4rem 1rem; font-size:.75rem; font-weight:500; text-decoration:none; color:#6b7280; border-right:1px solid #2a2d31; transition:color .15s,background .15s; font-family:'Inter',sans-serif; }
        .pf-nav-links a:last-child { border-right:none; }
        .pf-nav-links a:hover { color:#e8e9ea; background:#141516; }
        .pf-nav-badge { display:flex; align-items:center; gap:.45rem; padding:.3rem .75rem; border:1px solid #2a2d31; border-radius:6px; font-size:.72rem; font-weight:500; color:#34d399; background:rgba(52,211,153,.06); font-family:'Inter',sans-serif; }
        .pf-dot { width:6px; height:6px; border-radius:50%; background:#34d399; animation:pf-blink 2s infinite; flex-shrink:0; display:inline-block; }
        @keyframes pf-blink { 0%,100%{opacity:1;} 50%{opacity:.25;} }

        /* Grid */
        .pf-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:1.25rem; }

        /* Card hover */
        .pf-card:hover { border-color:rgba(124,110,240,.5) !important; box-shadow:0 0 0 1px rgba(124,110,240,.12),0 8px 32px rgba(0,0,0,.5) !important; transform:translateY(-4px) !important; }
        .pf-card:hover .pf-card-glow { opacity:1 !important; }
        .pf-card:hover .pf-card-img { transform:scale(1.05) !important; filter:brightness(.85) saturate(.9) !important; }
        .pf-card:hover .pf-card-icon { transform:scale(1.06); }
        .pf-card:hover .pf-card-line { transform:scaleX(1) !important; }
        .pf-card:hover .pf-card-title { color:#a598f7 !important; }
        .pf-card:hover .pf-arr { color:#7c6ef0 !important; transform:translate(3px,-3px) !important; }
        .pf-lnk:hover { color:#38bdf8 !important; }

        /* Last card horizontal hover — override img scale */
        .pf-card-h:hover .pf-card-img { transform:scale(1.05) !important; filter:brightness(.85) saturate(.9) !important; }
        .pf-card-h:hover .pf-card-line-v { transform:scaleY(1) !important; }

        /* About */
       .pf-about-grid { display:grid; grid-template-columns:1fr; gap:1.25rem; margin-top:1.5rem; }
        .pf-panel { background:#0f1011; border:1px solid #2a2d31; border-radius:12px; padding:2rem; }
        .pf-panel h3 { font-size:1.05rem; font-weight:600; letter-spacing:-.03em; color:#e8e9ea; margin-bottom:.9rem; font-family:'Inter',sans-serif; }
        .pf-panel p { font-size:.83rem; color:#6b7280; line-height:1.75; font-family:'Inter',sans-serif; }
        .pf-panel p+p { margin-top:.7rem; }
        
        /* Footer link */
        .pf-flink { font-size:.72rem; color:#6b7280; text-decoration:none; transition:color .15s; font-family:'Inter',sans-serif; }
        .pf-flink:hover { color:#e8e9ea; }

        /* Reveal */
        .pf-r { opacity:0; transform:translateY(14px); transition:opacity .5s ease,transform .5s ease; }
        .pf-v { opacity:1 !important; transform:translateY(0) !important; }
html { scroll-behavior:smooth; }
#work, #about { scroll-margin-top:68px; }
        /* Responsive */
        @media(max-width:900px){
          .pf-nav-links { display:none; }
          .pf-grid { grid-template-columns:1fr !important; }
          .pf-card, .pf-card-h { grid-column:span 1 !important; }
         .pf-card-h { flex-direction:column !important; }
          .pf-card-h .pf-card-img-wrap { width:100% !important; height:200px !important; border-right:none !important; border-bottom:1px solid #2a2d31 !important; }
          .pf-about-grid { grid-template-columns:1fr !important; }
          .pf-sec-head { flex-direction:column !important; align-items:flex-start !important; }
          .pf-sec-sub { text-align:left !important; max-width:100% !important; }
          .pf-footer-row { flex-direction:column !important; gap:1rem !important; text-align:center !important; }
        }
      `}</style>

      <div
        className="pf-root"
        style={{
          minHeight: "100vh",
          background: "#08090a",
          color: "#e8e9ea",
          overflowX: "hidden",
        }}
      >
        <div className="pf-grid-bg" />

        {/* ── Nav ── */}
        <nav className="pf-nav">
          <div className="pf-nav-logo">
            miguel<span>.dev</span>
          </div>
          <div className="pf-nav-links">
            {navLinks.map(([label, href]) => (
  <a key={label} href={href}>{label}</a>
))}
          </div>
          <div className="pf-nav-badge">
            <span className="pf-dot" /> Open to work
          </div>
        </nav>

        {/* ── HeroSection — top of page ── */}
        <div style={{ paddingTop: 52, position: "relative", zIndex: 1 }}>
          <HeroSection />
        </div>

        {/* ── Content ── */}
        <div
          style={{
            position: "relative",
            zIndex: 1,
            maxWidth: 1200,
            margin: "0 auto",
            padding: "6rem 2rem 2rem",
          }}
        >
          {/* Section header */}
          <div
          id="work"
            className="pf-sec-head pf-r"
            style={{
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
              marginBottom: "2.5rem",
              gap: "2rem",
            }}
          >
            <div>
              <div
                style={{
                  fontSize: ".68rem",
                  fontWeight: 500,
                  letterSpacing: ".12em",
                  textTransform: "uppercase",
                  color: "#7c6ef0",
                  marginBottom: ".4rem",
                  fontFamily: "'Inter',sans-serif",
                }}
              >
                Selected work
              </div>
              <div
                style={{
                  fontSize: "1.6rem",
                  fontWeight: 600,
                  letterSpacing: "-.03em",
                  fontFamily: "'Inter',sans-serif",
                }}
              >
                Projects
              </div>
            </div>
            <div
              className="pf-sec-sub"
              style={{
                fontSize: ".83rem",
                color: "#6b7280",
                maxWidth: 300,
                textAlign: "right",
                lineHeight: 1.65,
                fontFamily: "'Inter',sans-serif",
              }}
            >
              Production applications — from business platforms to Android
              tools.
            </div>
          </div>

          {/* ── GRID ── filas de 3; la última tarjeta ocupa las 3 columnas */}
          <div className="pf-grid pf-r">
  {projects.map((p, i) => (
    <ProjectCard key={p.title} p={p} n={i + 1} />
  ))}
</div>

          {/* ── About ── */}
          <div id="about" style={{ marginTop: "5rem" }}>
            <div
            
              className="pf-sec-head pf-r"
              style={{
                display: "flex",
                alignItems: "flex-end",
                justifyContent: "space-between",
                marginBottom: 0,
                gap: "2rem",
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: ".68rem",
                    fontWeight: 500,
                    letterSpacing: ".12em",
                    textTransform: "uppercase",
                    color: "#7c6ef0",
                    marginBottom: ".4rem",
                    fontFamily: "'Inter',sans-serif",
                  }}
                >
                  About
                </div>
                <div
                  style={{
                    fontSize: "1.6rem",
                    fontWeight: 600,
                    letterSpacing: "-.03em",
                    fontFamily: "'Inter',sans-serif",
                  }}
                >
                  Engineering with intention.
                </div>
              </div>
            </div>

            <div className="pf-about-grid pf-r">
  <div className="pf-panel">
    <h3>Building what matters.</h3>
    <p>
      I build digital products that balance technical rigor with
      design sensibility. Every project is an opportunity to deliver
      something precise, purposeful, and built to last.
    </p>
    <p>
      From React web apps to native Android with Kotlin and Jetpack
      Compose — I work across the full frontend spectrum, always
      prioritizing performance and user experience.
    </p>
  </div>
</div>
          </div>
        </div>

        {/* ── Footer ── */}
        <footer
          className="pf-footer-row"
          style={{
            position: "relative",
            zIndex: 1,
            borderTop: "1px solid #2a2d31",
            marginTop: "6rem",
            padding: "1.5rem 2rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            background: "#08090a",
          }}
        >
          <div
            style={{
              fontFamily: "'Inter',sans-serif",
              fontSize: ".85rem",
              fontWeight: 600,
              letterSpacing: "-.02em",
              color: "#e8e9ea",
            }}
          >
            miguel<span style={{ color: "#7c6ef0" }}>.dev</span>
          </div>
          <span
            style={{
              fontSize: ".72rem",
              color: "#4b5260",
              fontFamily: "'Inter',sans-serif",
            }}
          >
            © {new Date().getFullYear()} migueDEV · All rights reserved.
          </span>
          <div style={{ display: "flex", gap: "1.25rem" }}>
            {footerLinks.map(([label, href]) => (
  <a
    key={label}
    href={href}
    className="pf-flink"
    {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
  >
    {label}
  </a>
))}
          </div>
        </footer>
      </div>
    </>
  );
};

export default Index;