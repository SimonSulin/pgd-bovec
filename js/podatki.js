// VSEBINA STRANI. Tukaj dodajate intervencije, novice, vozila in podatke društva.
// Vrstni red ni pomemben, stran vnose sama razvrsti po datumu.
// Vnosi tekočega leta se pokažejo na glavni strani, starejši gredo sami v arhiv.

// datum: "leto-mesec-dan". vrsta: "Požar", "Promet", "Reševanje" ali "Tehnična pomoč".
// ura in povezava (na objavo) sta neobvezni.
const INTERVENCIJE = [
  { datum: "2026-11-08", ura: "13.44", vrsta: "Tehnična pomoč", opis: "Na cesti med Bovcem in Plužno smo nevtralizirali razlite motorne tekočine na dolžini okoli 4 kilometrov.", povezava: "https://www.instagram.com/p/DfhSeB9EUmP/" },
  { datum: "2026-10-31", ura: "16.07", vrsta: "Promet", opis: "Izvlek vozila, ki je s ceste Bovec–Žaga zapeljalo na brežino.", povezava: "https://www.instagram.com/p/DfKsJZZEet4/" },
  { datum: "2026-10-28", ura: "8.00", vrsta: "Promet", opis: "Prometna nesreča med Kal-Koritnico in Sočo. Vozilo je pristalo v jarku.", povezava: "https://www.instagram.com/p/DfCemgfCGeL/" },
  { datum: "2026-10-24", ura: "8.50", vrsta: "Promet", opis: "Enota Trenta je izvlekla vozilo na cesti Vršič–Trenta.", povezava: "https://www.instagram.com/p/De4hIjpIYcv/" },
  { datum: "2026-10-17", ura: "2.32", vrsta: "Požar", opis: "V Čezsoči je gorela lopa za orodje. Požar smo pogasili, lopa in traktor v njej sta bila uničena.", povezava: "https://www.instagram.com/p/DemwtIkERv-/" },
  { datum: "2026-09-22", ura: "15.10", vrsta: "Promet", opis: "V Lepeni je kombinirano vozilo zdrsnilo s ceste. Postavili smo ga nazaj na cestišče. Poškodovanih ni bilo.", povezava: "https://www.instagram.com/p/Ddoa1c8oEtk/" },
  { datum: "2026-09-08", ura: "11.27", vrsta: "Promet", opis: "Trčenje dveh osebnih vozil. Zavarovali smo kraj, odklopili akumulatorja in nevtralizirali tekočine. Poškodovanih ni bilo.", povezava: "https://www.instagram.com/p/DdB6vkoCIyG/" },
  { datum: "2026-09-06", ura: "10.21", vrsta: "Reševanje", opis: "Padec kolesarja, ki je v Trenti trčil v zapornico." },
  { datum: "2026-08-30", ura: "", vrsta: "Promet", opis: "Padec motorista na cesti Bovec–Predel pri trdnjavi Kluže. Usmerjali smo promet in pomagali reševalcem.", povezava: "https://www.instagram.com/p/DcrP0IHkQYB/" },
  { datum: "2026-08-28", ura: "12.43", vrsta: "Požar", opis: "Pogasili smo požar na termostatski pipi v stanovanjskem objektu.", povezava: "https://www.instagram.com/p/DclXi5YIgzt/" },
  { datum: "2026-08-08", ura: "16.32", vrsta: "Tehnična pomoč", opis: "Iz kleti lokala na Trgu golobarskih žrtev smo po močnem dežju izčrpali okoli 3 kubične metre vode." },
  { datum: "2026-08-08", ura: "11.50", vrsta: "Tehnična pomoč", opis: "V Lepeni smo s ceste umaknili prikolico, ki ji je odpadlo kolo." },
  { datum: "2026-08-08", ura: "0.35", vrsta: "Tehnična pomoč", opis: "V Kotu v Bovcu smo očistili klet, ki jo je zalila meteorna voda." },
  { datum: "2026-08-08", ura: "0.09", vrsta: "Tehnična pomoč", opis: "Črpanje meteorne vode iz kulturnega doma na Ledini v Bovcu." },
  { datum: "2026-08-03", ura: "16.27", vrsta: "Promet", opis: "Trk motorista in divje živali na cesti Bovec–Žaga.", povezava: "https://www.instagram.com/p/DbnbxEXCMv4/" },
  { datum: "2026-08-03", ura: "8.55", vrsta: "Promet", opis: "Prometna nesreča kombija na cesti Bovec–Žaga.", povezava: "https://www.instagram.com/p/DbnbxEXCMv4/" },
  { datum: "2026-08-03", ura: "8.28", vrsta: "Promet", opis: "Vozilo je zdrsnilo s ceste Trenta–Vršič.", povezava: "https://www.instagram.com/p/DbnbxEXCMv4/" },
  { datum: "2026-07-28", ura: "10.30", vrsta: "Požar", opis: "Požar na pobočju Planje. Sodelovali smo s PGD Log pod Mangartom, PGD Srpenica in dvema letaloma." },
  { datum: "2026-06-09", ura: "", vrsta: "Promet", opis: "Prometna nesreča v Trenti. Vozilo smo dvignili nazaj na vozišče. Poškodovanih ni bilo.", povezava: "https://www.instagram.com/p/DZZlcKFiHb8/" },
  { datum: "2026-05-23", ura: "14.14", vrsta: "Reševanje", opis: "Pomoč poškodovanemu kajakašu.", povezava: "https://www.instagram.com/p/DYuLxk_iP8R/" },
  { datum: "2026-05-23", ura: "14.06", vrsta: "Promet", opis: "Nesreča motorista in avtodoma. Zavarovali smo kraj in nudili prvo pomoč.", povezava: "https://www.instagram.com/p/DYuLxk_iP8R/" },
  { datum: "2026-03-24", ura: "", vrsta: "Požar", opis: "Travniški požar, ki je pri kurjenju ušel izpod nadzora. Pogasili smo ga skupaj z enoto Trenta.", povezava: "https://www.instagram.com/p/DWR8olHADsb/" },

  { datum: "2025-07-26", ura: "17.50", vrsta: "Promet", opis: "Trčenje avtomobila in motorista. Zavarovali smo cestišče in nevtralizirali tekočine." },
  { datum: "2025-05-04", ura: "", vrsta: "Promet", opis: "Nesreča motorista in kolesarja na cesti Žaga–Učeja. Zavarovali smo tudi kraj pristanka helikopterja." },
  { datum: "2025-04-20", ura: "", vrsta: "Reševanje", opis: "Reševanje kajakaša na Koritnici." },
  { datum: "2024-08-30", ura: "17.05", vrsta: "Požar", opis: "Požar v neposredni bližini koče pri izviru reke." },
  { datum: "2024-01-09", ura: "14.31", vrsta: "Reševanje", opis: "Z vrvno tehniko smo rešili delavca, ki sta obtičala v gondoli žičnice Kanin. Oba sta bila nepoškodovana." },
  { datum: "2022-07-23", ura: "20.47", vrsta: "Reševanje", opis: "Prva pomoč obnemogli osebi na letališču v Bovcu." },
  { datum: "2022-07-23", ura: "12.11", vrsta: "Promet", opis: "Trk avtomobila in motorja pri Klužah. Usmerjali smo promet in počistili cestišče." },
  { datum: "2022-07-23", ura: "11.28", vrsta: "Reševanje", opis: "Prva pomoč kolesarju po padcu na cesti Bovec–Trenta." },
  { datum: "2022-07-23", ura: "9.47", vrsta: "Reševanje", opis: "Prva pomoč padalcu, ki se je poškodoval pri pristanku na letališču v Bovcu." },
  { datum: "2021-09-18", ura: "7.59", vrsta: "Promet", opis: "Vozilo je na cesti Bovec–Kluže trčilo v ograjo. Nevtralizirali smo razlite tekočine." },
];

