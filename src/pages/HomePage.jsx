import { Link } from 'react-router-dom';
import { useEffect, useMemo, useState } from 'react';
import { FaPlaystation, FaXbox, FaSteam, FaWindows, FaGamepad } from 'react-icons/fa6';
import { FaXTwitter, FaInstagram, FaYoutube, FaDiscord, FaTiktok } from 'react-icons/fa6';
import { GiBrain, GiSoundWaves, GiLungs, GiGhostAlly } from 'react-icons/gi';

import heroImage from '../../assets/images/SCENEBACKTRUC7.png';
import aboutImage from '../../assets/images/SCENEBACKTRUC2.png';
import synopsisImage from '../../assets/images/SCENEBACKTRUC5.png';
import charCardOne from '../../assets/images/SCENEBACKTRUC8.png';
import charCardTwo from '../../assets/images/SCENEBACKTRUC9.png';
import pegiImage from '../../assets/images/PEGI_18.svg.png';
import awardVisual from '../../assets/images/gamescom_2025_winner_2025_bestvisuals_rgb 1.png';
import awardEpic from '../../assets/images/gamescom_2025_winner_2025_mostepic_rgb 1.png';
import awardPs from '../../assets/images/gamescom_winner_2025_bestplaystationgame_rgb 1.png';

import charAlpha from '../../assets/images/ALPHApresentationIMG.png';
import charEmily from '../../assets/images/EMILEPRESENTATIONIMG.png';
import charMonster from '../../assets/images/MonsterpresentationIMG.png';

import gallery1 from '../../assets/images/SCENEBACKTRUC4.png';
import gallery2 from '../../assets/images/MONSTER LITTLE3.png';
import gallery3 from '../../assets/images/SCENEBACKTRUC5.png';
import gallery4 from '../../assets/images/SCENEBACKTRUC3.png';
import gallery5 from '../../assets/images/SCENEBACKTRUC6.png';

const characters = [
  {
    name: 'Kijin',
    role: 'Éclaireur & Protecteur',
    desc: "L'adulte. Sa lampe est le seul rempart contre l'obscurité. Il ouvre la voie, encaisse les coups et veille sur l'enfant. Sans lui, pas de lumière. Sans lumière, pas de survie.",
    img: charAlpha
  },
  {
    name: 'Emily',
    role: 'L\'Enfant Malade',
    desc: "Fragile mais agile, elle se faufile là où Kijin ne peut pas aller. Ses ciseaux sont sa seule défense. Sa maladie progresse — chaque environnement traversé est une course contre le temps.",
    img: charEmily
  },
  {
    name: 'Traqueur',
    role: 'Chercher & Dévorer',
    desc: "Il sent la peur. Il sent la maladie. Né des cauchemars d'Emily, il erre dans chaque environnement, attiré par le bruit et la distance qui sépare les deux survivants. Plus ils s'éloignent l'un de l'autre, plus il se rapproche.",
    img: charMonster
  }
];

const gallery = [
  { src: gallery1, alt: 'Salle de la station' },
  { src: gallery2, alt: 'La créature' },
  { src: gallery3, alt: 'Couloir sombre' },
  { src: gallery4, alt: 'Atmosphère oppressante' },
  { src: gallery5, alt: 'Exploration de la station' }
];

const testimonials = [
  {
    quote: "Un chef-d'œuvre de la terreur coopérative. The Weight of Us redéfinit ce qu'un jeu d'horreur peut être quand deux joueurs partagent vraiment la peur. Emily et Kijin sont déjà des icônes.",
    author: "Marcus Webb",
    outlet: "IGN",
    score: "9.5 / 10"
  },
  {
    quote: "Rarement un jeu nous a autant mis sous tension. La mécanique de proximité est une idée de génie — chaque centimètre de distance avec votre coéquipier devient une menace existentielle.",
    author: "Sophie Durand",
    outlet: "Game Informer",
    score: "9 / 10"
  },
  {
    quote: "SWILD signe l'un des jeux coopératifs les plus oppressants de la décennie. La bande-son, le design sonore, le Traqueur… tout conspire à vous détruire les nerfs. On adore ça.",
    author: "Tyler Morris",
    outlet: "Eurogamer",
    score: "Essentiel"
  },
  {
    quote: "L'IA du Traqueur apprend réellement de vous. Après vingt heures de jeu, il connaissait mes réflexes mieux que moi. Un level design d'une précision chirurgicale au service de la terreur pure.",
    author: "Kenji Nakamura",
    outlet: "Famitsu",
    score: "38 / 40"
  }
];

