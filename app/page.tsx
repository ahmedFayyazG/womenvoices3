"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const nav = ["About", "Reports and Publications", "Blogs", "Upcoming Events", "Donate"];

function Arrow({ up = false }: { up?: boolean }) {
  return <svg className={up ? "rotate-180" : ""} viewBox="0 0 29 20" aria-hidden="true"><path d="M1.7 2.5 14.3 17 27 2.5" fill="none" stroke="currentColor" strokeWidth="2.3" /></svg>;
}

function Button({ children, peach = false, className = "" }: { children: React.ReactNode; peach?: boolean; className?: string }) {
  return <a href="#" className={`meem-button ${peach ? "button-peach" : ""} ${className}`}>{children}</a>;
}

function Header() {
  const [open, setOpen] = useState(false);
  return <>
    <header className="main-header">
      <a href="#" className="logo"><Image src="/images/womens-voices-logo.png" alt="Women's Voices" width={420} height={174} priority /></a>
      <nav className="desktop-nav">{nav.map(item => <a href="#" key={item}>{item}</a>)}</nav>
      <button className="menu-button" aria-label="Open menu" onClick={() => setOpen(true)}><span /><span /></button>
      <a className="arabic" href="#">urdu</a>
    </header>
    <div className={`mobile-menu ${open ? "is-open" : ""}`}>
      <button aria-label="Close menu" onClick={() => setOpen(false)}>×</button>
      <nav>{nav.map(item => <a href="#" key={item} onClick={() => setOpen(false)}>{item}</a>)}</nav>
    </div>
  </>;
}

function SplitSection({ title, accent, text, image, reverse = false, imageClass = "", button = "Know more" }: {
  title: string; accent: string; text: string; image: string; reverse?: boolean; imageClass?: string; button?: string;
}) {
  return <section className="split-section section-space">
    <div className="wide-container">
      <h2 className="display-title reveal">{title}<br /><b>{accent}</b></h2>
      <div className={`split-grid ${reverse ? "reverse" : ""}`}>
        <div className={`split-image reveal ${imageClass}`}><Image src={image} alt="" fill sizes="(max-width: 900px) 100vw, 50vw" /></div>
        <div className="split-copy reveal"><p>{text}</p><Button className={reverse ? "radius-right" : ""}>{button}</Button></div>
      </div>
    </div>
  </section>;
}

function Pillars() {
  const [slide, setSlide] = useState(0);
  const items = [
    { n: "1", title: <>Women’s Leadership <br />& Advocacy</>, next: <>Education, Skills <br />& Wellbeing</>, text: "Creating safe and accessible spaces where women can build confidence, strengthen their voices, and influence positive change in their communities.", bg: "#eccfe5", color: "#985274", image: "/images/Home-economic-image.jpg" },
    { n: "2", title: <>Education, Skills <br />& Wellbeing</>, next: null, text: "Supporting women through learning, mentoring, wellbeing services, and community programmes that encourage independence, resilience, and opportunity.", bg: "#bfc9e1", color: "#606b87", image: "/images/Home-Healthcare-image.jpg" }
  ];
  const it = items[slide];
  return <section className="pillars-section">
    <div className="wwd reveal"><h2 className="display-title">What <b>We Do</b></h2><p>Thematic areas supporting women’s leadership, education, wellbeing, rights, and inclusion.</p></div>
    <div className="pillar-card" style={{ background: it.bg, color: it.color }}>
      <div className="pillar-left">
        <div className="pillar-top">
          <h3><span>{it.n}</span>{it.title}</h3><p>{it.text}</p><Button>Know more</Button>
        </div>
        <div className="pillar-bottom">
          <div className="pillar-arrows"><button disabled={slide === 0} onClick={() => setSlide(0)}><Arrow up /></button><button disabled={slide === 1} onClick={() => setSlide(1)}><Arrow /></button></div>
          {it.next ? <h3><span>2</span>{it.next}</h3> : <Button>View All Areas</Button>}
        </div>
      </div>
      <div className="pillar-image"><Image key={it.image} src={it.image} alt="" fill sizes="45vw" /></div>
    </div>
  </section>;
}