// Slika je neobvezna, npr. slika: "slike/vaja.jpg"
const NOVICE = [
  { datum: "2026-11-28", naslov: "Ustvari venček, prepreči požar", besedilo: "Povabili smo vas na praznično delavnico v gasilski dom: izdelava adventnih venčkov, prikaz gorenja venčka in smreke ter pravilna uporaba gasilnega aparata.", povezava: "https://www.instagram.com/p/DgFpTxLxXZj/" },
  { datum: "2026-11-07", naslov: "Šest novih operativnih gasilcev", besedilo: "Šest naših članov je uspešno končalo usposabljanje za operativnega gasilca. Čestitamo!", povezava: "https://www.instagram.com/p/DfzbGnMkR4-/" },
  { datum: "2026-11-06", naslov: "Mladina vadila v vrtcu Bovec", besedilo: "Naša mladina je izvedla vajo na vrtcu. Vadili so zunanji napad in evakuacijo.", povezava: "https://www.instagram.com/p/DfhgJXpCH4w/" },
  { datum: "2026-10-30", naslov: "Znaš rešiti življenje?", besedilo: "Na dogodku TD Bovec smo z obiskovalci vadili oživljanje na lutki in uporabo defibrilatorja.", povezava: "https://www.instagram.com/p/DfFFBtqxQpB/" },

  { datum: "2025-10-11", naslov: "Vaja: verižno črpanje", besedilo: "Na vaji Gasilske zveze Bovec so sodelovala vsa njena društva, skupaj 35 gasilcev in gasilk." },
  { datum: "2025-06-06", naslov: "Mednarodna vaja Potres v Novi Gorici", besedilo: "Dvodnevne vaje se je udeležilo 20 članov vseh treh društev Gasilske zveze Bovec." },
  { datum: "2024-10-12", naslov: "Prevzem novih vozil", besedilo: "Pred gasilskim domom smo prevzeli dve novi vozili: vozilo za hitro posredovanje in poveljniško vozilo. Novo poveljniško vozilo je dobila tudi Gasilska zveza Bovec.", povezava: "https://www.mojaobcina.si/bovec/novice/prevzem-gasilskih-vozil.html" },
  { datum: "2024-04-06", naslov: "Čistilna akcija", besedilo: "Čistilno akcijo smo pripravili skupaj s Turističnim društvom Bovec." },
  { datum: "2023-09-23", naslov: "120 let društva", besedilo: "Obletnico ustanovitve smo praznovali z gasilsko parado in slavnostnim nagovorom.", povezava: "https://www.robin.si/lokalne-novice/pgd-bovec-praznuje-120-letnico-delovanja/" },
];

