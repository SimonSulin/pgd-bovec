// Prikaz vsebine iz podatki.js. Za običajno urejanje te datoteke ni treba spreminjati.
{
  const LETOS = new Date().getFullYear();
  const vsi = ime => document.querySelectorAll(`[data-${ime}]`);
  const el = (oznaka, besedilo, razred) => {
    const e = document.createElement(oznaka);
    if (besedilo) e.textContent = besedilo;
    if (razred) e.className = razred;
    return e;
  };
  const leto = v => Number(v.datum.slice(0, 4));
  const datum = d => { const [l, m, n] = d.split("-").map(Number); return `${n}. ${m}. ${l}`; };
  const cas = d => { const t = el("time", datum(d)); t.dateTime = d; return t; };
  const minute = u => { const [h, m] = (u || "0.0").split(".").map(Number); return h * 60 + m; };
  const slika = (pot, opis) => { const i = el("img"); i.src = pot; i.alt = opis; i.loading = "lazy"; return i; };
  const objava = v => { const a = el("a", "Objava"); a.href = v.povezava; a.setAttribute("aria-label", "Objava z dne " + datum(v.datum)); return a; };
  const poDatumu = s => [...s].sort((a, b) => b.datum.localeCompare(a.datum) || minute(b.ura) - minute(a.ura));

  // meni na telefonu
  const meni = document.getElementById("meni"), gumb = document.getElementById("meni-gumb");
  const preklopi = o => { meni.classList.toggle("odprt", o); gumb.setAttribute("aria-expanded", o); gumb.textContent = o ? "Zapri" : "Meni"; };
  gumb.addEventListener("click", () => preklopi(!meni.classList.contains("odprt")));
  meni.addEventListener("click", e => { if (e.target.closest("a")) preklopi(false); });
  const stran = location.pathname.split("/").pop();
  meni.querySelectorAll("a").forEach(a => {
    if (stran && (a.getAttribute("href") === stran || a.getAttribute("href") === document.body.dataset.zavihek)) a.setAttribute("aria-current", "page");
  });

  // skupina gumbov, od katerih je izbran eden
  const izbirnik = (moznosti, oznaka, obIzbiri) => {
    const okvir = el("div", "", "izbor");
    okvir.role = "group"; okvir.setAttribute("aria-label", oznaka);
    const izberi = m => { gumbi.forEach(b => b.setAttribute("aria-pressed", b.textContent === String(m))); obIzbiri(m); };
    const gumbi = moznosti.map(m => { const b = el("button", m); b.type = "button"; b.addEventListener("click", () => izberi(m)); return b; });
    okvir.append(...gumbi);
    return [okvir, () => izberi(moznosti[0])];
  };

  const vrstica = i => {
    const li = el("li"), p = el("p", (i.ura ? `Ob ${i.ura}. ` : "") + i.opis + " ");
    if (i.povezava) p.append(objava(i));
    li.append(cas(i.datum), el("span", i.vrsta, "vrsta" + (i.vrsta === "Požar" ? " pozar" : "")), p);
    return li;
  };
  const clanek = n => {
    const a = el("article");
    if (n.slika) a.append(slika(n.slika, ""));
    const p = el("p", n.besedilo + " ");
    if (n.povezava) p.append(objava(n));
    a.append(cas(n.datum), el("h3", n.naslov), p);
    return a;
  };
  const prazno = (besedilo, pot, ime) => { const p = el("p", besedilo + " ", "prazno"), a = el("a", ime); a.href = pot; p.append(a); return p; };

  const intervencije = poDatumu(INTERVENCIJE), novice = poDatumu(NOVICE);

  const seznamIntervencij = (kam, vnosi) => {
    const ol = el("ol", "", "seznam"); ol.setAttribute("aria-live", "polite");
    const [okvir, zacni] = izbirnik(["Vse", ...new Set(vnosi.map(i => i.vrsta))], "Vrsta intervencije",
      v => ol.replaceChildren(...vnosi.filter(i => v === "Vse" || i.vrsta === v).map(vrstica)));
    kam.replaceChildren(okvir, ol); zacni();
  };
  const seznamNovic = (kam, vnosi) => { const d = el("div", "", "novice"); d.append(...vnosi.map(clanek)); kam.replaceChildren(d); };

  // tekoče leto
  vsi("letos").forEach(e => { e.textContent = LETOS; });
  vsi("intervencije").forEach(k => {
    const v = intervencije.filter(i => leto(i) === LETOS);
    v.length ? seznamIntervencij(k, v) : k.replaceChildren(prazno("Letos še ni objavljenih intervencij.", "arhiv-intervencij.html", "Odpri arhiv"));
  });
  vsi("novice").forEach(k => {
    const v = novice.filter(n => leto(n) === LETOS);
    v.length ? seznamNovic(k, v) : k.replaceChildren(prazno("Letos še ni objavljenih novic.", "arhiv-novic.html", "Odpri arhiv"));
  });

  // arhiv: vsa prejšnja leta
  const arhiv = (kam, vsiVnosi, prikazi) => {
    const stari = vsiVnosi.filter(v => leto(v) < LETOS), telo = el("div");
    const [okvir, zacni] = izbirnik([...new Set(stari.map(leto))], "Leto", l => prikazi(telo, stari.filter(v => leto(v) === l)));
    okvir.classList.add("leta");
    kam.append(okvir, telo); if (stari.length) zacni();
  };
  vsi("arhiv-intervencij").forEach(k => arhiv(k, intervencije, seznamIntervencij));
  vsi("arhiv-novic").forEach(k => arhiv(k, novice, seznamNovic));

  // domača stran
  vsi("zadnje-intervencije").forEach(k => { const ol = el("ol", "", "seznam"); ol.append(...intervencije.slice(0, 4).map(vrstica)); k.append(ol); });
  vsi("zadnje-novice").forEach(k => seznamNovic(k, novice.slice(0, 3)));

  const pari = (ime, podatki) => vsi(ime).forEach(k => podatki.forEach(([naziv, vrednost]) => {
    const dd = el("dd"); dd.append(vrednost || el("span", "vpišite podatek", "manjka")); k.append(el("dt", naziv), dd);
  }));
  pari("vodstvo", VODSTVO.filter(v => v[1])); pari("osnovno", OSNOVNO); pari("donacije", DONACIJE); pari("zgodovina", ZGODOVINA);

  vsi("vozila").forEach(k => VOZILA.forEach(v => {
    const li = el("li");
    if (v.slika) li.append(slika(v.slika, v.ime));
    li.append(el("strong", v.ime), el("span", v.opis)); k.append(li);
  }));

  vsi("obisk").forEach(k => {
    const telo = el("div"); telo.setAttribute("aria-live", "polite");
    const [okvir, zacni] = izbirnik(Object.keys(OBISKOVALCI), "Language", j => {
      const o = OBISKOVALCI[j], ul = el("ul"); ul.append(...o.tocke.map(t => el("li", t)));
      telo.lang = o.koda; telo.replaceChildren(el("h1", o.naslov), ul);
    });
    k.append(okvir, telo); zacni();
  });

  // smreke na ilustraciji
  document.querySelectorAll(".gozd").forEach(g => {
    let d = "";
    for (let x = -10; x < 1450; x += 23) d += `M${x} 378 ${x + 15} ${378 - 38 - (x * 37 % 41 + 41) % 41} ${x + 30} 378Z`;
    g.setAttribute("d", d);
  });
}