function Footer() {
  return <footer className="footer">
    <div className="footer-left">
      <Image className="footer-bg" src="/images/group.png" alt="" fill sizes="75vw" />
      <div className="footer-details">
        <Image src="/images/womens-voices-logo.png" alt="Women's Voices" width={420} height={174} />
        <p>Women’s Voices empowers women from refugee, asylum-seeking, migrant, and minoritised communities through wellbeing support, education, advocacy, and leadership development.</p>
        <p><b>Manchester</b><br />Community-led support for women across Manchester.</p>
        <p><b>Our focus</b><br />Wellbeing support, education, advocacy, leadership development, and inclusive community programmes.</p>
      </div>
      <div className="footer-links">
        <div className="footer-nav">{[...nav, "About us"].map(x => <a href="#" key={x}><span>＋</span>{x}</a>)}</div>
        <div className="policies"><a href="#">Privacy Policy</a><a href="#">Cookie Policy</a><p>© Women’s Voices, 2026</p></div>
      </div>
    </div>
    <div className="footer-right">
      <h4>Stay connected with<br /><span>Women’s Voices</span> for community updates, events, workshops, and opportunities.</h4>
      <div className="subscribe"><input aria-label="Email" placeholder="Email here" /><button>Subscribe</button></div>
      <label className="consent"><input type="checkbox" /> I give consent to use my data according to the <u>Privacy Policy</u> of Women’s Voices.</label>
      <div className="socials"><Image src="/images/instagram.svg" alt="Instagram" width={30} height={30} /><Image src="/images/youtube.svg" alt="YouTube" width={36} height={30} /></div>
    </div>
  </footer>;
}

export default function Home() {
  useEffect(() => {
    const observer = new IntersectionObserver(entries => entries.forEach(e => e.isIntersecting && e.target.classList.add("revealed")), { threshold: .12 });
    document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return <main>
    <div className="hero-gradient">
      <Header />
      <section className="hero">
        <div className="hero-copy reveal"><h1>Building Stronger Communities Through <b>Women’s Empowerment</b></h1><Button peach>Read More</Button></div>
        <div className="hero-image reveal"><video src="/images/VideoVM.mp4" autoPlay loop muted playsInline aria-label="Women's Voices" /></div>
      </section>
      <SplitSection title="About us" accent="Women’s Voices" text="Women’s Voices works alongside women from diverse ethnic, migrant, refugee, and underserved communities who face isolation, inequality, language barriers, and social exclusion. Our programmes strengthen confidence, wellbeing, independence, and community belonging through education, mentoring, support services, and creative engagement." image="/images/nadia.png" reverse imageClass="top-right portrait-image" button="Read More" />
      <SplitSection title="Community" accent="Voices" text="Stories from women who have found support, confidence, friendship, learning, and belonging through Women’s Voices. Together, women share their struggles and victories while building strength, independence, and hope for the future." image="/images/wv-community.jpg" button="Read stories" />
    </div>

    <section className="values-grid">
      {[
        ["/images/imagec1.png", "#c8806b", "Women’s Leadership & Advocacy"],
        ["/images/imagec2.png", "#985274", "Education, Skills & Wellbeing"],
        ["/images/imagec3.png", "#495c53", "Health, Rights & Inclusion"]
      ].map(([src,bg,text], i) => <article className={`value-card value-${i}`} style={{ backgroundColor: bg }} key={text}><Image src={src} alt="" fill sizes="33vw" /><p>{text}</p></article>)}
    </section>

    <section className="approach section-space">
      <div className="large-container"><h2 className="display-title text-center reveal">Our <b>Values</b></h2><div className="approach-grid"><div className="split-copy reveal"><p>Women’s Voices is committed to women’s empowerment, community voice, equality and inclusion, education and growth, health and wellbeing, and collective strength.</p><Button>Learn more</Button></div><div className="approach-links reveal"><a href="#">Reports &amp; Publications</a><a href="#">Upcoming Events</a></div></div></div>
    </section>

    <SplitSection title="Our" accent="Creed" text="Women’s Voices was established to strengthen the voice, confidence, and influence of women within their communities. We work alongside Black, Asian, minority ethnic, refugee, asylum-seeking, and migrant women to create safe and accessible spaces for support, learning, and connection. We believe empowered women strengthen families, communities, and society." image="/images/ill.png" reverse imageClass="top-left contain-image" />
    <Pillars />
    <section className="contact section-space"><div className="large-container contact-grid reveal"><div><h2 className="display-title"><b>Stay</b><br />Connected</h2><p>Community updates, events, workshops, and opportunities from Women’s Voices.</p></div><div><Button>Support Women’s Voices</Button></div></div></section>
    <Footer />
  </main>;
}
