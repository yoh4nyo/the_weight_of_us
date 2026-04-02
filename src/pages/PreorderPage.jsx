import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { FaSteam, FaPlaystation, FaXbox, FaGamepad } from 'react-icons/fa6';
import { SiEpicgames } from 'react-icons/si';

const stores = [
  { name: 'Steam', icon: FaSteam, path: '/steam', color: '#1b2838', hover: '#2a475e' },
  { name: 'Epic Games', icon: SiEpicgames, path: '/epic', color: '#0074e4', hover: '#0062c2' },
  { name: 'Xbox Store', icon: FaXbox, path: '/xbox', color: '#107c10', hover: '#0e6b0e' },
  { name: 'Nintendo eShop', icon: FaGamepad, path: '/nintendo', color: '#e60012', hover: '#cc0010' },
  { name: 'PlayStation Store', icon: FaPlaystation, path: '/playstation', color: '#00439c', hover: '#0056cc' }
];

const editions = [
  {
    name: 'Standard',
    price: '49,99 EUR',
    cta: 'Choisir Standard',
    items: ['Jeu de base', 'Bonus cosmétique exclusif', `Fond d'écran digital`],
    tone: 'border-white/15 bg-white/5'
  },
  {
    name: 'Deluxe',
    price: '64,99 EUR',
    cta: 'Prendre Deluxe',
    items: ['Tout le contenu Standard', 'Artbook + OST', 'Mission annexe exclusive'],
    tone: 'border-blood bg-blood/10'
  },
  {
    name: 'Collector',
    price: '99,99 EUR',
    cta: 'Réserver Collector',
    items: ['Tout le contenu Deluxe', 'Steelbook numéroté', 'Figurine 20 cm', 'Carte des environnements du jeu'],
    tone: 'border-amber-300/30 bg-amber-100/5'
  }
];

const bonuses = [
  ['Fond d\'écran digital', 'Pack de 4 illustrations haute résolution tirées du jeu.'],
  ['Thème profil', 'Avatar et bannière fondateurs exclusifs.'],
  ['Accès prioritaire', 'Notification de lancement et file d\'accès dédiée.'],
  ['Carte numérique', 'Message des développeurs accompagné d\'une illustration inédite.']
];

const faqs = [
  [
    `Quelle est la différence entre la bêta et la sortie officielle ?`,
    `La bêta contenait uniquement l'Acte I du jeu. La sortie officielle du 31 Octobre 2026 apporte le jeu complet avec les Actes II & III, le Mode Cauchemar et le contenu exclusif Collector.`
  ],
  [
    `J'ai joué à la bêta — dois-je racheter le jeu ?`,
    `Non. Si vous avez acheté une édition pendant la bêta, vous recevrez automatiquement la mise à jour vers la version complète à la sortie officielle, sans frais supplémentaires.`
  ],
  [
    `Sur quelles plateformes le jeu est-il disponible ?`,
    `The Weight of Us sortira sur PS5, Xbox Series X|S, PC (Steam & Epic Games) et Nintendo Switch 2 le 31 Octobre 2026.`
  ],
  [
    `Les bonus d'achat sont-ils encore disponibles ?`,
    `Oui — le skin "Gardien des Cendres", l'artbook numérique et l'OST sont inclus dans les éditions Deluxe et Collector jusqu'à la sortie officielle.`
  ],
  [
    `Quand serai-je débité ?`,
    `Selon la plateforme, vous êtes débité au moment de l'achat. Aucun frais caché ni abonnement requis.`
  ]
];