// Vpišite imena med narekovaje. Vrstice brez imena se na strani ne pokažejo.
const VODSTVO = [
  ["Predsednik", "Matjaž Černuta"],
  ["Poveljnik", "Davor Gašperčič"],
  ["Podpredsednik", ""],
  ["Podpoveljnik", ""],
  ["Tajnik", ""],
  ["Blagajnik", ""],
  ["Vodja enote Trenta", ""],
  ["Mentor mladine", ""],
  ["Predsednica komisije za članice", ""],
  ["Predsednik komisije za veterane", ""],
  ["Nadzorni odbor", ""],
];

const OSNOVNO = [
  ["Kategorija", "IV. kategorija, gasilska enota širšega pomena (GEŠP)"],
  ["Ustanovljeno", "1903"],
  ["Pozivni znak ZARE", "Bovec 10"],
  ["Davčna številka", "66043131"],
  ["Matična številka", "5127637"],
];

// Fotografijo dodate s poljem slika: "slike/gvc.jpg"
const VOZILA = [
  { ime: "PV-1", opis: "Manjše poveljniško vozilo" },
  { ime: "HTRV", opis: "Hitro tehnično reševalno vozilo" },
  { ime: "VPP", opis: "Rešilec" },
  { ime: "GVC-1", opis: "Gasilsko vozilo s cisterno (16/25)" },
  { ime: "GVC-2", opis: "Gasilsko vozilo s cisterno (24/50)" },
  { ime: "GVV-1", opis: "Manjše gasilsko vozilo z vodo" },
  { ime: "GVGP-1", opis: "Vozilo za požare v naravi, enota Trenta" },
  { ime: "Prikolica", opis: "Oprema za nevarne snovi" },
];

const ZGODOVINA = [
  ["1903", "V noči na 9. avgust požar uniči sedemdeset hiš v Bovcu. 23. septembra v pogorelem kraju ustanovijo Prostovoljno gasilno društvo."],
  ["1914–1918", "Vojna opustoši Bovec in ustavi delo društva. Po vrnitvi iz begunstva ga člani obnovijo."],
  ["Po 1976", "Po furlanskem potresu društvo z veliko truda kupi avtocisterno TAM 5500."],
  ["1998", "Aprila Bovško prizadene močan potres. Gradnja novega gasilskega doma se nadaljuje in konec leta ga društvo prevzame."],
  ["2023", "Društvo praznuje 120 let. Šteje nekaj več kot sto članov."],
  ["2024", "Društvo prevzame novo vozilo za hitro posredovanje in poveljniško vozilo."],
];

// Prazno polje "" se na strani pokaže kot manjkajoče.
const DONACIJE = [
  ["Prejemnik", "PGD Bovec, Rupa 15, 5230 Bovec"],
  ["IBAN", "SI56 0475 3000 0158 111"],
  ["Banka", "OTP banka"],
  ["Sklic", "SI99"],
  ["Namen", "Donacija PGD Bovec"],
  ["Davčna številka", "66043131"],
];

const OBISKOVALCI = {
  English: { koda: "en", naslov: "Visiting the Soča Valley?", tocke: [
    "For fire, an accident or a medical emergency, call 112. The call is free.",
    "Say where you are, what happened and how many people are hurt.",
    "Open fires are banned in Triglav National Park except at designated sites.",
    "Camp and sleep in vehicles only at official campsites.",
    "Leave room for fire engines when you park." ] },
  Deutsch: { koda: "de", naslov: "Zu Besuch im Soča-Tal?", tocke: [
    "Bei Feuer, Unfall oder medizinischem Notfall wählen Sie 112. Der Anruf ist kostenlos.",
    "Sagen Sie, wo Sie sind, was passiert ist und wie viele Personen verletzt sind.",
    "Offenes Feuer ist im Nationalpark Triglav verboten, außer an ausgewiesenen Stellen.",
    "Campen und im Fahrzeug übernachten dürfen Sie nur auf offiziellen Campingplätzen.",
    "Lassen Sie beim Parken Platz für die Feuerwehr." ] },
  Italiano: { koda: "it", naslov: "In visita nella valle dell'Isonzo?", tocke: [
    "In caso di incendio, incidente o emergenza medica chiamate il 112. La chiamata è gratuita.",
    "Dite dove siete, che cosa è successo e quante persone sono ferite.",
    "Nel Parco nazionale del Triglav è vietato accendere fuochi, tranne nelle aree attrezzate.",
    "Il campeggio e il pernottamento nei veicoli sono consentiti solo nei campeggi ufficiali.",
    "Quando parcheggiate, lasciate spazio ai mezzi dei vigili del fuoco." ] },
};
