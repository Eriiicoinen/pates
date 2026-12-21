/* Pâtes du Poulailler — application (vanilla JS, sans dépendance) */
(() => {
  'use strict';

  const RECETTES = window.RECETTES || [];
  const { DISQUES, FARINES, MODES_OEUFS, PATES, GUIDE, FAMILLES_DISQUES, REPERES_DISQUES, MONTAGE, DEMONTAGE } = window;
  const familleDe = (k) => Object.entries(FAMILLES_DISQUES).find(([, f]) => f.disques.includes(k));
  const parId = Object.fromEntries(RECETTES.map((r) => [r.id, r]));

  const CATS = {
    classiques: { nom: 'Classiques italiens', court: 'Classiques', ico: '🍝', desc: 'Carbonara, ragù, pesto…' },
    oeufs:      { nom: "L'œuf à l'honneur", court: 'Riches en œufs', ico: '🥚', desc: 'Pour écouler la ponte' },
    famille:    { nom: 'Familial & rapide', court: 'Famille', ico: '🏡', desc: 'Gratins, soupes, enfants' }
  };
  const TAGS = { rapide: 'Rapide', vegetarien: 'Végétarien', enfants: 'Enfants', four: 'Au four', mijote: 'Mijoté', 'prepa-avance': 'Se prépare à l’avance' };
  const ML_PAR_G = 0.86;   // volume d'œuf entier (sans coquille) par gramme d'œuf
  const JAUNE_ML = 17;     // volume moyen d'un jaune
  const DENS_OEUF = 1.035; // g/ml d'œuf battu (l'eau : 1 ml = 1 g)
  const COQUILLE = 0.88;   // part de l'œuf sans coquille
  const FARINE_MIN = 200, FARINE_MAX = 600;

  /* ---------- utilitaires ---------- */
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const store = {
    get(k, d) { try { const v = JSON.parse(localStorage.getItem('pates:' + k)); return v ?? d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem('pates:' + k, JSON.stringify(v)); } catch { /* stockage plein ou désactivé */ } }
  };
  const etat = {
    poidsOeuf: store.get('poidsOeuf', 60),
    favoris: new Set(store.get('favoris', [])),
    panier: store.get('panier', 6),
    farineBle: store.get('farineBle', 'caputo'),
    filtres: { q: '', cat: '', disque: '', tag: '', oeufs: 0 }
  };
  const pluriel = (n, s, p = s + 's') => `${n} ${n > 1 ? p : s}`;
  const fmtQ = (q) => {
    if (q == null) return '';
    if (q >= 100) return String(Math.round(q / 5) * 5);
    if (q >= 10) return String(Math.round(q));
    const r = Math.round(q * 4) / 4;
    const ent = Math.floor(r), frac = r - ent;
    const f = { 0.25: '¼', 0.5: '½', 0.75: '¾' }[frac] || '';
    return (ent ? ent : (f ? '' : '0')) + f;
  };

  /* ---------- calculs pâte ---------- */
  function calculLiquide({ farine, typeFarine = 'ble', mode = 'philips', poids = etat.poidsOeuf, liquide = 0 }) {
    const L = liquide > 0 ? Math.round(liquide) : Math.round(farine * FARINES[typeFarine].ratio);
    const v = Math.max(20, poids * ML_PAR_G);
    let entiers = 0, jaunes = 0, reste = L, surplus = 0;
    if (mode === 'philips') {
      entiers = Math.max(1, Math.round(farine / 250));
      while (entiers > 0 && entiers * v > L) entiers--;
      reste = L - entiers * v;
    } else if (mode === 'riche') {
      entiers = Math.floor(L / v);
      reste = L - entiers * v;
      if (reste >= 0.8 * v) {           // un œuf de plus dépasse à peine : on le met et on laisse le petit reste
        entiers++;
        surplus = Math.round(entiers * v - L);
        reste = 0;
      } else if (reste >= 1.5 * JAUNE_ML) {
        jaunes = Math.floor(reste / JAUNE_ML);
        reste -= jaunes * JAUNE_ML;
      }
    } else { // jaunes
      jaunes = Math.round((L * 0.6) / JAUNE_ML);
      while (jaunes > 0 && L - jaunes * JAUNE_ML < v) jaunes--;   // toujours au moins 1 œuf entier
      reste = L - jaunes * JAUNE_ML;
      entiers = Math.floor(reste / v);
      reste -= entiers * v;
    }
    const eau = Math.round(reste) < 5 ? 0 : Math.round(reste);   // quelques g : simple appoint
    // Conversion balance : la part « œuf » du liquide pèse un peu plus que son volume
    const oeufG = Math.round((L - eau) * DENS_OEUF);
    const cible = oeufG + eau;                                         // poids total à afficher sur la balance
    const oeufsCasses = Math.round(entiers * poids * COQUILLE + jaunes * JAUNE_ML * DENS_OEUF);
    return { L, entiers, jaunes, eau, blancs: jaunes, surplus, total: entiers + jaunes, volOeuf: Math.round(v),
      oeufG, cible, oeufsCasses, gOeuf: Math.round(poids * COQUILLE) };
  }

  /* Avec le poids réel des œufs cassés (g) : eau exacte à ajouter, ou excédent d'œuf à retirer */
  function ajustementReel(L, oeufsG) {
    const eau = Math.round(L - oeufsG / DENS_OEUF);
    if (eau >= 0) return { eau, cible: Math.round(oeufsG) + eau, retirer: 0 };
    const cible = Math.round(L * DENS_OEUF);
    return { eau: 0, cible, retirer: Math.round(oeufsG - cible) };
  }

  /* Farine réellement utilisée : la Caputo remplace la T45 si elle est choisie dans les Réglages */
  function farineDe(pate) {
    if (etat.farineBle === 'caputo') {
      if (pate.farine === 'ble') return 'caputo';
      if (pate.farine === 'mixte') return 'mixteCaputo';
    }
    return pate.farine;
  }
  const noteFarine = (k) => FARINES[k].note ? `<div class="astuce">🌾 ${esc(FARINES[k].note)}</div>` : '';

  function fournees(farine) {
    const f = Math.max(FARINE_MIN, farine);
    if (f <= FARINE_MAX) return [f];
    const k = Math.ceil(f / FARINE_MAX);
    return Array.from({ length: k }, () => Math.round(f / k / 10) * 10);
  }

  function patePour(r, portions = r.portions) {
    const pate = PATES[r.pate] || PATES.classique;
    const brute = Math.round((r.farine * portions) / r.portions / 10) * 10;
    const lots = fournees(brute);
    const calc = lots.map((f) => calculLiquide({ farine: f, typeFarine: farineDe(pate), mode: pate.mode }));
    const somme = (k) => calc.reduce((a, c) => a + c[k], 0);
    return {
      pate, brute, lots, calc,
      entiers: somme('entiers'), jaunes: somme('jaunes'), eau: somme('eau'), blancs: somme('blancs'),
      oeufsPate: somme('total'), tropPeu: brute < FARINE_MIN
    };
  }

  const oeufsGarniture = (r, portions = r.portions) => Math.ceil(((r.oeufsGarniture || 0) * portions) / r.portions);
  const oeufsTotal = (r, portions = r.portions) => patePour(r, portions).oeufsPate + oeufsGarniture(r, portions);

  /* ---------- illustrations ---------- */
  function svgPate(d, taille = 56) {
    const j = '#F2B441', o = '#D68A1E';
    const traits = (w, n, courbe) => Array.from({ length: n }, (_, i) => {
      const x = 14 + i * (36 / (n - 1));
      return courbe
        ? `<path d="M${x} 8 q 8 12 0 24 t 0 24" stroke="${j}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`
        : `<path d="M${x} 8 C ${x + 10} 24, ${x - 10} 40, ${x + 2} 56" stroke="${j}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
    }).join('');
    const formes = {
      capellini: traits(1.4, 9), spaghetti: traits(2.6, 6), spaghettoni: traits(4, 5),
      tagliatelle: traits(5, 4, true), fettuccine: traits(7, 3, true), pappardelle: traits(11, 2, true),
      lasagne: `<path d="M10 18 q5 -4 10 0 t10 0 t10 0 t10 0 v28 q-5 4 -10 0 t-10 0 t-10 0 t-10 0z" fill="${j}" stroke="${o}" stroke-width="1.5"/>`,
      penne: `<g transform="rotate(-30 32 32)"><path d="M14 24 L44 20 L50 40 L20 44z" fill="${j}" stroke="${o}" stroke-width="1.5"/><path d="M22 23 L27 43 M30 22 L35 42 M38 21 L43 41" stroke="${o}" stroke-width="1"/></g>`,
      paccheri: `<ellipse cx="32" cy="20" rx="16" ry="7" fill="${o}"/><path d="M16 20 v24 a16 7 0 0 0 32 0 v-24" fill="${j}" stroke="${o}" stroke-width="1.5"/><ellipse cx="32" cy="20" rx="12" ry="4.5" fill="#B56E12"/>`,
      conchiglie: `<path d="M12 40 C 10 18, 54 14, 52 36 C 46 50, 20 52, 12 40z" fill="${j}" stroke="${o}" stroke-width="1.5"/><path d="M18 40 C 24 28, 32 24, 46 30 M20 44 C 28 36, 36 34, 48 36 M16 34 C 22 24, 30 20, 42 22" stroke="${o}" stroke-width="1.2" fill="none"/>`
    };
    return `<svg viewBox="0 0 64 64" width="${taille}" height="${taille}" aria-hidden="true">${formes[d] || formes.spaghetti}</svg>`;
  }
  /* Schéma de la face d'un disque : la forme des trous permet de le reconnaître */
  function svgDisque(d, taille = 120) {
    const t = '#2B2118';
    const dansDisque = (x, y, m) => (x - 50) ** 2 + (y - 50) ** 2 <= (34 - m) ** 2;
    const grille = (pas, f, m = 0) => {
      let out = '';
      for (let y = 50 - Math.floor(34 / pas) * pas; y <= 84; y += pas)
        for (let x = 50 - Math.floor(34 / pas) * pas; x <= 84; x += pas)
          if (dansDisque(x, y, m)) out += f(x, y);
      return out;
    };
    const rond = (r, pas) => grille(pas, (x, y) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${t}"/>`, r);
    const fentes = (l, pasY, pasX) => {
      let out = '';
      for (let y = 50 - Math.floor(28 / pasY) * pasY; y <= 78; y += pasY)
        for (let x = 50 - Math.floor(30 / pasX) * pasX; x <= 80; x += pasX)
          if (dansDisque(x - l / 2, y, 2) && dansDisque(x + l / 2, y, 2)) out += `<rect x="${x - l / 2}" y="${y - 1}" width="${l}" height="2" rx="1" fill="${t}"/>`;
      return out;
    };
    const anneaux = (R, r, pos) => pos.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${R}" fill="${t}"/><circle cx="${x}" cy="${y}" r="${r}" fill="#A9B1B8"/>`).join('');
    const formes = {
      capellini: rond(1, 4), spaghetti: rond(1.6, 6.5), spaghettoni: rond(2.6, 9.5),
      tagliatelle: fentes(7, 7, 10), fettuccine: fentes(11, 8, 14), pappardelle: fentes(22, 10, 26),
      lasagne: '<rect x="20" y="48" width="60" height="4" rx="1.5" fill="#2B2118"/>',
      penne: anneaux(5, 2.8, [[38, 38], [62, 38], [38, 62], [62, 62], [50, 50]]),
      paccheri: anneaux(10, 7, [[50, 36], [38, 60], [62, 60]]),
      conchiglie: [[38, 38], [62, 38], [38, 62], [62, 62]].map(([x, y]) => `<path d="M${x - 6} ${y - 4} A 8 8 0 0 0 ${x + 6} ${y - 4}" stroke="${t}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`).join('')
    };
    return `<svg viewBox="0 0 100 100" width="${taille}" height="${taille}" role="img" aria-label="Schéma du disque ${esc(DISQUES[d]?.nom || '')}">
      <circle cx="50" cy="50" r="46" fill="#A9B1B8" stroke="#7E8790" stroke-width="2"/>
      <circle cx="50" cy="50" r="36" fill="none" stroke="#8E979F" stroke-width="1" stroke-dasharray="2 2"/>
      ${formes[d] || ''}</svg>`;
  }

  const svgOeuf = (type = 'entier') => type === 'jaune'
    ? '<svg viewBox="0 0 30 36" aria-hidden="true"><circle cx="15" cy="20" r="9" fill="#F2A93B" stroke="#D68A1E" stroke-width="1.5"/></svg>'
    : '<svg viewBox="0 0 30 36" aria-hidden="true"><path d="M15 2C8 2 3 14 3 22a12 12 0 0 0 24 0C27 14 22 2 15 2z" fill="#F7EBD6" stroke="#C9A97A" stroke-width="1.5"/></svg>';

  /* ---------- composants ---------- */
  const carteRecette = (r) => `
    <a class="recette-carte" href="#/r/${esc(r.id)}">
      <div class="vignette">${svgPate(r.disques[0])}</div>
      <div>
        <h3>${esc(r.titre)}</h3>
        <p>${esc(r.resume)}</p>
        <div class="meta">
          <span>⏱ ${r.temps.prep + r.temps.cuisson} min</span>
          <span>🥚 ${oeufsTotal(r)}</span>
          <span>${esc(DISQUES[r.disques[0]]?.nom || '')}</span>
          ${etat.favoris.has(r.id) ? '<span aria-label="favori">♥</span>' : ''}
        </div>
      </div>
    </a>`;

  const stepper = (id, val, label) => `
    <div class="stepper" role="group" aria-label="${esc(label)}">
      <button type="button" data-step="${id}" data-d="-1" aria-label="Moins">−</button>
      <output id="${id}">${val}</output>
      <button type="button" data-step="${id}" data-d="1" aria-label="Plus">+</button>
    </div>`;

  function blocDosage(c) {
    const oeufs = svgOeuf().repeat(c.entiers) + svgOeuf('jaune').repeat(c.jaunes);
    const parts = [];
    if (c.entiers) parts.push(pluriel(c.entiers, 'œuf entier', 'œufs entiers'));
    if (c.jaunes) parts.push(pluriel(c.jaunes, 'jaune'));
    return `
      <div class="oeufs-visuel" aria-hidden="true">${oeufs}</div>
      <div class="dosage">
        <div><strong>${c.entiers}${c.jaunes ? ` + ${c.jaunes}j` : ''}</strong><span>œufs${c.jaunes ? ' + jaunes' : ''}</span></div>
        <div><strong>${c.eau ? `≈ ${c.eau}` : '0'}</strong><span>g d'eau</span></div>
        <div><strong>${c.cible}</strong><span>g sur la balance</span></div>
      </div>
      <ol class="balance">
        <li>Posez un bol sur la balance et faites la <b>tare</b> (0 g).</li>
        <li>Cassez ${parts.join(' et ') || 'aucun œuf'} dans le bol${c.oeufsCasses ? ` (≈ ${c.oeufsCasses} g)` : ''}.</li>
        <li>${c.eau || c.oeufsCasses < c.cible ? `Ajoutez de l'eau jusqu'à afficher <b>${c.cible} g</b>.` : `Fouettez, puis retirez de l'œuf battu jusqu'à afficher <b>${c.cible} g</b> s'il y en a trop.`}</li>
        <li>Fouettez longuement, jusqu'à ce que le mélange soit bien homogène.</li>
      </ol>
      <p class="petit doux">Les œufs varient : si le poids dépasse déjà ${c.cible} g avant d'ajouter l'eau, fouettez et retirez l'excédent d'œuf battu.
      ${c.blancs ? `<br>Il vous restera ${pluriel(c.blancs, 'blanc')} à garder pour une autre préparation.` : ''}</p>`;
  }
  /* ---------- vues ---------- */
  function vueAccueil() {
    const n = etat.panier;
    const possibles = RECETTES.map((r) => ({ r, o: oeufsTotal(r) })).filter((x) => x.o <= n).sort((a, b) => b.o - a.o);
    const jour = RECETTES[Math.floor(Date.now() / 864e5) % RECETTES.length];
    const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) && !navigator.standalone;
    return {
      titre: 'Pâtes du Poulailler',
      html: `
      <section class="hero">
        <h2>Les œufs du poulailler, en pâtes fraîches</h2>
        <p>${RECETTES.length} recettes testées pour votre Philips série 7000, avec le dosage exact d'œufs.</p>
        <div class="compteur">
          <label for="panier">Œufs dans le panier</label>
          ${stepper('panier', n, "Nombre d'œufs disponibles")}
        </div>
        <svg class="oeuf-deco" viewBox="0 0 100 120" aria-hidden="true"><path d="M50 6C28 6 10 46 10 72a40 40 0 0 0 80 0C90 46 72 6 50 6z" fill="#FFF6E5" opacity=".35"/></svg>
      </section>

      <h2 class="section-titre">Avec ${pluriel(n, 'œuf')}, vous pouvez faire… <a href="#/recettes?oeufs=${n}">Tout voir</a></h2>
      <div class="liste">${possibles.slice(0, 4).map((x) => carteRecette(x.r)).join('') || `<p class="vide">Il faut au moins ${Math.min(...RECETTES.map(oeufsTotal))} œufs pour une recette. Encore un peu de patience du côté des poules !</p>`}</div>

      <h2 class="section-titre">Chapitres</h2>
      <div class="categories">
        ${Object.entries(CATS).map(([k, c]) => `
          <a class="categorie" href="#/recettes?cat=${k}"><span class="ico">${c.ico}</span><strong>${c.court}</strong><span>${RECETTES.filter((r) => r.categorie === k).length} recettes</span></a>`).join('')}
      </div>

      <h2 class="section-titre">Idée du jour</h2>
      <div class="liste">${carteRecette(jour)}</div>

      <h2 class="section-titre">Bien démarrer</h2>
      <div class="pile">
        <a class="carte" href="#/calcul" style="display:block;text-decoration:none;color:inherit">
          <strong>🥚 Calculateur d'œufs</strong><br><span class="doux petit">Sans verre doseur : tout se dose à la balance. L'app vous dit combien d'œufs casser et jusqu'à quel poids ajouter de l'eau.</span>
        </a>
        <a class="carte" href="#/machine?s=poules" style="display:block;text-decoration:none;color:inherit">
          <strong>🐔 Les œufs de vos poules</strong><br><span class="doux petit">Fraîcheur, pesée, jaunes bien orange, surplus de printemps.</span>
        </a>
        <a class="carte" href="#/reglages" style="display:block;text-decoration:none;color:inherit">
          <strong>⚙️ Vos œufs pèsent ${etat.poidsOeuf} g en moyenne</strong><br><span class="doux petit">Modifier ce poids pour des dosages justes.</span>
        </a>
        ${ios ? '<div class="alerte">📱 <b>Installer sur iPhone :</b> touchez le bouton Partager de Safari, puis « Sur l’écran d’accueil ».</div>' : ''}
      </div>`,
      apres() {
        $$('[data-step="panier"]').forEach((b) => b.addEventListener('click', () => {
          etat.panier = Math.min(30, Math.max(1, etat.panier + Number(b.dataset.d)));
          store.set('panier', etat.panier);
          rendre();
        }));
      }
    };
  }

  function vueRecettes(params) {
    const f = etat.filtres;
    if (params.has('cat') || params.has('disque') || params.has('oeufs') || params.has('tag')) {
      Object.assign(f, { q: '', cat: params.get('cat') || '', disque: params.get('disque') || '', tag: params.get('tag') || '', oeufs: Number(params.get('oeufs')) || 0 });
    }
    const chip = (type, val, label) => `<button class="filtre" data-f="${type}" data-v="${esc(val)}" aria-pressed="${f[type] === val}">${esc(label)}</button>`;
    return {
      titre: f.cat ? CATS[f.cat].nom : 'Recettes',
      html: `
        <input class="recherche" type="search" id="q" placeholder="Rechercher : carbonara, champignons…" value="${esc(f.q)}" aria-label="Rechercher une recette">
        <div class="filtres">${chip('cat', '', 'Toutes')}${Object.entries(CATS).map(([k, c]) => chip('cat', k, c.court)).join('')}</div>
        <div class="filtres">${chip('disque', '', 'Tous disques')}${Object.entries(DISQUES).map(([k, d]) => chip('disque', k, d.nom)).join('')}</div>
        <div class="filtres">${chip('tag', '', 'Tout')}${Object.entries(TAGS).map(([k, t]) => chip('tag', k, t)).join('')}
          ${f.oeufs ? `<button class="filtre" data-f="oeufs" data-v="0" aria-pressed="true">≤ ${f.oeufs} œufs ✕</button>` : ''}</div>
        <p class="doux petit" id="compte"></p>
        <div class="liste" id="liste"></div>`,
      apres() {
        const majListe = () => {
          const q = f.q.trim().toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '');
          const res = RECETTES.filter((r) => {
            if (f.cat && r.categorie !== f.cat) return false;
            if (f.disque && !r.disques.includes(f.disque)) return false;
            if (f.tag && !(r.tags || []).includes(f.tag)) return false;
            if (f.oeufs && oeufsTotal(r) > f.oeufs) return false;
            if (q) {
              const txt = [r.titre, r.resume, ...r.ingredients.map((i) => i.n)].join(' ').toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '');
              return q.split(/\s+/).every((m) => txt.includes(m));
            }
            return true;
          });
          $('#compte').textContent = pluriel(res.length, 'recette');
          $('#liste').innerHTML = res.map(carteRecette).join('') || '<p class="vide">Aucune recette ne correspond. Essayez d’autres filtres.</p>';
        };
        $('#q').addEventListener('input', (e) => { f.q = e.target.value; majListe(); });
        $$('.filtre').forEach((b) => b.addEventListener('click', () => {
          const t = b.dataset.f;
          f[t] = t === 'oeufs' ? 0 : b.dataset.v;
          if (location.hash.includes('?')) history.replaceState(null, '', '#/recettes');
          rendre();
        }));
        majListe();
      }
    };
  }

  let wakeLock = null;
  async function ecranAllume(actif) {
    try {
      if (actif && 'wakeLock' in navigator) wakeLock = await navigator.wakeLock.request('screen');
      else if (wakeLock) { await wakeLock.release(); wakeLock = null; }
    } catch { wakeLock = null; }
    return !!wakeLock;
  }

  function vueRecette(id) {
    const r = parId[id];
    if (!r) return { titre: 'Introuvable', html: '<p class="vide">Cette recette n’existe pas.</p>' };
    let portions = r.portions;
    const faites = new Set();
    const rendu = () => {
      const p = patePour(r, portions);
      const ratio = portions / r.portions;
      const garn = oeufsGarniture(r, portions);
      return `
        <section class="r-entete">
          <div class="puces"><span class="puce">${CATS[r.categorie].ico} ${CATS[r.categorie].court}</span>${(r.tags || []).map((t) => `<span class="puce verte">${esc(TAGS[t] || t)}</span>`).join('')}</div>
          <h2 style="margin-top:10px">${esc(r.titre)}</h2>
          <p>${esc(r.resume)}</p>
        </section>
        <div class="chiffres">
          <div><strong>${r.temps.prep}′</strong><span>Prépa</span></div>
          <div><strong>${r.temps.cuisson}′</strong><span>Cuisson</span></div>
          <div><strong>${p.oeufsPate + garn}</strong><span>Œufs</span></div>
          <div><strong>${'●'.repeat(r.difficulte)}${'○'.repeat(3 - r.difficulte)}</strong><span>Niveau</span></div>
        </div>
        <div class="carte portions" style="margin-top:16px">
          <strong>Portions</strong>${stepper('portions', portions, 'Nombre de portions')}
        </div>

        <h2 class="section-titre">1. Les pâtes fraîches</h2>
        <div class="carte pate-carte" style="border-left-color:${p.pate.couleur}">
          <h3><a href="#/pate/${esc(r.pate)}">${esc(p.pate.nom)}</a></h3>
          <div class="puces" style="margin:6px 0">
            ${r.disques.map((d, i) => `<a class="puce ${i ? 'contour' : ''}" style="text-decoration:none" href="#/disque/${d}">${i ? '' : '★ '}Disque ${esc(DISQUES[d].nom)}</a>`).join('')}
          </div>
          <a class="disque-lien" href="#/disque/${r.disques[0]}">${svgDisque(r.disques[0], 56)}<span><b>Trouver et monter le disque ${esc(DISQUES[r.disques[0]].nom)}</b><br><span class="petit doux">${esc(REPERES_DISQUES[r.disques[0]])}</span></span></a>
          <p class="petit doux">${esc(FARINES[farineDe(p.pate)].nom)} · programme « Pâtes aux œufs » · cuisson ${esc(DISQUES[r.disques[0]].cuisson)}</p>
          ${p.lots.map((f, i) => `
            ${p.lots.length > 1 ? `<h4 style="margin:14px 0 0">Fournée ${i + 1}</h4>` : ''}
            <p style="margin:10px 0 0"><b>${f} g</b> de farine dans la cuve</p>
            ${blocDosage(p.calc[i])}`).join('')}
          ${p.tropPeu ? `<div class="alerte">La machine demande au moins 200 g de farine. Faites 200 g et congelez le surplus (voir Conservation).</div>` : ''}
          ${p.lots.length > 1 ? `<div class="alerte">Au-delà de 600 g, faites ${p.lots.length} fournées et laissez la machine reposer si vous dépassez 45 min d'utilisation.</div>` : ''}
          <p class="petit doux">Si la machine affiche un autre liquide que ${p.calc[0].L} ml, ou pour doser l'eau au gramme près d'après vos œufs, ouvrez le <a href="#/calcul?f=${p.lots[0]}&t=${farineDe(p.pate)}&m=${p.pate.mode}">calculateur</a>.</p>
          ${noteFarine(farineDe(p.pate))}
        </div>

        <h2 class="section-titre">2. Ingrédients</h2>
        <div class="carte">
          <ul class="ingredients">
            ${r.ingredients.map((i) => `<li><span class="q">${i.q == null ? '—' : `${fmtQ(i.q * ratio)} ${esc(i.u)}`}</span><span>${esc(i.n)}</span></li>`).join('')}
          </ul>
        </div>

        <h2 class="section-titre">3. Préparation</h2>
        <ol class="etapes">${r.etapes.map((e, i) => `<li data-i="${i}" class="${faites.has(i) ? 'fait' : ''}">${esc(e)}</li>`).join('')}</ol>
        <p class="doux petit">Touchez une étape pour la cocher.</p>

        ${(r.astuces || []).length ? `<h2 class="section-titre">Astuces</h2>${r.astuces.map((a) => `<div class="astuce">💡 ${esc(a)}</div>`).join('')}` : ''}

        <div class="actions-r" style="margin-top:24px">
          <button class="btn second coeur" id="fav" aria-pressed="${etat.favoris.has(r.id)}">${etat.favoris.has(r.id) ? '♥ En favori' : '♡ Ajouter aux favoris'}</button>
          <button class="btn second" id="wake" aria-pressed="${!!wakeLock}">${wakeLock ? '☀️ Écran maintenu allumé' : '☀️ Garder l’écran allumé'}</button>
          ${navigator.share ? '<button class="btn second" id="share">↗ Partager</button>' : ''}
        </div>`;
    };
    const lier = () => {
      $$('[data-step="portions"]').forEach((b) => b.addEventListener('click', () => {
        portions = Math.min(24, Math.max(1, portions + Number(b.dataset.d)));
        maj();
      }));
      $$('.etapes li').forEach((li) => li.addEventListener('click', () => {
        const i = Number(li.dataset.i);
        faites.has(i) ? faites.delete(i) : faites.add(i);
        li.classList.toggle('fait');
      }));
      $('#fav').addEventListener('click', () => {
        etat.favoris.has(r.id) ? etat.favoris.delete(r.id) : etat.favoris.add(r.id);
        store.set('favoris', [...etat.favoris]);
        maj();
      });
      $('#wake').addEventListener('click', async () => { await ecranAllume(!wakeLock); maj(); });
      $('#share')?.addEventListener('click', () => navigator.share({ title: r.titre, text: r.resume, url: location.href }).catch(() => {}));
    };
    const maj = () => { const y = scrollY; $('#app').innerHTML = rendu(); lier(); scrollTo(0, y); };
    return { titre: r.titre, retour: true, html: rendu(), apres: lier };
  }

  function vueCalcul(params) {
    const c = {
      farine: Number(params.get('f')) || store.get('calc:farine', 500),
      type: params.get('t') || store.get('calc:type', etat.farineBle),
      mode: params.get('m') || store.get('calc:mode', 'riche'),
      liquide: Number(params.get('l')) || 0,
      reel: 0
    };
    return {
      titre: "Calculateur d'œufs",
      html: `
        <div class="carte">
          <div class="champ">
            <label for="farine">Farine dans la cuve : <span id="farineVal">${c.farine}</span> g</label>
            <input type="range" id="farine" min="${FARINE_MIN}" max="${FARINE_MAX}" step="10" value="${c.farine}">
            <small>Entre 200 et 600 g, soit environ ${Math.round(c.farine / 100)} portions en plat principal.</small>
          </div>
          <div class="champ">
            <label for="type">Type de farine</label>
            <select id="type">${Object.entries(FARINES).map(([k, f]) => `<option value="${k}" ${k === c.type ? 'selected' : ''}>${esc(f.nom)}</option>`).join('')}</select>
          </div>
          <div class="champ">
            <label>Façon</label>
            <div class="seg" role="group">${Object.entries(MODES_OEUFS).map(([k, m]) => `<button type="button" data-mode="${k}" aria-pressed="${k === c.mode}">${esc(m.nom)}</button>`).join('')}</div>
            <small id="modeDetail">${esc(MODES_OEUFS[c.mode].detail)}</small>
          </div>
          <div class="champ">
            <label for="liquide">Liquide affiché par la machine (facultatif)</label>
            <input type="number" id="liquide" inputmode="numeric" min="50" max="300" placeholder="ex : 190" value="${c.liquide || ''}">
            <small>Après la pesée, la machine affiche le liquide total en ml. Si vous le renseignez, il remplace l’estimation.</small>
          </div>
          <div class="champ">
            <label for="poids">Poids moyen de vos œufs, avec coquille (g)</label>
            <input type="number" id="poids" inputmode="numeric" min="30" max="90" value="${etat.poidsOeuf}">
            <small id="volInfo"></small>
          </div>
        </div>
        <h2 class="section-titre">Sur la balance</h2>
        <div class="carte resultat" id="res" aria-live="polite"></div>

        <h2 class="section-titre">Mesure exacte</h2>
        <div class="carte">
          <div class="champ" style="margin-bottom:0">
            <label for="reel">Poids de vos œufs cassés dans le bol (g)</label>
            <input type="number" id="reel" inputmode="numeric" min="10" max="600" placeholder="lu sur la balance après la tare">
            <small>Cassez vos œufs dans le bol taré, puis entrez le poids affiché : l’app calcule l’eau au gramme près.</small>
          </div>
          <div id="exact" aria-live="polite"></div>
        </div>`,
      apres() {
        const maj = () => {
          const res = calculLiquide({ farine: c.farine, typeFarine: c.type, mode: c.mode, liquide: c.liquide });
          $('#res').innerHTML = blocDosage(res) + `<p class="petit doux">Repères : la machine compte en ml ; pour l’eau, 1 ml = 1 g, et l’œuf battu est un peu plus dense (≈ 1,035 g/ml), ce que l’app prend en compte. Si la pâte reste poudreuse dans la cuve, ajoutez 5 à 10 g d’eau.</p>`;
          $('#volInfo').textContent = `Un œuf de ${etat.poidsOeuf} g pèse environ ${res.gOeuf} g sans coquille.`;
          if (c.reel > 0) {
            const a = ajustementReel(res.L, c.reel);
            $('#exact').innerHTML = a.retirer
              ? `<div class="alerte">Il y a trop d’œuf, d’environ ${a.retirer} g. Fouettez, puis retirez de l’œuf battu jusqu’à afficher <b>${a.cible} g</b>, sans ajouter d’eau.</div>`
              : `<div class="dosage" style="grid-template-columns:1fr 1fr"><div><strong>+ ${a.eau}</strong><span>g d'eau</span></div><div><strong>${a.cible}</strong><span>g à afficher</span></div></div>
                 <p class="petit">Ajoutez de l’eau jusqu’à ce que la balance affiche <b>${a.cible} g</b>, puis fouettez bien.</p>`;
          } else $('#exact').innerHTML = '';
          store.set('calc:farine', c.farine); store.set('calc:type', c.type); store.set('calc:mode', c.mode);
        };
        $('#farine').addEventListener('input', (e) => { c.farine = Number(e.target.value); $('#farineVal').textContent = c.farine; maj(); });
        $('#type').addEventListener('change', (e) => { c.type = e.target.value; maj(); });
        $('#liquide').addEventListener('input', (e) => { c.liquide = Number(e.target.value) || 0; maj(); });
        $('#reel').addEventListener('input', (e) => { c.reel = Number(e.target.value) || 0; maj(); });
        $('#poids').addEventListener('input', (e) => {
          const v = Number(e.target.value);
          if (v >= 30 && v <= 90) { etat.poidsOeuf = v; store.set('poidsOeuf', v); maj(); }
        });
        $$('[data-mode]').forEach((b) => b.addEventListener('click', () => {
          c.mode = b.dataset.mode;
          $$('[data-mode]').forEach((x) => x.setAttribute('aria-pressed', x === b));
          $('#modeDetail').textContent = MODES_OEUFS[c.mode].detail;
          maj();
        }));
        maj();
      }
    };
  }

  function vueMachine(params) {
    const s = params.get('s') || 'guide';
    const onglets = { guide: 'Pas à pas', disques: 'Disques', pates: 'Pâtes de base', depannage: 'Dépannage', conservation: 'Conservation', poules: 'Nos poules' };
    let corps = '';
    if (s === 'guide') {
      corps = `<div class="carte"><ol class="timeline">${GUIDE.etapes.map((e, i) => `<li data-n="${i + 1}"><strong>${esc(e.t)}</strong><span class="doux">${esc(e.d)}</span></li>`).join('')}</ol></div>
        <div class="alerte" style="margin-top:16px">La règle d’or : <b>200 à 600 g de farine</b>, et un liquide (œufs + eau) pesé à la balance au poids indiqué par l’app, jamais plus.</div>`;
    } else if (s === 'disques') {
      corps = `<p class="doux petit">Les 10 disques du HR2665/96. Pour en reconnaître un, regardez d’abord la forme de ses trous, puis comparez-le à ses voisins de la même famille. Touchez un disque pour savoir comment le monter.</p>
        ${Object.values(FAMILLES_DISQUES).map((f) => `
          <h2 class="section-titre">${f.ico} ${esc(f.nom)}</h2>
          <p class="doux petit" style="margin-top:-4px">${esc(f.d)}</p>
          <div class="disques">${f.disques.map((k) => `
            <a class="disque" href="#/disque/${k}">${svgDisque(k, 84)}<br><strong>${esc(DISQUES[k].nom)}</strong><div class="doux petit">${esc(REPERES_DISQUES[k])}</div>
            <span class="puce">⏱ ${esc(DISQUES[k].cuisson)}</span></a>`).join('')}</div>`).join('')}
        <div class="astuce" style="margin-top:16px">💡 Une fois vos disques identifiés, notez leur nom au marqueur sur la boîte de rangement, ou rangez-les toujours dans le même ordre : vous ne chercherez plus.</div>
        <p class="petit doux">Les dessins sont des schémas : ils montrent la forme des trous, pas leur nombre exact.</p>`;
    } else if (s === 'pates') {
      corps = `<div class="pile">${Object.entries(PATES).map(([k, p]) => `
        <a class="carte pate-carte" href="#/pate/${k}" style="display:block;text-decoration:none;color:inherit;border-left-color:${p.couleur}">
          <h3>${esc(p.nom)}</h3><p class="doux petit" style="margin:4px 0 8px">${esc(p.resume)}</p>
          <div class="puces">${p.pourQuoi.map((d) => `<span class="puce contour">${esc(DISQUES[d].nom)}</span>`).join('')}</div></a>`).join('')}</div>`;
    } else if (s === 'depannage') {
      corps = `<div class="pile">${GUIDE.depannage.map((d) => `<details class="carte"><summary>${esc(d.p)}</summary><div class="contenu">${esc(d.s)}</div></details>`).join('')}</div>`;
    } else {
      const liste = s === 'poules' ? GUIDE.poules : GUIDE.conservation;
      corps = `<div class="pile">${liste.map((d) => `<div class="carte"><strong>${esc(d.t)}</strong><p class="doux" style="margin:6px 0 0">${esc(d.d)}</p></div>`).join('')}</div>`;
    }
    return {
      titre: 'Machine & guide',
      html: `<div class="sous-onglets filtres">${Object.entries(onglets).map(([k, t]) => `<a class="filtre" href="#/machine?s=${k}" aria-pressed="${k === s}" style="text-decoration:none">${t}</a>`).join('')}</div>${corps}`
    };
  }

  function vuePate(id) {
    const p = PATES[id];
    if (!p) return { titre: 'Introuvable', html: '<p class="vide">Pâte inconnue.</p>' };
    const fk = farineDe(p);
    const exemples = [300, 400, 500, 600].map((f) => ({ f, c: calculLiquide({ farine: f, typeFarine: fk, mode: p.mode }) }));
    const liees = RECETTES.filter((r) => r.pate === id);
    return {
      titre: p.nom, retour: true,
      html: `
        <div class="carte pate-carte" style="border-left-color:${p.couleur}">
          <h3>${esc(p.nom)}</h3>
          <p class="doux">${esc(p.resume)}</p>
          <p class="petit"><b>Farine :</b> ${esc(FARINES[fk].nom)}<br><b>Œufs :</b> ${esc(MODES_OEUFS[p.mode].detail)}</p>
          <div class="puces">${p.pourQuoi.map((d) => `<a class="puce" style="text-decoration:none" href="#/disque/${d}">${esc(DISQUES[d].nom)}</a>`).join('')}</div>
        </div>
        <h2 class="section-titre">Dosages (œufs de ${etat.poidsOeuf} g)</h2>
        <div class="carte">
          <ul class="ingredients">${exemples.map(({ f, c }) => `<li><span class="q">${f} g</span><span>${pluriel(c.entiers, 'œuf')}${c.jaunes ? ` + ${pluriel(c.jaunes, 'jaune')}` : ''} + ≈ ${c.eau} g d’eau → <b>${c.cible} g</b> sur la balance</span></li>`).join('')}</ul>
          <a class="btn" style="margin-top:12px;width:100%" href="#/calcul?t=${fk}&m=${p.mode}">Calculer une autre quantité</a>
        </div>
        ${noteFarine(fk)}
        <h2 class="section-titre">Conseils</h2>
        ${p.notes.map((n) => `<div class="astuce">💡 ${esc(n)}</div>`).join('')}
        <h2 class="section-titre">Recettes avec cette pâte</h2>
        <div class="liste">${liees.map(carteRecette).join('')}</div>`
    };
  }

  function vueDisque(k) {
    const d = DISQUES[k];
    if (!d) return { titre: 'Introuvable', html: '<p class="vide">Disque inconnu.</p>' };
    const [, fam] = familleDe(k);
    const voisins = fam.disques.filter((x) => x !== k);
    const pates = Object.entries(PATES).filter(([, p]) => p.pourQuoi.includes(k));
    const liees = RECETTES.filter((r) => r.disques.includes(k));
    return {
      titre: `Disque ${d.nom}`, retour: true,
      html: `
        <div class="carte" style="text-align:center">
          ${svgDisque(k, 180)}
          <h2 style="margin-top:8px">${esc(d.nom)}</h2>
          <p class="doux" style="margin:2px 0 8px">${esc(d.alias)} · cuisson ${esc(d.cuisson)}</p>
        </div>

        <h2 class="section-titre">1. Le reconnaître</h2>
        <div class="carte">
          <p style="margin-top:0"><b>${fam.ico} ${esc(fam.nom)}.</b> ${esc(REPERES_DISQUES[k])}</p>
          ${voisins.length ? `<p class="petit doux">Attention à ne pas le confondre avec :</p>
          <div class="disques">${voisins.map((v) => `<a class="disque" href="#/disque/${v}">${svgDisque(v, 64)}<br><strong>${esc(DISQUES[v].nom)}</strong><div class="doux petit">${esc(REPERES_DISQUES[v])}</div></a>`).join('')}</div>` : ''}
        </div>

        <h2 class="section-titre">2. Le monter</h2>
        <div class="carte"><ol class="timeline">${MONTAGE.map((e, i) => `<li data-n="${i + 1}"><span>${esc(e)}</span></li>`).join('')}</ol></div>
        ${['penne', 'paccheri', 'conchiglie'].includes(k) ? '<div class="astuce">✂️ Coupez les pâtes au ras du disque avec le coupe-pâtes, à la longueur voulue (en biais pour les penne).</div>' : ''}
        <p class="petit doux">${esc(DEMONTAGE)}</p>

        <h2 class="section-titre">3. Avec quelle pâte</h2>
        <div class="carte"><p style="margin:0">${esc(d.usage)}.</p>
          ${pates.length ? `<div class="puces" style="margin-top:10px">${pates.map(([id, p]) => `<a class="puce" style="text-decoration:none" href="#/pate/${id}">${esc(p.nom)}</a>`).join('')}</div>` : ''}
        </div>

        ${liees.length ? `<h2 class="section-titre">Recettes avec ce disque</h2><div class="liste">${liees.map(carteRecette).join('')}</div>` : ''}`
    };
  }

  function vueFavoris() {
    const favs = RECETTES.filter((r) => etat.favoris.has(r.id));
    return {
      titre: 'Mes favoris',
      html: favs.length
        ? `<div class="liste">${favs.map(carteRecette).join('')}</div>`
        : '<div class="vide"><p style="font-size:2.5rem;margin:0">♡</p><p>Aucun favori pour l’instant.<br>Touchez « Ajouter aux favoris » sur une recette.</p><a class="btn" href="#/recettes">Parcourir les recettes</a></div>'
    };
  }

  function vueReglages() {
    return {
      titre: 'Réglages', retour: true,
      html: `
        <div class="carte">
          <div class="champ">
            <label for="poidsR">Poids moyen de vos œufs (g)</label>
            <input type="number" id="poidsR" inputmode="numeric" min="30" max="90" value="${etat.poidsOeuf}">
            <small>Pesez 4 ou 5 œufs ensemble sur une balance et divisez par le nombre d’œufs. Repères : poule naine 35–45 g, œuf moyen 53–63 g, gros œuf 63–73 g.</small>
          </div>
          <div class="champ">
            <label for="farineR">Ma farine de blé tendre</label>
            <select id="farineR">${['caputo', 'ble'].map((k) => `<option value="${k}" ${k === etat.farineBle ? 'selected' : ''}>${esc(FARINES[k].nom)}</option>`).join('')}</select>
            <small>Les pâtes classique, riche, aux jaunes et mixte utilisent cette farine, et leurs dosages s’adaptent. La semoule ne change pas.</small>
          </div>
          <p class="petit doux" id="ok"></p>
        </div>
        <div class="carte" style="margin-top:16px">
          <strong>À propos</strong>
          <p class="petit doux">Les dosages viennent du tableau officiel Philips HR2665 : 95 ml de liquide pour 250 g de farine de blé, 110 ml pour la semoule. Pour la Caputo « Pasta fresca e gnocchi », plus forte, l'app part de 100 ml pour 250 g : c'est une estimation, à ajuster de ± 5 g selon la texture. Ils sont convertis en grammes pour se doser à la balance, sans le verre doseur. L'app fonctionne hors ligne une fois installée. Vos favoris et réglages restent sur ce téléphone.</p>
        </div>`,
      apres() {
        $('#poidsR').addEventListener('input', (e) => {
          const v = Number(e.target.value);
          if (v >= 30 && v <= 90) { etat.poidsOeuf = v; store.set('poidsOeuf', v); $('#ok').textContent = `Enregistré : ${v} g, soit environ ${Math.round(v * COQUILLE)} g d’œuf sans coquille.`; }
        });
        $('#farineR').addEventListener('change', (e) => {
          etat.farineBle = e.target.value; store.set('farineBle', etat.farineBle); store.set('calc:type', etat.farineBle);
          $('#ok').textContent = `Enregistré : ${FARINES[etat.farineBle].nom}.`;
        });
      }
    };
  }

  /* ---------- routeur ---------- */
  function rendre() {
    const [chemin, qs] = location.hash.replace(/^#\/?/, '').split('?');
    const params = new URLSearchParams(qs || '');
    const [racine, arg] = chemin.split('/');
    const vues = {
      '': vueAccueil, recettes: () => vueRecettes(params), r: () => vueRecette(decodeURIComponent(arg || '')),
      calcul: () => vueCalcul(params), machine: () => vueMachine(params), pate: () => vuePate(arg), disque: () => vueDisque(arg),
      favoris: vueFavoris, reglages: vueReglages
    };
    const v = (vues[racine] || vueAccueil)();
    const app = $('#app');
    app.innerHTML = v.html;
    $('#titre').textContent = v.titre;
    document.title = racine ? `${v.titre} · Pâtes du Poulailler` : 'Pâtes du Poulailler';
    $('#back').hidden = !v.retour;
    const onglet = { '': 'accueil', recettes: 'recettes', r: 'recettes', calcul: 'calcul', machine: 'machine', pate: 'machine', disque: 'machine', favoris: 'favoris', reglages: 'accueil' }[racine] || 'accueil';
    $$('.tabbar a').forEach((a) => a.classList.toggle('actif', a.dataset.tab === onglet));
    v.apres?.();
  }

  let derniereRoute = '';
  window.addEventListener('hashchange', () => {
    const route = location.hash.split('?')[0];
    rendre();
    if (route !== derniereRoute) scrollTo(0, 0);
    derniereRoute = route;
  });
  $('#back').addEventListener('click', () => (history.length > 1 ? history.back() : (location.hash = '#/recettes')));
  document.addEventListener('visibilitychange', () => { if (wakeLock && document.visibilityState === 'visible') ecranAllume(true); });

  /* Installation */
  let invite = null;
  window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); invite = e; $('#install').hidden = false; });
  $('#install').addEventListener('click', async () => { if (!invite) return; invite.prompt(); await invite.userChoice; invite = null; $('#install').hidden = true; });
  window.addEventListener('appinstalled', () => { $('#install').hidden = true; });

  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
  }

  derniereRoute = location.hash.split('?')[0];
  rendre();

  /* exposé pour les tests */
  window.__pates = { calculLiquide, patePour, oeufsTotal, fournees };
})();
