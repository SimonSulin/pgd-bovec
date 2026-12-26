# Spletna stran PGD Bovec

Navadna stran brez namestitve: HTML, CSS in JavaScript.

## Odpiranje v VS Code

1. Razširite ZIP in v VS Code izberite **File > Open Folder** ter mapo `pgd-bovec`.
2. Dvokliknite `index.html` v raziskovalcu datotek, da se stran odpre v brskalniku.
   Z razširitvijo **Live Server** se stran ob shranjevanju osveži sama.

## Kje kaj spremenite

| Kaj | Datoteka |
|---|---|
| Intervencije, novice, vozila, vodstvo, zgodovina, donacije, besedila za turiste | `js/podatki.js` |
| Meni in noga na vseh straneh | `js/okvir.js` |
| Besedilo posamezne strani | njena datoteka, npr. `mladina.html` |
| Barve in pisave | `css/slog.css` (na vrhu) |
| Fotografije in grb | mapa `slike` |

## Nova intervencija ali novica

V `js/podatki.js` kopirajte eno vrstico in spremenite datum ter besedilo.
Vnosi tekočega leta so na strani Intervencije oziroma Novice.
1. januarja se lanski vnosi sami prestavijo v arhiv.

## Pred objavo

- [ ] Na vseh straneh `.html` izbrišite vrstico `<meta name="robots" content="noindex">`, sicer strani ne bo v Googlu.
- [ ] Preverite e-pošto: na strani je info@dir.si, Facebook društva pa navaja pgd.bovec@gmail.com.
- [ ] Preverite vodstvo, seznam vozil in njihove opise.
- [ ] Dopolnite manjkajoče intervencije.
- [ ] Domeno pgd-bovec.si usmerite na novo stran, zdaj vodi na gzbovec.si.
- [ ] Poskusite QR kodo za donacije z mobilno banko. Če se IBAN spremeni, je treba izdelati novo kodo.
- [ ] Vpišite preostalo vodstvo v `js/podatki.js` (VODSTVO).
- [ ] Dodajte lokacije defibrilatorjev na stran Za občane.
- [ ] Dodajte grb in fotografije.
- [ ] Preverite, ali se je uredba o kurjenju od leta 2014 spremenila.
- [ ] Dodajte obvestilo o zasebnosti. Pisave se nalagajo z Googlovih strežnikov.