const roadmap = [
  {
    phase: "01",
    label: "Bêta",
    date: "Mars 2026",
    status: "done",
    items: ["Acte I jouable", "Co-op local", "Support PS5 / PC "]
  },
  {
    phase: "02",
    label: "Sortie Officielle",
    date: "31 Octobre 2026",
    status: "current",
    items: ["Jeu complet — Actes I, II & III", "Mode Cauchemar débloqué", "Version Nintendo Switch 2 et Xbox Series"]
  },
  {
    phase: "03",
    label: "Mise à jour majeure — Le Sanctuaire",
    date: "Début 2027",
    status: "upcoming",
    items: ["Acte IV — Le Sanctuaire", "Nouveau comportement du Traqueur", "Mode Survie Chronométré"]
  },
  {
    phase: "04",
    label: "Extension — Les Oubliés",
    date: "2027",
    status: "upcoming",
    items: ["Nouveau personnage jouable", "4 environnements inédits", "Histoire parallèle au jeu principal"]
  }
];

const features = [
  { title: 'Terreur Psychologique', icon: GiGhostAlly, desc: "La maladie d'Emily altère sa perception. Plus elle s'affaiblit, plus le monde se déforme autour d'elle. Le joueur ne sait plus ce qui est réel." },
  { title: 'Audio Spatial 3D', icon: GiSoundWaves, desc: "La toux d'Emily, les pas de Kijin, le cliquetis du Traqueur — chaque son a une position dans l'espace. Votre ouïe est votre meilleur outil de survie." },
  { title: 'IA Évolutive Adaptative', icon: GiBrain, desc: "Le Traqueur apprend. Il mémorise vos cachettes, repère vos habitudes et exploite la distance entre les deux survivants pour frapper." },
  { title: 'Contrôle du Souffle', icon: GiLungs, desc: "Votre micro capte votre respiration. Emily tousse, Kijin halète. Chaque bruit réel attire le Traqueur vers vous." }
];

