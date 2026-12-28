// script.js
/* ============ À REMPLIR ============ */
const CONFIG = {
  web3formsKey: 'acbbe580-f35b-45d5-b490-1a97634bad66',   // clé reçue par mail depuis web3forms.com
  reseaux: {          // colle l'adresse complète de chacun de tes profils ('' = lien masqué)
    instagram: 'https://www.instagram.com/naninani._.95/',
    linkedin:  'https://www.linkedin.com/in/nolann-serer-8190a13ba/',
  }
};

(() => {
  const root = document.documentElement;
  const $ = (s, r = document) => r.querySelector(s);
  const page = document.body.dataset.page;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const rnd = (a, b) => a + Math.random() * (b - a);

  /* ---------- Assets « squelette » (sprite SVG + filtres fusain) ----------
     Utilisation : stk('bone' | 'cross' | 'spine' | 'skull', 'classe', 'style inline') */
  document.body.insertAdjacentHTML('afterbegin', `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
    <filter id="rough" x="-3%" y="-8%" width="106%" height="116%"><feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="3" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="6"/></filter>
    <filter id="rough-s" x="-5%" y="-10%" width="110%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".06" numOctaves="2" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="2.5"/></filter>
    <filter id="line" filterUnits="userSpaceOnUse" x="-20" y="-20" width="4000" height="60"><feTurbulence type="fractalNoise" baseFrequency=".02 .15" numOctaves="3" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="7"/></filter>
  </defs></svg>`);
  /* Stickers = tes dessins : img/stickers/<nom>.png (crane, os, double_os, guitare, oeuil) */
  const stk = (n, c = '', s = '') => `<span class="stk ${c}" style="${s}" aria-hidden="true"><img src="img/stickers/${n}.png" alt="" loading="lazy"></span>`;
  document.querySelectorAll('[data-stk]').forEach(el => { el.innerHTML = `<img src="img/stickers/${el.dataset.stk}.png" alt="">`; });
  const STK = ['crane', 'os', 'double_os']; // stickers génériques (tourniquet). Ajoute un nom + le fichier img/stickers/<nom>.png

  /* ---------- LOGO DE TRANSITION ----------
     Pour mettre ton logo : remplace '' par le chemin de ton image, ex. 'img/logo-transition.png'
     Vide = placeholder "LOGO". */
  const LOGO_SRC = '';

  /* ---------- Données projets ----------
     Images : img/projets/<id>/ ; `imgs` liste les fichiers dans l'ordre, la 1re sert de vignette (page projets + carrousel).
     `pos` = cadrage de la vignette (object-position). `links` = boutons externes sur la page du projet. */
  const PROJECTS = [
    { id: 'projet-1', sticker: 'guitare', title: 'Railroad Blues', cat: 'Audiovisuel', year: '2025', role: 'Réalisateur, Scénariste, Acteur, Monteur', tools: 'DaVinci Resolve', imgs: ['01.jpg', '02.jpg', '03.jpg'], pos: '40% 50%', links: [{ label: "Voir le film", url: 'https://drive.google.com/file/d/13BKO3BFZCl2XxMyd1Vnx8W8oCln_Mec0/view?usp=sharing' }], g: 1,
      short: "Court-métrage western autour de l'appropriation culturelle du blues noir américains.",
      desc: ["Réalisé en groupe à l'occasion du Mashup Culture Festival 2025, autour des questions de diversité et de vivre-ensemble, notre court-métrage rend hommage et cherche à questionner l'appropriation culturelle. À travers notre histoire, nous voulons montrer que le vivre-ensemble passe avant tout par la reconnaissance mutuelle et le respect de chaque histoire et de chaque culture.","Toute la difficulté de ce projet a été de retranscrire l'atmosphère western avec un budget extrêmement limité, nous avons dû ainsi nous rendre dans des endroits particuliers (Corentin Cariou à Paris pour les rails par exemple) et adapter les plans afin de ne pas rompre l'immersion du spectateur, chaque cadrage a donc été pensé pour masquer certaines zones du décor qui cassaient la crédibilité de la scène, de plus le traitement visuel avec notamment l'étalonnage et la création d'un effet sépia nous a permis d'accentuer cet aspect pellicule typique des vieux westerns afin de renforcer le réalisme. La bande-son également est une composition originale conçue pour le film afin d'accompagner l'histoire, la musique étant au centre de celle-ci. Je suis particulièrement fier du résultat quand on prend en compte les délais serrés (aux alentours de 2 mois pour l'entièreté du film, à savoir rédaction du dossier, scénario, tournage, montage, etc.) et les contraintes budgétaires.","Mon implication a couvert l'ensemble des grandes étapes de ce projet. J'ai notamment élaboré dans sa quasi-totalité le scénario du film, ainsi que le choix des décors, des costumes et de la mise en scène. J'ai également conçu certains cadrages, en particulier les plans de coupe, les prises de vues sur les rails et les gros plans. Lors de la phase de montage, j'ai entièrement réalisé l'étalonnage, incluant l'effet sépia, ainsi que l'ajustement du découpage dans la scène du « bar ». Enfin, j'ai composé et interprété les deux musiques présentes dans le film, avec l'aide d'un de mes camarades qui s'est occupé du mixage des morceaux."],
 },
    { id: 'projet-10', title: 'L’univers de Mr Fessol', cat: 'Audiovisuel', year: '2025', role: 'Scénariste, Cadreur, Monteur', tools: 'À compléter', imgs: ['01.jpg', '02.jpg', '03.jpg', '04.jpg'], pos: '65% 35%', links: [{ label: "Voir le documentaire", url: 'https://drive.google.com/file/d/13oG6A95vjw81mCBzwjKirdKg2rIdhpUQ/view?usp=sharing' }], g: 2,
      short: "Film documentaire sur un professeur d'université invitant à la découverte du monde artistique.",
      desc: ["Réalisé en groupe dans le cadre d'un projet universitaire, ce documentaire prend la forme d'un portrait intime tout en ouvrant les portes du monde de l'art. Il suit M. Fessol, enseignant d'art à l'université, qui partage son parcours, son métier et sa vision personnelle, une approche sensible qui pousse chacun à explorer cet univers par soi-même.",
        "Premier court-métrage pour moi, tout était à découvrir, à commencer par la logistique : caler des créneaux communs entre l'interviewé et l'équipe a demandé pas mal de jonglage.",
        "Je me suis impliqué à chaque étape, dans la même dynamique que sur Railroad Blues tourné quelques mois plus tard. J'ai rédigé l'intégralité du dossier de scénario et assuré l'essentiel du cadrage, de la mise en scène, des plans de coupe ainsi que le découpage plan par plan au montage."] },
    { id: 'projet-2', title: 'Maquette Nintendo', cat: 'UX/UI', year: '2026', role: 'UX/UI Designer', tools: 'Figma', imgs: ['01.jpg', '02.jpg', '03.jpg'], pos: '50% 0%', g: 2,
      short: "Maquette interactive autour de l'univers de Nintendo dans un style rétro synthwave.",
      desc: ["Réalisé en binôme dans le cadre de mes études, ce projet avait pour but l'élaboration d'une maquette interactive sur l'histoire de Nintendo. L'objectif était de concevoir une direction artistique unique et d'imaginer une application multiplateforme (PC et mobile) retraçant l'évolution de la marque, de ses consoles emblématiques à ses licences cultes","Ce projet est à ce jour l'un de mes plus complets dans le domaine de l'UX/UI Design. J'ai notamment défini la direction artistique, l'arborescence de l'application ainsi que le système de navigation entre les pages. J'ai également conçu la structure des écrans, le tout pensé aussi bien pour le support PC que pour le mobile. Enfin, avec l'aide de mon binôme, j'ai relié les différentes pages entre elles (boutons cliquables, défilement, transitions) afin de rendre la maquette interactive et fonctionnelle."] },
    { id: 'projet-3', title: 'Treble', cat: 'Audiovisuel, Graphisme, UX/UI', year: '2026', role: 'UX/UI Designer, Graphiste, Rôles audiovisuels (Réalisateur, monteur, acteur etc.)', tools: 'Figma, DaVinci Resolve, Adobe Illustrator, Adobe InDesign', imgs: ['01.png', '02.png', '03.png', '05.png', '04.png', '06.jpg'], pos: '50% 50%', links: [{ label: "Voir la publicité", url: 'https://drive.google.com/file/d/1fZiC_zv8Pofmxbcmwn30ugCvQzHfNo_u/view?usp=sharing' }], g: 3,
      short: "Projet universitaire portant sur la conception d'une application dédiée aux services pour les musiciens amateurs.",
      desc: ["Réalisée en groupe sur une durée de six mois dans le cadre du projet majeur de mon second semestre de première année, Treble est une plateforme tout-en-un destinée aux musiciens amateurs. L'objectif était d'imaginer un service complet leur permettant de se réunir, de trouver du matériel, de louer des studios et de décrocher des dates de concert. Au-delà du concept, l'équipe a développé l'ensemble de l'écosystème de communication du projet : un site vitrine réalisé via un CMS, des affiches, des visuels pour les réseaux sociaux etc.","Au sein de l'équipe, j'ai assuré un rôle proche de celui de directeur artistique afin de garantir la cohérence visuelle de l'ensemble des supports créés par mes camarades. Sur le plan opérationnel, j'ai conçu l'identité visuelle du projet à travers sa charte graphique et la création du logo et de ses déclinaisons, puis j'ai réalisé une partie de la maquette interactive de l'application (architecture, écrans et navigation). J'ai également pris en charge la création et le montage de la vidéo promotionnelle destinée à présenter le service en prenant le rôle de réalisateur, acteur, monteur et scénariste."] },
    { id: 'projet-4', title: 'GreenWalk', cat: 'Graphisme, Mise en page', year: '2025', role: 'Graphiste', tools: 'Illustrator, Canva', imgs: ['01.png', '02.png', '04.png', '03.png', '05.jpg'], pos: '50% 28%', g: 4,
      short: "Projet universitaire portant sur la conception d'une application permettant d'oeuvrer pour le reboisement grâce à la marche",
      desc: ["Réalisé en groupe au début de ma formation sur une durée de 4 mois, dans le cadre du projet majeur de mon premier semestre, Greenwalk est une plateforme permettant aux utilisateurs d'œuvrer pour le reboissement en plantant des arbres grâce à leurs pas (sur le même modèle que WeWard). Ce premier projet pose les bases des attendus du projet Treble, avec des exigences adaptées puisqu'il s'agissait pour la plupart d'entre nous d'une première grande expérience de ce type.", "J'ai produit différents éléments lors de ce projet. Tout comme pour Treble, j'ai notamment assuré le rôle de directeur artistique et de graphiste en établissant la charte graphique de l'application et en créant son logo. J'ai également conçu diverses affiches sous différents formats (notamment des flyers) et réalisé pour la première fois le design d'une newsletter, ce qui m'a permis d'expérimenter de nouvelles compétences en mise en page numérique."] },
    { id: 'projet-5', sticker: 'oeuil', title: 'Affiche MAINSQUARE', cat: 'Graphisme', year: '2026', role: 'Graphiste', tools: 'Illustrator', imgs: ['01.png'], pos: '50% 45%', g: 1,
      short: "Affiche réalisée sous Illustrator pour le festival MAINSQUARE.",
      desc: ["Cette affiche a été réalisée courant 2025 à l'occasion du concours d'affiches du Main Square. C'est une création que j'apprécie particulièrement, car elle exprime un style qui m'inspire, à la frontière entre l'esthétique psychédélique et le futurisme du XXe siècle."] },
    { id: 'projet-6', title: 'Educati’ON', cat: 'Graphisme, Rédaction', year: '2026', role: 'Graphiste, rédacteur', tools: 'Canva, Adobe', imgs: ['01.png', '02.png', '03.png'], pos: '50% 42%', g: 2,
      short: "SAE 302 : communication et supports graphiques autour d’Educati’ON.",
      desc: ["Réalisé en groupe dans le cadre de mes études, ce projet consistait à imaginer de toutes pièces une ONG fictive dédiée à l'accès aux études supérieures, puis à concevoir sa campagne de communication digitale. L'objectif était de bâtir une identité crédible et engageante, capable de sensibiliser les étudiants et les donateurs autour de la question de l'égalité des chances.",
    "Sur ce projet, j'ai combiné des missions de graphisme et de rédaction. J'ai participé à la création de l'univers visuel et des supports de communication, tout en prenant en charge une partie du contenu éditorial : rédaction de la charte éditoriale, création de témoignages étudiants..."] },
    { id: 'projet-7', title: 'Magazine', cat: 'Mise en page', year: '2026', role: 'Maquettiste', tools: 'InDesign', imgs: ['01.jpg', '02.jpg', '03.jpg', '04.jpg', '05.jpg'], pos: '50% 0%', links: [{ label: "Consulter le magazine", url: 'https://drive.google.com/file/d/1EbXW-6yDYrn6b1yYskQ2zoL_BBc3MSMq/view?usp=sharing' }], g: 3,
      short: "Mise en page d’un magazine sur Indesign",
      desc: ["Réalisé dans le cadre de mes études, ce projet consistait à concevoir la mise en page d'un magazine culturel inspiré de la presse artistique. L'objectif était d'articuler plusieurs dossiers thématiques autour du lien entre photographie et art, j'ai donc choisis d'aborder le sujet en montrant la place de la photographie comme renouveau de l'art plus traditionnel, mes articles s'organise autour de la photographie animalière jusqu'a  l'hommage pictural par les paysages de Belle-Île à la manière de Monet. Le tout en organisant textes, titres, légendes et visuels.",
    "Sur ce projet, j'ai travaillé la structure éditoriale et la composition des pages sous InDesign afin d'assurer la lisibilité et l'équilibre visuel entre les images et les blocs de texte. Cet exercice m'a permis de structurer une mise en page éditoriale claire et hiérarchisée sur plusieurs pages."] },
    { id: 'projet-8', title: 'Projets musicaux', cat: 'Musique', year: '2025', role: 'Compositeur, interprète', tools: 'À compléter', imgs: [], g: 4,
      short: "Compositions et projets musicaux personnels.",
      desc: ["Cette compilation réunit une sélection de projets musicaux conçus et produits sur FL Studio. J'ai assuré l'intégralité de la composition et des arrangements, en enregistrant moi-même certaines pistes de guitare et de basse."] },
    { id: 'projet-9', title: 'Photographie', cat: 'Photographie', year: '2025', role: 'Photographe', tools: 'Photoshop', imgs: [], g: 1,
      short: "Projet photo et retouches sous Photoshop.",
      desc: ["Texte à compléter."] }
  ];
  const byId = id => PROJECTS.find(p => p.id === id);
  const href = p => `projet-detail.html?p=${p.id}`;
  const pad = n => String(n).padStart(2, '0');
  // image + dégradé de secours si la photo est absente
  const media = (src, g, alt = '', lazy = true, pos = '') =>
    `<div class="media t${g}">${src ? `<img src="${src}" alt="${alt}" ${lazy ? 'loading="lazy"' : ''} ${pos ? `style="object-position:${pos}"` : ''} onerror="this.remove()">` : ''}</div>`;
  const img = (p, f) => `img/projets/${p.id}/${f}`;
  const cover = (p, lazy = true) => media(p.imgs.length ? img(p, p.imgs[0]) : '', p.g, p.title, lazy, p.pos);

  /* ---------- Thème ----------
     Chaque choix est horodaté ("dark|1700000000000") et on applique TOUJOURS le plus récent
     (localStorage / sessionStorage / window.name). Le thème ne change QUE via le bouton de la nav. */
  const THEME = {
    key: 'theme2',
    read() {
      let best = null, ts = -1;
      const p = s => {
        const m = /^(dark|light)\|(\d+)$/.exec(s || '');
        if (m && +m[2] >= ts) { ts = +m[2]; best = { v: m[1], s }; }
      };
      try { p(localStorage.getItem(this.key)); } catch (e) {}
      try { p(sessionStorage.getItem(this.key)); } catch (e) {}
      const w = /(?:^|;)theme2=((?:dark|light)\|\d+)/.exec(window.name);
      if (w) p(w[1]);
      return best;
    },
    save(s) {
      try { localStorage.setItem(this.key, s); } catch (e) {}
      try { sessionStorage.setItem(this.key, s); } catch (e) {}
      window.name = window.name.replace(/(^|;)theme2=[^;]*/g, '') + ';theme2=' + s;
    },
    set(v) { this.save(v + '|' + Date.now()); },
    sync() { const b = this.read(); if (b) this.save(b.s); }
  };
  {
    const b = THEME.read();
    root.dataset.theme = b ? b.v : (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    b ? THEME.sync() : THEME.set(root.dataset.theme);
  }

  let ink = '0,0,0', bg = '255,255,255';
  const readTheme = () => {
    const d = root.dataset.theme === 'dark';
    ink = d ? '255,255,255' : '0,0,0';
    bg = d ? '0,0,0' : '255,255,255';
    paintBg(1);
  };
  $('#theme').addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    THEME.set(root.dataset.theme);
    readTheme();
  });

  /* ---------- Curseur : la main-os (img/main-os.png) ----------
     Remplace le curseur sur souris/trackpad. Le bout du doigt = le point de clic. */
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const HAND = { w: 347, hx: 0, hy: 4.4 }, SIZE = 84, k = SIZE / HAND.w;
    const img = new Image();
    img.onload = () => {
      const el = document.createElement('div'); el.id = 'hand'; el.style.width = SIZE + 'px';
      img.alt = ''; el.append(img); document.body.append(el);
      root.classList.add('has-hand');
      addEventListener('pointermove', e => {
        el.style.transform = `translate3d(${e.clientX - HAND.hx * k}px,${e.clientY - HAND.hy * k}px,0)`;
        el.classList.add('on');
        el.classList.toggle('link', !!e.target.closest('a,button,.ph,.pcard,label,input,textarea'));
      }, { passive: true });
      document.addEventListener('pointerleave', () => el.classList.remove('on'));
      addEventListener('pointerdown', () => el.classList.add('down'));
      addEventListener('pointerup', () => el.classList.remove('down'));
    };
    img.src = 'img/main-os.png';
  }

  /* ---------- Réseaux sociaux ---------- */
  document.querySelectorAll('.social a').forEach(a => {
    const url = CONFIG.reseaux[a.textContent.trim().toLowerCase()];
    url ? (a.href = url) : a.remove();
  });

  /* ---------- Visionneuse PDF : tout lien .pdf s'ouvre dans une fenêtre ---------- */
  {
    document.body.insertAdjacentHTML('beforeend', `
      <div class="modal pdfv" id="pdfv" role="dialog" aria-modal="true" aria-label="Aperçu du document">
        <div class="modal__bg" data-close></div>
        <div class="modal__box">
          <div class="pdfv__bar">
            <a class="btn" id="pdf-dl" download>Télécharger</a>
            <a class="btn btn--ghost" id="pdf-tab" target="_blank" rel="noopener">Ouvrir dans un onglet</a>
            <button class="round" data-close aria-label="Fermer">✕</button>
          </div>
          <div class="pdfv__view" id="pdf-view"></div>
        </div>
      </div>`);
    const box = $('#pdfv'), view = $('#pdf-view');
    let last = null;
    const close = () => {
      box.classList.remove('open'); view.innerHTML = '';
      document.body.style.overflow = '';
      last && last.focus();
    };
    document.addEventListener('click', e => {
      const a = e.target.closest('a[href$=".pdf"]');
      if (!a || box.contains(a) || e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      last = a;
      const url = a.getAttribute('href');
      $('#pdf-dl').href = $('#pdf-tab').href = url;
      // la plupart des mobiles ne savent pas afficher un PDF dans une page
      if (navigator.pdfViewerEnabled !== false && innerWidth >= 700) {
        view.innerHTML = `<iframe src="${url}" title="Aperçu PDF"></iframe>`;
        view.firstChild.addEventListener('pointerenter', () => $('#hand')?.classList.remove('on'));
      } else {
        view.innerHTML = '<p>Utilise les boutons ci-dessus pour consulter le document.</p>';
      }
      box.classList.add('open');
      document.body.style.overflow = 'hidden';
      box.querySelector('button').focus();
    }, true);
    box.addEventListener('click', e => e.target.closest('[data-close]') && close());
    addEventListener('keydown', e => e.key === 'Escape' && box.classList.contains('open') && close());
  }

  /* ---------- Menu mobile ---------- */
  const burger = $('#burger');
  const overlay = $('#overlay');
  const toggle = (open) => {
    overlay.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
  };
  burger.addEventListener('click', () => toggle(!overlay.classList.contains('open')));
  overlay.querySelectorAll('a').forEach(a => a.addEventListener('click', () => toggle(false)));

  /* ---------- Transition de page « encre » ----------
     Mode jour = calque blanc, mode nuit = calque noir (même couleur que le fond du site).
     Logo (ou placeholder "LOGO") net au centre, puis ouverture de la nouvelle page. */
  const veil = (() => {
    const cv = document.createElement('canvas'); cv.id = 'veil';
    const lg = document.createElement('div'); lg.id = 'veil-logo'; lg.setAttribute('aria-hidden', 'true');
    document.body.append(cv, lg);
    const g = cv.getContext('2d');
    let W, H, D, blobs = [], drops = [], busy = false, color = '#fafafa';
    const isDark = () => root.dataset.theme === 'dark';

    const setLogo = () => {
      lg.innerHTML = `<img src="${isDark() ? 'img/logo-light.png' : 'img/logo-dark.png'}" alt="">`;
    };

    const build = () => {
      W = cv.width = innerWidth; H = cv.height = innerHeight; D = Math.hypot(W, H);
      color = isDark() ? '#050505' : '#fafafa';
      blobs = [{ c: true, a: 0, d: 0, r: D * .7, s: rnd(0, 9) }];
      for (let i = 0; i < 30; i++) blobs.push({ a: rnd(0, 6.283), d: rnd(.08, .38) * D, r: rnd(.12, .3) * D, s: rnd(0, 9) });
      drops = Array.from({ length: 55 }, () => {
        const d = rnd(.12, .55) * D;
        return { a: rnd(0, 6.283), d, r: rnd(3, 11), t: Math.max(0, d / (.63 * D) - .15) };
      });
    };

    const wob = (cx, cy, r, s) => {
      const n = 44;
      g.beginPath();
      for (let k = 0; k <= n; k++) {
        const a = k / n * 6.2832;
        const rr = r * (1 + .1 * Math.sin(a * 3 + s) + .07 * Math.sin(a * 7 - s * 1.7) + .04 * Math.sin(a * 13 + s * 2.3));
        const px = cx + Math.cos(a) * rr, py = cy + Math.sin(a) * rr;
        k ? g.lineTo(px, py) : g.moveTo(px, py);
      }
      g.closePath(); g.fill();
    };

    const draw = p => {
      g.clearRect(0, 0, W, H);
      if (p <= 0) return;
      g.fillStyle = color;
      const cx = W / 2, cy = H / 2;
      blobs.forEach(b => {
        const l = b.c ? p : clamp(p / .8);
        const e = b.c ? l : 1 - Math.pow(1 - l, 2.2);
        if (e <= 0) return;
        wob(cx + Math.cos(b.a) * b.d * e, cy + Math.sin(b.a) * b.d * e, b.r * e, b.s + p * 3);
      });
      drops.forEach(d => {
        const k = clamp((p - d.t) / .1);
        if (k <= 0) return;
        g.beginPath(); g.arc(cx + Math.cos(d.a) * d.d, cy + Math.sin(d.a) * d.d, d.r * k, 0, 6.2832); g.fill();
      });
    };

    const ease = u => u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
    const run = (a, b, ms) => new Promise(res => {
      const t0 = performance.now();
      const f = now => {
        const u = clamp((now - t0) / ms);
        draw(a + (b - a) * ease(u));
        u < 1 ? requestAnimationFrame(f) : res();
      };
      requestAnimationFrame(f);
    });
    const hide = () => { cv.style.display = 'none'; lg.classList.remove('on', 'instant'); busy = false; };

    return {
      async leave(url) {
        if (busy) return; busy = true;
        setLogo(); build(); cv.style.display = 'block';
        try { sessionStorage.setItem('veil', '1'); } catch (e) {}
        THEME.sync();
        const ms = reduce ? 300 : 950;
        const p = run(0, 1, ms);
        setTimeout(() => lg.classList.add('on'), ms * .68);
        await p; await wait(reduce ? 150 : 480);
        location.href = url;
      },
      async arrive(onOpen) {
        let flag = null;
        try { flag = sessionStorage.getItem('veil'); sessionStorage.removeItem('veil'); } catch (e) {}
        if (!flag) { root.classList.remove('veil-on'); onOpen && onOpen(); return; }
        busy = true; setLogo(); build(); cv.style.display = 'block'; draw(1);
        lg.classList.add('instant', 'on'); void lg.offsetWidth; lg.classList.remove('instant');
        root.classList.remove('veil-on');
        await wait(reduce ? 150 : 420);
        lg.classList.remove('on');
        await wait(reduce ? 100 : 280);
        onOpen && onOpen();
        await run(1, 0, reduce ? 300 : 950);
        hide();
      },
      reset: hide
    };
  })();

  document.addEventListener('click', e => {
    const a = e.target.closest('a');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    const u = new URL(a.href, location.href);
    if (u.protocol !== location.protocol || u.origin !== location.origin || a.hasAttribute('download') || a.target === '_blank') return;
    if (u.pathname === location.pathname && u.search === location.search) return; // ancre / même page
    e.preventDefault();
    veil.leave(u.href);
  });
  addEventListener('pageshow', e => {
    if (e.persisted) {
      veil.reset(); root.classList.remove('veil-on');
      const b = THEME.read(); if (b) { root.dataset.theme = b.v; readTheme(); }
    }
  });

  /* ---------- Pages ---------- */
  const modules = {
    /* Accueil : bandeau infini */
    accueil() {
      const box = $('#marquee'), row = $('#track');
      const SPEED = 42; // px / seconde
      let x = 0, v = SPEED, target = SPEED, gw = 0, last = performance.now(), lastW = 0;

      const slide = (p, i) => `
        <a class="slide" href="${href(p)}" draggable="false">
          ${cover(p, false)}
          ${stk((p.sticker || STK[i % STK.length]), 'stk--slide', `--r:${i % 2 ? -14 : 12}deg`)}
          <div class="slide__cap"><span>${pad(i + 1)}</span><h3>${p.title}</h3><em>${p.cat} — ${p.year}</em></div>
        </a>`;
      const buildRow = () => {
        lastW = innerWidth;
        const sw = Math.min(innerWidth * .76, 440) + 60;
        const k = Math.max(1, Math.ceil((innerWidth + sw) / (PROJECTS.length * sw)));
        let h = '';
        for (let c = 0; c < k; c++) h += PROJECTS.map(slide).join('');
        if (reduce) {
          box.classList.add('marquee--static');
          row.innerHTML = `<div class="marquee__grp">${h}</div>`;
          return;
        }
        row.innerHTML = `<div class="marquee__grp">${h}</div><div class="marquee__grp" aria-hidden="true">${h.replace(/<a /g, '<a tabindex="-1" ')}</div>`;
        gw = row.firstElementChild.getBoundingClientRect().width;
        x = 0;
      };
      buildRow();

      if (!reduce) {
        const tick = now => {
          const dt = Math.min(.05, (now - last) / 1000); last = now;
          v += (target - v) * Math.min(1, dt * 3.2);          // accélération / décélération douce
          if (gw) { x = (x + v * dt) % gw; row.style.transform = `translate3d(${-x}px,0,0)`; }
          requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        box.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') target = 0; });
        box.addEventListener('pointerleave', () => { target = SPEED; });
        box.addEventListener('focusin', () => { target = 0; });
        box.addEventListener('focusout', () => { target = SPEED; });
        let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => innerWidth !== lastW && buildRow(), 200); });
      }
    },

    /* Projets : grille + aperçu */
    projets() {
      const grid = $('#grid'), modal = $('#modal');
      grid.innerHTML = PROJECTS.map(p => `
        <button class="pcard reveal" data-id="${p.id}" aria-label="Aperçu de ${p.title}">
          ${cover(p)}<h3>${p.title}</h3><em>${p.cat} — ${p.year}</em>
        </button>`).join('');
      let last = null;
      const open = id => {
        const p = byId(id); if (!p) return;
        last = document.activeElement;
        $('#m-media').innerHTML = cover(p);
        $('#m-cat').textContent = `${p.cat} — ${p.year}`;
        $('#m-title').textContent = p.title;
        $('#m-desc').textContent = p.short;
        $('#m-link').href = href(p);
        modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        $('.modal__x').focus();
      };
      const close = () => {
        modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        last && last.focus();
      };
      grid.addEventListener('click', e => { const b = e.target.closest('.pcard'); b && open(b.dataset.id); });
      modal.addEventListener('click', e => e.target.closest('[data-close]') && close());
      addEventListener('keydown', e => e.key === 'Escape' && modal.classList.contains('open') && close());
    },

    /* Page projet individuelle (?p=projet-1) */
    detail() {
      const idx0 = PROJECTS.findIndex(p => p.id === new URLSearchParams(location.search).get('p'));
      const i = idx0 < 0 ? 0 : idx0;
      const p = PROJECTS[i], prev = PROJECTS[(i - 1 + PROJECTS.length) % PROJECTS.length], next = PROJECTS[(i + 1) % PROJECTS.length];
      document.title = `${p.title} — Portfolio 2026`;
      $('#detail').classList.add('section--detail');
      $('#detail').innerHTML = `
        ${stk((p.sticker || STK[i % STK.length]), 'stk--page', '--s:150px;--r:12deg')}
        <a class="back reveal" href="projet.html">← Tous les projets</a>
        <div class="dgrid" id="dgrid">
          <aside class="dinfo reveal">
            <p class="eyebrow">${p.cat}</p>
            <h2>${p.title}</h2>
            <div class="meta"><div><b>Année</b>${p.year}</div><div><b>Rôle</b>${p.role}</div><div><b>Outils</b>${p.tools}</div><div><b>Catégorie</b>${p.cat}</div></div>
            <div class="desc">${p.desc.map(t => `<p>${t}</p>`).join('')}</div>
            ${(p.links || []).length ? `<div class="btns">${p.links.map(l => `<a class="btn btn--big" href="${l.url}" target="_blank" rel="noopener">${l.label} ↗</a>`).join('')}</div>` : ''}
          </aside>
          <div class="albumwrap" id="albumwrap" hidden>
            ${stk(STK[(i + 2) % STK.length], 'stk--album', '--s:96px;--r:-14deg')}
            <div class="arows" id="arows"></div>
          </div>
        </div>
        <nav class="pn reveal" aria-label="Projets">
          <a href="${href(prev)}">← Précédent<b>${prev.title}</b></a>
          <a href="${href(next)}">Suivant →<b>${next.title}</b></a>
        </nav>`;

      /* Album : seules les images qui existent sont gardées ; chaque cadre épouse le format de son image
         (rien n'est rogné, aucun cadre vide) et les images sont réparties en rangées équilibrées. */
      const lb = $('#lightbox'), stage = $('#lb-stage'), rowsEl = $('#arows');
      let items = [], cur = 0;
      const load = src => new Promise(res => { const im = new Image(); im.onload = () => res({ src, r: im.naturalWidth / im.naturalHeight }); im.onerror = () => res(null); im.src = src; });
      Promise.all(p.imgs.map(f => load(img(p, f)))).then(list => {
        items = list.filter(Boolean);
        if (!items.length) { $('#dgrid').classList.add('dgrid--solo'); return; }
        $('#albumwrap').hidden = false;
        const rows = []; let row = [], sum = 0;
        items.forEach((it, n) => { it.n = n; row.push(it); sum += it.r; if (sum >= 1.4 || row.length === 3) { rows.push({ row, sum }); row = []; sum = 0; } });
        if (row.length) rows.push({ row, sum });
        rowsEl.innerHTML = rows.map(({ row, sum }) => `<div class="arow" style="width:${Math.min(1, sum / 1.5) * 100}%">${row.map(it =>
          `<button class="ph" data-i="${it.n}" style="flex:${it.r} 1 0;--r:${it.r};animation-delay:${it.n * .08}s" aria-label="Agrandir l’image ${it.n + 1}">
            <div class="media t${(i + it.n) % 4 + 1}"><img src="${it.src}" alt="${p.title} — image ${it.n + 1}" onerror="this.remove()"></div>
            ${it.n % 3 === 0 ? stk(STK[(i + it.n) % STK.length], 'stk--frame', `--r:${it.n % 2 ? -12 : 14}deg`) : ''}
          </button>`).join('')}</div>`).join('');
      });

      // lightbox
      const show = n => { cur = (n + items.length) % items.length; stage.innerHTML = media(items[cur].src, 1, p.title, false); };
      const open = n => {
        show(n); lb.classList.add('open'); lb.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden';
        $('#lb-p').style.display = $('#lb-n').style.display = items.length > 1 ? '' : 'none';
      };
      const close = () => { lb.classList.remove('open'); lb.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; };
      rowsEl.addEventListener('click', e => { const b = e.target.closest('.ph'); b && open(+b.dataset.i); });
      $('#lb-x').addEventListener('click', close);
      $('#lb-p').addEventListener('click', () => show(cur - 1));
      $('#lb-n').addEventListener('click', () => show(cur + 1));
      lb.addEventListener('click', e => e.target === lb && close());
      addEventListener('keydown', e => {
        if (!lb.classList.contains('open')) return;
        if (e.key === 'Escape') close();
        if (e.key === 'ArrowLeft') show(cur - 1);
        if (e.key === 'ArrowRight') show(cur + 1);
      });
      let tx = 0;
      lb.addEventListener('touchstart', e => (tx = e.touches[0].clientX), { passive: true });
      lb.addEventListener('touchend', e => {
        const d = e.changedTouches[0].clientX - tx;
        if (Math.abs(d) > 50) show(cur + (d < 0 ? 1 : -1));
      });
    },

    apropos() {},

    /* Contact : le squelette croque le formulaire, puis le rouvre vierge */
    contact() {
      const form = $('#form'), box = $('#chomp'), top = $('#skull'), bot = $('#jaw');
      let busy = false;
      // pupilles : deux petits points qui suivent le curseur à l'intérieur des orbites
      const eyes = [...top.parentNode.querySelectorAll('.eye')];
      addEventListener('pointermove', e => {
        const r = top.getBoundingClientRect();
        eyes.forEach(el => {
          const dx = e.clientX - (r.left + parseFloat(el.style.left) / 100 * r.width);
          const dy = e.clientY - (r.top + parseFloat(el.style.top) / 100 * r.height);
          const d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 250);
          el.style.setProperty('--ex', (dx / d * k * .105 * r.width) + 'px');
          el.style.setProperty('--ey', (dy / d * k * .07 * r.height) + 'px');
        });
      }, { passive: true });
      // champ piège anti-robots + message d'erreur
      form.insertAdjacentHTML('beforeend', '<input type="checkbox" name="botcheck" tabindex="-1" autocomplete="off" hidden><p class="form__err" role="alert"></p>');
      const btn = form.querySelector('[type="submit"]'), err = form.querySelector('.form__err');
      const send = async () => {
        if (!CONFIG.web3formsKey) throw new Error('clé manquante');
        const data = Object.fromEntries(new FormData(form));
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ ...data, access_key: CONFIG.web3formsKey, from_name: data.nom,
            subject: `Portfolio : ${data.sujet || 'nouveau message'}` })
        });
        const out = await res.json();
        if (!out.success) throw new Error(out.message);
      };
      form.addEventListener('submit', async e => {
        e.preventDefault();
        if (busy) return; busy = true;
        err.textContent = '';
        btn.disabled = true; btn.textContent = 'Envoi…';
        try {
          await send();
        } catch (error) {
          console.error(error);
          err.textContent = 'Le message n’a pas été envoyé. Réessayez dans un instant ou contactez-moi par email.';
          busy = false;
          return;
        } finally {
          btn.disabled = false; btn.textContent = 'Envoyer';
        }
        // géométrie : pointe des dents du crâne (bas de l'image) -> plancher du creux de la mâchoire (151,5 / 334 px de l'image)
        const sr = top.getBoundingClientRect(), jr = bot.getBoundingClientRect();
        const u = sr.height / 714;
        box.style.setProperty('--shift', `${sr.bottom + 6 * u - (jr.top + jr.height * 151.5 / 334)}px`);
        box.classList.add('shut');
        await wait(reduce ? 60 : 800);
        box.classList.add('bite');
        await wait(reduce ? 500 : 1500);
        box.classList.remove('bite');
        form.reset();
        box.classList.remove('shut');
        await wait(reduce ? 60 : 1100);
        busy = false;
      });
    }
  };
  modules[page] && modules[page]();

  /* ---------- Reveal (démarre à l'ouverture de la transition) ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))), { threshold: .12 });
  veil.arrive(() => document.querySelectorAll('.reveal').forEach(el => io.observe(el)));

  /* ---------- Craie (canvas) ----------
     Le curseur frotte de la craie : poussière de grains qui s'efface lentement ;
     des gestes (balayages, hachures) apparaissent d'eux-mêmes. */
  const c = $('#ink');
  const x = c.getContext('2d');
  let W, H, segs = [], gest = [];
  const MAXS = 6000;
  function paintBg() {}
  function resize() { W = c.width = innerWidth; H = c.height = innerHeight; }

  function brush(x1, y1, x2, y2, size, dens = 1) {
    const dx = x2 - x1, dy = y2 - y1, l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l, w = size * .9;
    // voile de craie très léger sous le trait
    segs.push({ t: 0, x1, y1, x2, y2, w: w * 1.8, a: .07, life: 1, d: rnd(.006, .01) });
    const steps = Math.max(1, Math.ceil(l / 5)), n = Math.round((3 + w / 3) * dens);
    for (let s = 0; s < steps; s++) {
      const cx = x1 + dx * s / steps, cy = y1 + dy * s / steps;
      for (let k = 0; k < n; k++) {
        const o = (Math.random() + Math.random() + Math.random() - 1.5) * w * 1.3;   // grains concentrés au centre
        const edge = Math.min(1, Math.abs(o) / w);
        if (Math.random() < .18 + edge * .35) continue;                             // le papier accroche : trous
        segs.push({ t: 1, x: cx + nx * o + rnd(-2, 2), y: cy + ny * o + rnd(-2, 2), r: rnd(.8, 2.8) * (1 - edge * .4),
          a: rnd(.25, .75) * (1 - edge * .5), life: 1, d: rnd(.004, .009) });
      }
    }
    if (segs.length > MAXS) segs.splice(0, segs.length - MAXS);
  }
  const gesture = hatch => ({ x: rnd(0, W), y: rnd(0, H), a: rnd(0, 6.283), s: rnd(10, 26), c: rnd(-.06, .06), hatch, len: rnd(50, 130), n: hatch ? Math.round(rnd(6, 12)) : Math.round(rnd(25, 60)), i: 0 });
  const step = g => {
    if (g.hatch) {
      brush(g.x, g.y, g.x + Math.cos(g.a) * g.len, g.y + Math.sin(g.a) * g.len, 2.5);
      g.x += Math.cos(g.a + 1.57) * 10; g.y += Math.sin(g.a + 1.57) * 10;
    } else {
      const nx = g.x + Math.cos(g.a) * 14, ny = g.y + Math.sin(g.a) * 14;
      brush(g.x, g.y, nx, ny, g.s * (1 - g.i / g.n * .7));
      g.x = nx; g.y = ny; g.a += g.c;
    }
    return ++g.i < g.n;
  };

  function frame() {
    x.clearRect(0, 0, W, H);
    x.lineCap = 'round';
    x.fillStyle = x.strokeStyle = `rgb(${ink})`;
    for (let i = segs.length - 1; i >= 0; i--) {
      const s = segs[i];
      s.life -= s.d;
      if (s.life <= 0) { segs.splice(i, 1); continue; }
      x.globalAlpha = s.a * Math.min(1, s.life * 1.6);
      if (s.t) x.fillRect(s.x, s.y, s.r, s.r);
      else { x.lineWidth = s.w; x.beginPath(); x.moveTo(s.x1, s.y1); x.lineTo(s.x2, s.y2); x.stroke(); }
    }
    x.globalAlpha = 1;
    if (!reduce) {
      gest = gest.filter(step);
      if (gest.length < 2 && Math.random() < .012) gest.push(gesture(Math.random() < .4));
    }
    requestAnimationFrame(frame);
  }

  let lx = null, ly = 0, lt = 0;
  addEventListener('pointermove', e => {
    const now = performance.now();
    if (now - lt > 160) lx = null;
    lt = now;
    if (lx === null) { lx = e.clientX; ly = e.clientY; return; }
    const d = Math.hypot(e.clientX - lx, e.clientY - ly);
    if (d > 5) { brush(lx, ly, e.clientX, e.clientY, clamp(14 - d * .12, 4, 12)); lx = e.clientX; ly = e.clientY; }
  }, { passive: true });
  addEventListener('pointerdown', e => brush(e.clientX - 20, e.clientY - 8, e.clientX + 20, e.clientY + 8, 14, 2), { passive: true });
  let ly0 = scrollY;
  addEventListener('scroll', () => {
    if (Math.abs(scrollY - ly0) > 140) { if (!reduce) gest.push(gesture(false)); ly0 = scrollY; }
  }, { passive: true });
  addEventListener('resize', resize);

  resize(); readTheme();
  if (!reduce) for (let i = 0; i < 3; i++) gest.push(gesture(i === 2));
  frame();
})();