export default function PreorderPage() {
  const [time, setTime] = useState({ days: '00', hours: '00', minutes: '00', seconds: '00' });
  const [lastSecond, setLastSecond] = useState('00');

  useEffect(() => {
    const target = new Date('2026-10-31T00:00:00');
    const tick = () => {
      const diff = target - new Date();
      if (diff <= 0) {
        setTime({ days: '00', hours: '00', minutes: '00', seconds: '00' });
        return;
      }
      const next = {
        days: String(Math.floor(diff / (1000 * 60 * 60 * 24))).padStart(2, '0'),
        hours: String(Math.floor((diff / (1000 * 60 * 60)) % 24)).padStart(2, '0'),
        minutes: String(Math.floor((diff / (1000 * 60)) % 60)).padStart(2, '0'),
        seconds: String(Math.floor((diff / 1000) % 60)).padStart(2, '0')
      };
      setLastSecond((prev) => (prev !== next.seconds ? next.seconds : prev));
      setTime(next);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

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
    <div className="noise min-h-screen bg-abyss px-4 py-8 text-zinc-200 md:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="site-nav-entrance mb-10 flex items-center justify-between gap-4">
          <Link to="/" className="font-serif text-2xl tracking-[0.15em] text-white">The Weight of Us</Link>
          <Link to="/" className="border border-white/20 px-4 py-2 text-xs uppercase tracking-[0.15em] text-zinc-300 transition hover:border-white/40 hover:text-white">Retour au site</Link>
        </div>

        <section className="mb-20 grid gap-6 lg:grid-cols-[2fr,1fr] lg:items-stretch">
          <div className="section-reveal border border-white/10 bg-abyss2 p-6 md:p-8">
            <p className="text-xs uppercase tracking-[0.2em] text-blood">Bêta terminée — Sortie officielle le 31 Octobre 2026</p>
            <h1 className="mt-3 font-serif text-4xl text-white md:text-5xl">Elle est malade. Le remède ne viendra pas seul.</h1>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-zinc-400">La bêta est terminée. La version complète arrive le 31 Octobre 2026 — Actes I, II & III, Mode Cauchemar et tout le contenu final. Choisis ton édition dès maintenant.</p>
            <p className="mt-4 text-sm uppercase tracking-[0.16em] text-blood">Sortie officielle : 31 Octobre 2026</p>

            <div className="mt-6 mb-2">
              <p className="text-[10px] uppercase tracking-[0.28em] text-zinc-500">Sortie complète dans</p>
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              {Object.entries(time).map(([key, value]) => (
                <div key={key} className="count-box-rework">
                  <div className={`count-value-rework ${key === 'seconds' && lastSecond === value ? 'count-flip' : ''}`}>{value}</div>
                  <div className="mt-1 text-[9px] uppercase tracking-[0.12em] text-zinc-500">{key}</div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#stores" className="bg-blood px-6 py-3 text-xs uppercase tracking-[0.18em] text-white transition hover:bg-bloodDark">Jouer maintenant</a>
              <a href="#editions" className="border border-blood/40 bg-blood/5 px-6 py-3 text-xs uppercase tracking-[0.18em] text-zinc-300 transition hover:border-blood hover:text-white">Voir les éditions</a>
            </div>
          </div>

          <aside className="section-reveal border border-blood/40 bg-blood/10 p-6 card-glow">
            <p className="text-xs uppercase tracking-[0.18em] text-blood">Édition Deluxe — Sortie Officielle</p>
            <div className="mt-2 font-serif text-4xl text-white">64,99 EUR</div>
            <ul className="mt-4 space-y-2 text-sm text-zinc-300">
              <li>- Artbook numérique + OST</li>
              <li>- Mission annexe exclusive</li>
              <li>- Skin exclusif Gardien des Cendres</li>
            </ul>
            <p className="mt-4 text-[10px] uppercase tracking-[0.12em] text-zinc-500">Paiement sécurisé • Steam, PS5, Xbox</p>
            <a href="#stores" className="mt-6 block w-full bg-blood px-4 py-3 text-center text-xs uppercase tracking-[0.18em] text-white transition hover:bg-bloodDark">Accéder — Édition Deluxe</a>
          </aside>
        </section>

        <section id="editions" className="section-reveal mb-20">
          <p className="section-label">Éditions</p>
          <h2 className="section-title">Choisis ton niveau</h2>
          <p className="section-copy">La bêta est terminée. Choisis ton édition pour accéder au jeu complet le 31 Octobre 2026.</p>
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {editions.map((edition) => (
              <article key={edition.name} className={`section-reveal edition-card-rework border p-5 ${edition.tone}`}>
                <h3 className="font-serif text-3xl text-white">{edition.name}</h3>
                <div className="mt-3 font-serif text-4xl text-white">{edition.price}</div>
                <ul className="mt-5 space-y-2 text-sm text-zinc-300">
                  {edition.items.map((item) => (
                    <li key={item}>- {item}</li>
                  ))}
                </ul>
                <a href="#stores" className="mt-8 block w-full bg-blood px-4 py-3 text-center text-xs uppercase tracking-[0.18em] text-white transition hover:bg-bloodDark">{edition.cta}</a>
              </article>
            ))}
          </div>
        </section>

        <section className="section-reveal mb-20">
          <p className="section-label">Bonus précommande</p>
          <h2 className="section-title">Ce que tu reçois en achetant maintenant</h2>
          <div className="mt-8 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            {bonuses.map(([title, desc]) => (
              <div key={title} className="section-reveal border border-white/10 bg-abyss2 p-5 transition hover:border-blood/40 hover:bg-blood/5">
                <h3 className="font-serif text-2xl text-white">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-zinc-400">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="section-reveal mb-20">
          <p className="section-label">FAQ</p>
          <h2 className="section-title">Questions fréquentes</h2>
          <div className="mt-8 grid gap-3">
            {faqs.map(([question, answer]) => (
              <div key={question} className="section-reveal border border-white/10 bg-abyss2 p-5">
                <h3 className="font-serif text-2xl text-white">{question}</h3>
                <p className="mt-2 text-sm leading-7 text-zinc-400">{answer}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="stores" className="section-reveal mb-20">
          <p className="section-label">Plateformes</p>
          <h2 className="section-title">Choisis ta plateforme</h2>
          <p className="section-copy">Disponible sur les principales boutiques en ligne.</p>
          <div className="mt-8 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            {stores.map((store) => (
              <a
                key={store.name}
                href={store.path}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col items-center gap-3 border border-white/10 bg-abyss2 p-6 transition hover:border-white/20 hover:bg-abyss3"
              >
                <div
                  className="flex h-14 w-14 items-center justify-center transition-transform group-hover:scale-110"
                  style={{ background: store.color }}
                >
                  <store.icon className="text-2xl text-white" />
                </div>
                <span className="text-sm font-medium text-white">{store.name}</span>
                <span className="text-[10px] uppercase tracking-wider text-zinc-500">Voir la page →</span>
              </a>
            ))}
          </div>
        </section>

        <section className="section-reveal pb-10 pt-2 text-center">
          <p className="section-label">Sortie Officielle</p>
          <h2 className="section-title">Prends ta place avant la sortie officielle</h2>
          <p className="mt-4 text-sm text-zinc-400">La version complète arrive le 31 Octobre 2026.</p>
          <a href="#stores" className="mt-8 inline-block bg-blood px-8 py-4 text-xs uppercase tracking-[0.18em] text-white transition hover:bg-bloodDark">Jouer maintenant</a>
        </section>
      </div>
    </div>
  );
}