export default function HomePage() {
  const [charIndex, setCharIndex] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [videoOpen, setVideoOpen] = useState(false);
  const [scores, setScores] = useState([0, 0, 0]);
  const [newsletterOpen, setNewsletterOpen] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSent, setNewsletterSent] = useState(false);

  const currentChar = useMemo(() => characters[charIndex], [charIndex]);

  useEffect(() => {
    const onScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0);
      setShowTop(window.scrollY > 500);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }
          const target = [9.25, 9.25, 9.25];
          const start = performance.now();
          const animate = (now) => {
            const progressValue = Math.min((now - start) / 1300, 1);
            const eased = 1 - Math.pow(1 - progressValue, 3);
            setScores(target.map((value) => Number((value * eased).toFixed(2))));
            if (progressValue < 1) {
              requestAnimationFrame(animate);
            }
          };
          requestAnimationFrame(animate);
          observer.disconnect();
        });
      },
      { threshold: 0.35 }
    );
    const band = document.getElementById('scores-band');
    if (band) {
      observer.observe(band);
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
        setVideoOpen(false);
        setMenuOpen(false);
      }
      if (lightboxIndex !== null && event.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev + 1) % gallery.length);
      }
      if (lightboxIndex !== null && event.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev - 1 + gallery.length) % gallery.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex]);

  useEffect(() => {
    const revealNodes = Array.from(document.querySelectorAll('.section-reveal'));
    revealNodes.forEach((node, index) => {
      node.style.setProperty('--reveal-delay', `${(index % 6) * 80}ms`);
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.2, rootMargin: '0px 0px -8% 0px' }
    );

    revealNodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="noise min-h-screen bg-abyss text-zinc-200 font-sans">
      <div className="progress-bar" style={{ width: `${progress}%` }} />

      <nav className="site-nav-entrance fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black/70 px-5 py-4 backdrop-blur md:px-12">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6">
          <div className={`gap-6 ${menuOpen ? 'mobile-menu-open' : 'hidden md:flex'}`}>
            <a href="#about" className="nav-link" onClick={() => setMenuOpen(false)}>À propos</a>
            <a href="#characters" className="nav-link" onClick={() => setMenuOpen(false)}>Personnages</a>
            <a href="#gameplay" className="nav-link" onClick={() => setMenuOpen(false)}>Gameplay</a>
            <a href="#features" className="nav-link" onClick={() => setMenuOpen(false)}>Mécaniques</a>
            <a href="#gallery" className="nav-link" onClick={() => setMenuOpen(false)}>Galerie</a>
          </div>
          <div className="font-serif text-xl tracking-[0.25em] text-white">SWILD</div>
          <div className="flex items-center gap-4">
            <Link to="/precommande" className="rounded-none bg-blood px-4 py-2 text-[10px] uppercase tracking-[0.15em] text-white transition hover:bg-bloodDark">Précommander</Link>
            <button className="nav-link text-lg md:hidden" onClick={() => setMenuOpen((value) => !value)} aria-label="Ouvrir le menu">
              {menuOpen ? '×' : '☰'}
            </button>
          </div>
        </div>
      </nav>

      <header className="hero-shell relative flex min-h-screen items-end overflow-hidden px-6 pb-20 pt-24 md:px-20">
        <img src={heroImage} alt="Station spatiale abandonnée" className="hero-image absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(216,28,28,0.16),transparent_45%),linear-gradient(180deg,rgba(0,0,0,0.15),rgba(10,8,8,0.94))]" />
        <div className="hero-copy relative z-10 max-w-2xl">
          <p className="mb-4 text-xs uppercase tracking-[0.32em] text-blood">Prévu pour le monde entier</p>
          <h1 className="font-serif text-5xl text-white md:text-7xl">The Weight of Us</h1>
          <p className="mt-4 font-serif text-xl italic text-zinc-400 md:text-2xl">Elle est malade. Il est son seul espoir.</p>
          <p className="mt-1 text-sm uppercase tracking-[0.18em] text-zinc-500">Mais quelque chose ne veut pas qu'elle guérisse.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button className="bg-blood px-6 py-3 text-xs uppercase tracking-[0.2em] text-white shadow-blood transition hover:bg-bloodDark pulse-cta" onClick={() => setNewsletterOpen(true)}>
              S'inscrire à la newsletter
            </button>
            <a href="#about" className="border border-white/20 px-6 py-3 text-xs uppercase tracking-[0.2em] text-zinc-300 transition hover:border-white/40 hover:text-white">
              Plus d'informations
            </a>
          </div>
          <div className="mt-8 flex flex-wrap gap-4">
            <div className="platform-logo-item">
              <FaPlaystation className="platform-logo-icon" />
              <span>PlayStation 5</span>
            </div>
            <div className="platform-logo-item">
              <FaXbox className="platform-logo-icon" />
              <span>Xbox Series</span>
            </div>
            <div className="platform-logo-item">
              <FaSteam className="platform-logo-icon" />
              <span>Steam</span>
            </div>
            <div className="platform-logo-item">
              <FaWindows className="platform-logo-icon" />
              <span>PC</span>
            </div>
            <div className="platform-logo-item">
              <FaGamepad className="platform-logo-icon" />
              <span>Switch 2</span>
            </div>
          </div>
        </div>
        <div className="absolute bottom-8 right-6 z-10 flex flex-col gap-3 md:right-12">
          {[
            { icon: FaXTwitter, href: '#', label: 'X' },
            { icon: FaInstagram, href: '#', label: 'Instagram' },
            { icon: FaYoutube, href: '#', label: 'YouTube' },
            { icon: FaDiscord, href: '#', label: 'Discord' },
            { icon: FaTiktok, href: '#', label: 'TikTok' },
          ].map((s) => (
            <a key={s.label} href={s.href} aria-label={s.label} className="text-white/40 transition hover:text-white">
              <s.icon className="text-lg" />
            </a>
          ))}
        </div>
      </header>

      <section id="scores-band" className="border-y border-white/10 bg-abyss2 px-6 py-8 md:px-20">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-8">
          {[
            { label: 'Gameplay', desc: 'Meilleur jeu indé 2025', accent: 'gold' },
            { label: 'Horreur', desc: 'Prix de l’originalité', accent: 'green' },
            { label: 'Ambiance', desc: 'Son de l’année', accent: 'red' }
          ].map((item, index) => (
            <div key={item.label} className="flex items-center gap-3">
              <div className={`score-badge ${item.accent}`}>
                <span className="text-lg leading-none text-white">{scores[index].toFixed(2)}</span>
                <span className="text-[8px] uppercase tracking-[0.12em] text-zinc-400">{item.label}</span>
              </div>
              <span className="max-w-[90px] text-[10px] leading-5 text-zinc-500">{item.desc}</span>
            </div>
          ))}
          <div className="score-separator" />
          {[awardVisual, awardEpic, awardPs].map((src) => (
            <img key={src} src={src} alt="Award" className="award-logo" loading="lazy" />
          ))}
          <div className="score-separator" />
          <img src={pegiImage} alt="PEGI 18" className="award-logo pegi-logo" loading="lazy" />
        </div>
      </section>

      <section id="about" className="px-6 py-20 md:px-20">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 md:items-start">
          <div className="section-reveal">
            <p className="section-label">À propos du jeu</p>
            <h2 className="section-title">Un enfant malade. Un adulte prêt à tout. Un chemin sans retour.</h2>
            <p className="section-copy">Emily est atteinte d'un mal inconnu. Kijin, seul adulte à ses côtés, refuse de la laisser mourir. Ensemble, ils doivent traverser des environnements de plus en plus hostiles pour trouver un remède.</p>
            <p className="section-copy">Mais dans chaque lieu qu'ils traversent, une présence les suit. Le Traqueur rôde, attiré par la maladie d'Emily et par la distance qui les sépare. Restez proches. Restez en vie.</p>
          </div>
          <div className="frame-panel section-reveal">
            <img src={aboutImage} alt="Couloirs de la station" className="h-full w-full object-cover" loading="lazy" />
          </div>
        </div>
      </section>

      <section className="bg-abyss3 px-6 py-20 md:px-20">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1fr,1.15fr] md:items-center">
          <div className="frame-panel square-panel section-reveal">
            <img src={synopsisImage} alt="Atmosphère oppressante" className="h-full w-full object-cover" loading="lazy" />
          </div>
          <div className="section-reveal">
            <p className="section-label">Synopsis</p>
            <h2 className="section-title">Le remède est au bout du cauchemar</h2>
            <p className="section-copy">Emily tousse de plus en plus. Ses forces diminuent à chaque environnement. Kijin allume sa lampe et avance — forêts abandonnées, hôpitaux en ruine, souterrains oubliés. Chaque lieu les rapproche du remède, mais les enfonce plus loin dans le territoire du Traqueur.</p>
            <p className="section-copy">Le Traqueur n'est pas un monstre ordinaire. Il est né de la maladie elle-même. Plus Emily s'affaiblit, plus il grandit. Plus les deux survivants s'éloignent l'un de l'autre, plus il frappe vite.</p>
            <p className="section-copy">Le seul atout de Kijin : sa lampe et sa force brute. Le seul atout d'Emily : sa petite taille, son agilité et une paire de ciseaux bien aiguisés.</p>
          </div>
        </div>
      </section>

      <section id="characters" className="px-6 py-20 md:px-20">
        <div className="mx-auto max-w-7xl">
          <div className="section-reveal mb-8">
            <p className="section-label">Galerie des personnages</p>
            <h2 className="section-title">Les acteurs du cauchemar</h2>
          </div>

          {/* RE Requiem-style: Thumbnail film strip */}
          <div className="section-reveal relative mb-6">
            <div className="flex items-center gap-4">
              <button
                className="char-btn shrink-0"
                onClick={() => setCharIndex((v) => (v - 1 + characters.length) % characters.length)}
              >←</button>
              <div className="flex gap-2 overflow-x-auto py-2">
                {characters.map((c, i) => (
                  <button
                    key={c.name}
                    onClick={() => setCharIndex(i)}
                    className={`group relative shrink-0 overflow-hidden border-2 transition-all duration-300 ${i === charIndex ? 'border-blood brightness-100 scale-105' : 'border-white/15 brightness-50 hover:brightness-75'}`}
                    style={{ width: '160px', height: '100px' }}
                  >
                    <img src={c.img} alt={c.name} className="h-full w-full object-cover object-top" />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-2 py-1">
                      <span className="text-[10px] uppercase tracking-[0.15em] text-white">{c.name}</span>
                    </div>
                  </button>
                ))}
              </div>
              <div className="ml-auto shrink-0 text-xs tracking-[0.12em] text-zinc-500">
                IMAGES {characters.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCharIndex(i)}
                    className={`mx-0.5 transition ${i === charIndex ? 'text-white' : 'text-zinc-600 hover:text-zinc-400'}`}
                  >
                    {i + 1}
                  </button>
                )).reduce((prev, curr, i) => i === 0 ? [curr] : [...prev, <span key={`sep-${i}`} className="text-zinc-600"> - </span>, curr], [])}
              </div>
            </div>
          </div>

          {/* Large showcase image */}
          <div className="spotlight-panel section-reveal">
            <img src={currentChar.img} alt={currentChar.name} className="spotlight-image" />
            <div className="spotlight-overlay" />
            <div className="spotlight-content">
              <div>
                <h3 className="font-serif text-4xl text-white md:text-5xl">{currentChar.name}</h3>
                <p className="mt-2 text-[11px] uppercase tracking-[0.26em] text-blood">{currentChar.role}</p>
                <p className="mt-4 max-w-2xl font-serif text-lg italic text-zinc-300">{currentChar.desc}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gameplay section – RE Requiem "Combat" style */}
      <section id="gameplay" className="bg-abyss3 px-6 py-20 md:px-20">
        <div className="mx-auto max-w-7xl">
          <div className="section-reveal mb-10">
            <p className="section-label">Gameplay</p>
            <h2 className="section-title">Un grand, une petite. Deux façons de survivre.</h2>
          </div>

          {/* Block 1 – Emily */}
          <div className="section-reveal grid gap-6 md:grid-cols-[1fr_1.2fr] md:items-center">
            <div className="relative overflow-hidden border border-white/10">
              <img src={charCardOne} alt="Emily – Gameplay" className="aspect-[4/3] w-full object-cover" loading="lazy" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-4 py-2">
                <span className="text-[10px] uppercase tracking-[0.15em] text-zinc-300">Emily Carter</span>
              </div>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-blood">Emily — L'Enfant</p>
              <h3 className="mt-2 font-serif text-3xl text-white md:text-4xl">Petite, malade, mais mortelle</h3>
              <p className="mt-4 text-sm leading-7 text-zinc-400">
                Emily est frêle, mais sa petite taille lui permet de se faufiler dans des passages
                inaccessibles à Kijin. Ses ciseaux sont sa seule arme — rapides, précis, silencieux.
                Attention : elle ne peut pas s'éloigner trop longtemps de Kijin, ou le Traqueur la trouvera.
              </p>
            </div>
          </div>

          {/* Block 2 – Kijin (reversed layout) */}
          <div className="section-reveal mt-12 grid gap-6 md:grid-cols-[1.2fr_1fr] md:items-center">
            <div className="order-2 md:order-1">
              <p className="text-xs uppercase tracking-[0.18em] text-blood">Kijin — L'Adulte</p>
              <h3 className="mt-2 font-serif text-3xl text-white md:text-4xl">La lumière dans l'obscurité</h3>
              <p className="mt-4 text-sm leading-7 text-zinc-400">
                Kijin éclaire le chemin avec sa lampe et frappe avec tout ce qu'il trouve.
                Sa force brute repousse le Traqueur là où les ciseaux d'Emily ne suffisent pas.
                Mais sa lampe attire aussi l'attention. Chaque pas en avant est un risque calculé
                pour garder l'enfant en sécurité.
              </p>
            </div>
            <div className="relative order-1 overflow-hidden border border-white/10 md:order-2">
              <img src={charCardTwo} alt="Kijin – Gameplay" className="aspect-[4/3] w-full object-cover" loading="lazy" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-4 py-2">
                <span className="text-[10px] uppercase tracking-[0.15em] text-zinc-300">Kijin Tanaka</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="border-y border-white/10 bg-abyss2 px-6 py-20 md:px-20">
        <div className="mx-auto max-w-7xl">
          <div className="section-reveal">
            <p className="section-label">Mécaniques de jeu</p>
            <h2 className="section-title">Ce qui attend dans l’obscurité</h2>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {features.map((f) => (
              <div key={f.title} className="feature-panel section-reveal">
                <f.icon className="text-3xl text-blood" />
                <h3 className="font-serif text-2xl text-white">{f.title}</h3>
                <p className="mt-3 text-sm leading-7 text-zinc-400">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="gallery" className="px-6 py-20 md:px-20">
        <div className="mx-auto max-w-7xl">
          <div className="section-reveal">
            <p className="section-label">Galerie</p>
            <h2 className="section-title">Les environnements qui les attendent</h2>
          </div>
          <div className="gallery-grid mt-8">
            {gallery.map((item, index) => (
              <button key={item.src} className={`gallery-tile ${index === 0 ? 'gallery-large' : ''}`} onClick={() => setLightboxIndex(index)}>
                <img src={item.src} alt={item.alt} className="h-full w-full object-cover" loading="lazy" />
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-abyss px-6 py-20 md:px-20">
        <div className="mx-auto max-w-6xl">
          <div className="section-reveal text-center">
            <p className="section-label">Presse & Médias</p>
            <h2 className="section-title">Ce qu'ils en disent</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {testimonials.map((t) => (
              <blockquote key={t.outlet} className="testimonial-item section-reveal flex flex-col justify-between gap-6">
                <p className="font-serif text-lg italic leading-8 text-zinc-200">&ldquo;{t.quote}&rdquo;</p>
                <div className="flex items-end justify-between border-t border-white/10 pt-4">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-blood">{t.outlet}</p>
                    <p className="mt-0.5 text-xs text-zinc-500">{t.author}</p>
                  </div>
                  <span className="font-serif text-2xl text-white">{t.score}</span>
                </div>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section id="roadmap" className="border-y border-white/10 bg-abyss3 px-6 py-20 md:px-20">
        <div className="mx-auto max-w-6xl">
          <div className="section-reveal mb-14">
            <p className="section-label">Feuille de route</p>
            <h2 className="section-title">Ce qui vous attend</h2>
          </div>
          <div className="relative">
            {/* Ligne verticale */}
            <div className="absolute left-[18px] top-0 hidden h-full w-px bg-gradient-to-b from-blood/60 via-white/10 to-transparent md:block" />
            <div className="flex flex-col gap-0">
              {roadmap.map((step, i) => (
                <div key={step.phase} className="section-reveal relative flex gap-6 md:gap-10">
                  {/* Dot */}
                  <div className="relative hidden shrink-0 flex-col items-center md:flex">
                    <div className={`z-10 mt-1 h-9 w-9 rounded-full border-2 flex items-center justify-center text-[10px] font-bold tracking-widest ${
                      step.status === 'current'
                        ? 'border-blood bg-blood text-white shadow-blood'
                        : step.status === 'done'
                        ? 'border-white/40 bg-white/10 text-zinc-300'
                        : 'border-white/20 bg-abyss3 text-zinc-500'
                    }`}>
                      {step.phase}
                    </div>
                  </div>
                  {/* Contenu */}
                  <div className={`mb-10 flex-1 border p-6 transition-all ${
                    step.status === 'current'
                      ? 'border-blood/50 bg-blood/5'
                      : step.status === 'done'
                      ? 'border-white/20 bg-white/5'
                      : 'border-white/10 bg-abyss2'
                  }`}>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className={`text-[10px] font-bold uppercase tracking-[0.3em] md:hidden ${
                          step.status === 'current' ? 'text-blood' : step.status === 'done' ? 'text-zinc-400' : 'text-zinc-600'
                        }`}>{step.phase}</span>
                        <h3 className={`font-serif text-2xl ${
                          step.status === 'current' ? 'text-white' : step.status === 'done' ? 'text-zinc-300' : 'text-zinc-400'
                        }`}>{step.label}</h3>
                        {step.status === 'current' && (
                          <span className="flex items-center gap-1.5 rounded-full border border-blood/50 bg-blood/10 px-2.5 py-0.5 text-[9px] uppercase tracking-[0.2em] text-blood">
                            <span className="h-1.5 w-1.5 rounded-full bg-blood animate-pulse" />
                            En cours
                          </span>
                        )}
                        {step.status === 'done' && (
                          <span className="flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-2.5 py-0.5 text-[9px] uppercase tracking-[0.2em] text-zinc-400">
                            ✓ Terminé
                          </span>
                        )}
                      </div>
                      <span className={`text-[11px] uppercase tracking-[0.18em] ${
                        step.status === 'current' ? 'text-zinc-400' : step.status === 'done' ? 'text-zinc-500' : 'text-zinc-600'
                      }`}>{step.date}</span>
                    </div>
                    <ul className="mt-4 space-y-2">
                      {step.items.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm text-zinc-500">
                          <span className={`mt-1.5 h-1 w-1 shrink-0 rounded-full ${
                            step.status === 'current' ? 'bg-blood' : step.status === 'done' ? 'bg-zinc-500' : 'bg-zinc-700'
                          }`} />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-t border-white/10 bg-abyss2 px-6 py-20 text-center md:px-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(216,28,28,0.12),transparent_60%)]" />
        <div className="relative mx-auto max-w-5xl section-reveal">
          <p className="text-[10px] uppercase tracking-[0.4em] text-zinc-500">Serez-vous capable de la sauver ?</p>
          <h2 className="mt-6 font-serif text-5xl text-white md:text-7xl">The Weight of Us</h2>
          <div className="mt-8 flex flex-wrap justify-center gap-4 text-[11px] uppercase tracking-[0.18em] text-zinc-400">
            <span>Steam</span>
            <span>PlayStation</span>
            <span>Xbox</span>
            <span>Switch</span>
            <span>PC</span>
          </div>
          <Link to="/precommande" className="mt-10 inline-block bg-blood px-8 py-4 text-xs uppercase tracking-[0.22em] text-white transition hover:bg-bloodDark">
            Aller à la précommande
          </Link>
          <div className="mt-6">
            <button
              className="text-[11px] uppercase tracking-[0.24em] text-zinc-500 transition hover:text-zinc-300 underline underline-offset-4"
              onClick={() => setNewsletterOpen(true)}
            >
              S'inscrire à la newsletter
            </button>
          </div>
          <img src={pegiImage} alt="PEGI 18" className="mx-auto mt-8 h-14 w-auto" loading="lazy" />
        </div>
      </section>

      <footer className="border-t border-white/10 px-6 py-8 text-center text-[11px] uppercase tracking-[0.18em] text-zinc-500 md:px-20">
        © 2026 SWILD Studio. Tous droits réservés.
      </footer>

      {showTop && (
        <button className="scroll-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>↑</button>
      )}

      {lightboxIndex !== null && (
        <div className="fixed inset-0 z-[120] grid place-items-center bg-black/95 p-4" onClick={() => setLightboxIndex(null)}>
          <button className="absolute right-6 top-4 text-4xl text-zinc-300 transition hover:text-white">×</button>
          <button className="absolute left-4 text-3xl text-zinc-300 transition hover:text-white md:left-8" onClick={(event) => { event.stopPropagation(); setLightboxIndex((prev) => (prev - 1 + gallery.length) % gallery.length); }}>←</button>
          <img src={gallery[lightboxIndex].src} alt={gallery[lightboxIndex].alt} className="max-h-[86vh] max-w-[92vw] border border-white/15" onClick={(event) => event.stopPropagation()} />
          <button className="absolute right-4 text-3xl text-zinc-300 transition hover:text-white md:right-8" onClick={(event) => { event.stopPropagation(); setLightboxIndex((prev) => (prev + 1) % gallery.length); }}>→</button>
        </div>
      )}

      {newsletterOpen && (
        <div
          className="fixed inset-0 z-[140] grid place-items-center bg-black/85 p-6 backdrop-blur-sm"
          onClick={() => { setNewsletterOpen(false); setNewsletterSent(false); setNewsletterEmail(''); }}
        >
          <div
            className="relative w-full max-w-md border border-white/15 bg-abyss2 px-8 py-10 text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="absolute inset-x-0 top-0 h-px bg-blood opacity-70" />
            <button
              className="absolute right-4 top-4 text-2xl text-zinc-500 transition hover:text-white"
              onClick={() => { setNewsletterOpen(false); setNewsletterSent(false); setNewsletterEmail(''); }}
            >
              ×
            </button>

            {!newsletterSent ? (
              <>
                <p className="text-[10px] uppercase tracking-[0.4em] text-blood">Newsletter</p>
                <h3 className="mt-4 font-serif text-3xl text-white">Ne manquez rien</h3>
                <p className="mt-3 text-sm leading-7 text-zinc-400">
                  Soyez les premiers informés des mises à jour, du contenu exclusif et de la date de sortie de{' '}
                  <span className="font-serif italic text-zinc-200">The Weight of Us</span>.
                </p>
                <form
                  className="mt-6 flex flex-col gap-3"
                  onSubmit={(e) => { e.preventDefault(); if (newsletterEmail) setNewsletterSent(true); }}
                >
                  <input
                    type="email"
                    required
                    placeholder="votre@email.com"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="w-full border border-white/15 bg-black/50 px-4 py-3 text-sm text-zinc-200 placeholder-zinc-600 outline-none transition focus:border-blood"
                  />
                  <button
                    type="submit"
                    className="bg-blood px-6 py-3 text-xs uppercase tracking-[0.2em] text-white transition hover:bg-bloodDark"
                  >
                    S'inscrire
                  </button>
                </form>
                <p className="mt-4 text-[10px] text-zinc-600">Aucun spam. Uniquement l'essentiel.</p>
              </>
            ) : (
              <>
                <p className="text-[10px] uppercase tracking-[0.4em] text-blood">Confirmé</p>
                <h3 className="mt-4 font-serif text-3xl text-white">Vous êtes inscrit</h3>
                <p className="mt-3 text-sm leading-7 text-zinc-400">
                  Vous recevrez les prochaines nouvelles de{' '}
                  <span className="font-serif italic text-zinc-200">The Weight of Us</span> en avant-première.
                </p>
                <button
                  className="mt-6 text-[11px] uppercase tracking-[0.2em] text-zinc-500 transition hover:text-zinc-300"
                  onClick={() => { setNewsletterOpen(false); setNewsletterSent(false); setNewsletterEmail(''); }}
                >
                  Fermer
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {videoOpen && (
        <div className="fixed inset-0 z-[130] grid place-items-center bg-black/95 p-4" onClick={() => setVideoOpen(false)}>
          <div className="w-full max-w-5xl overflow-hidden border border-white/15" onClick={(event) => event.stopPropagation()}>
            <div className="aspect-video">
              <iframe title="trailer" className="h-full w-full" src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1" allow="autoplay; encrypted-media" allowFullScreen />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
