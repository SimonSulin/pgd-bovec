// Meni in noga za vse strani. Povezavo v meniju spremenite samo tukaj.
{
  const MENI = [
    ["intervencije.html", "Intervencije"],
    ["novice.html", "Novice"],
    ["drustvo.html", "O društvu"],
    ["mladina.html", "Mladina"],
    ["obcani.html", "Za občane"],
    ["visitors.html", "Visitors"],
    ["podpri.html", "Podpri nas"],
    ["kontakt.html", "Kontakt"],
  ];
  document.getElementById("glava").innerHTML = `
<p class="sila">V sili pokličite <a href="tel:112">112</a></p>
<div class="glava"><div class="ovoj">
  <!-- GRB: pred "PGD Bovec" vstavite <img src="slike/grb.svg" alt="" height="48"> -->
  <a class="ime" href="index.html">PGD Bovec</a>
  <button id="meni-gumb" aria-expanded="false" aria-controls="meni">Meni</button>
  <nav id="meni" aria-label="Glavni meni">${MENI.map(([p, ime]) => `<a href="${p}">${ime}</a>`).join("")}</nav>
</div></div>`;
  document.getElementById("noga").innerHTML = `
<div class="ovoj tri">
  <div>
    <h2>PGD Bovec</h2>
    <p>Rupa 15, 5230 Bovec<br><a href="tel:+38641821269">041 821 269</a><br><a href="mailto:info@dir.si">info@dir.si</a></p>
  </div>
  <div>
    <p><a href="arhiv-intervencij.html">Arhiv intervencij</a><br><a href="arhiv-novic.html">Arhiv novic</a><br><a href="pridruzi.html">Postani gasilec</a></p>
    <p><a href="https://www.facebook.com/p/PGD-BOVEC-100064414672973/">Facebook</a><br><a href="https://www.instagram.com/pgdbovec/">Instagram</a></p>
  </div>
  <div>
    <p class="opozorilo">Telefon in e-pošta nista za klic v sili. Ob požaru ali nesreči pokličite 112.</p>
    <p>© ${new Date().getFullYear()} PGD Bovec</p>
  </div>
</div>`;
}
