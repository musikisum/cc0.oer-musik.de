'use strict';

const fs   = require('fs');
const path = require('path');

const ROOT      = __dirname;
const STATIC    = path.join(ROOT, 'static');
const DIST      = path.join(ROOT, 'dist');

function mkdirp(dir) { fs.mkdirSync(dir, { recursive: true }); }

function copyDir(src, dest) {
  mkdirp(dest);
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDir(s, d);
    else fs.copyFileSync(s, d);
  }
}

function writeHtml(filePath, content) {
  mkdirp(path.dirname(filePath));
  fs.writeFileSync(filePath, content, 'utf8');
}

const NEW_URL   = 'https://openmusic.academy/docs/ffFZaRznQdyoYVVPUEZR2b/public-domain-musik';
const COUNTDOWN = 10;
const URHG_URL  = 'https://openmusic.academy/docs/uH219FsLgMZcuRTkDcJ3W3/zur-geschichte-des-urheberrechts';
const LSR_URL   = 'https://openmusic.academy/docs/64pmK8HmnweDc1xJKgLtGn/urhg-leistungsschutzrecht-deutschland';

const NAV = [
  { href: '/',                       label: 'PD Musik' },
  { href: URHG_URL,                  label: 'Urheberrecht' },
  { href: LSR_URL,                   label: 'Leistungsschutzrecht' },
  { href: '/impressum/',             label: 'Impressum' },
  { href: 'https://oer-musik.de',    label: 'oer-musik.de' }
];

function navHtml(active) {
  const items = NAV.map(item =>
    `<li><a href="${item.href}"${item.href === active ? ' class="active"' : ''}>${item.label}</a></li>`
  ).join('\n      ');
  return `<nav id="mainNav" class="mobileExpanded">
    <ul>
      ${items}
    </ul>
  </nav>`;
}

function layout(title, active, body, extraHead = '') {
  return `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title} – cc0.oer-musik.de</title>
  <link rel="icon" href="/images/favicon/favicon.ico">
  <link rel="stylesheet" href="/style.css">${extraHead}
</head>
<body>
<header>
  <div id="hamburgerRow">
    <div class="hamburg" id="hamburger">
      <span class="line"></span>
      <span class="line"></span>
      <span class="line"></span>
    </div>
  </div>
  ${navHtml(active)}
</header>
<main class="mainContainer">
${body}
</main>
<script>
  document.getElementById('hamburger').addEventListener('click', function() {
    this.classList.toggle('checked');
    document.getElementById('mainNav').classList.toggle('mobileExpanded');
  });
</script>
</body>
</html>`;
}

// Startseite (auch als 404-Seite): Hinweis auf den Umzug, Countdown, dann Weiterleitung.
// Der meta-refresh leitet auch ohne JavaScript weiter.
function genMoved() {
  const extraHead = `
  <meta http-equiv="refresh" content="${COUNTDOWN};url=${NEW_URL}">
  <link rel="canonical" href="${NEW_URL}">`;
  const body = `<div class="jumbotron">
  <h1>Public Domain Musik ist umgezogen</h1>
  <h2>Die gemeinfreien Aufnahmen klassischer Musik finden Sie ab sofort auf
    <a href="${NEW_URL}" style="color: whitesmoke"><b>openmusic.academy</b></a>.</h2>
  <hr />
  <h3>Sie werden in <span class="obHighlighted" id="countdown">&nbsp;${COUNTDOWN}&nbsp;</span> Sekunden automatisch weitergeleitet.</h3>
  <p><a href="${NEW_URL}" style="color: whitesmoke">Direkt zur neuen Seite &rarr;</a></p>
</div>
<script>
(function () {
  var n = ${COUNTDOWN};
  var el = document.getElementById('countdown');
  var t = setInterval(function () {
    n -= 1;
    el.innerHTML = '&nbsp;' + n + '&nbsp;';
    if (n <= 0) {
      clearInterval(t);
      window.location.replace('${NEW_URL}');
    }
  }, 1000);
})();
</script>`;
  return layout('Public Domain Musik ist umgezogen', '/', body, extraHead);
}

function genImpressum() {
  const body = `<h1>Impressum</h1>
<h3>Angaben gemäß § 5 DDG</h3>
<address>
  Prof. Dr. Ulrich Kaiser<br />
  Birkenstr. 39c<br />
  85757 Karlsfeld
</address>
<h4>Kontakt</h4>
<p>
  Telefon: +49 89 289 27427<br />
  E-Mail: kontakt[at]kaiser-ulrich.de
</p>
<h4>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h4>
<p>Prof. Dr. Ulrich Kaiser, Anschrift wie oben</p>

<h2>Datenschutzerklärung</h2>
<h3>Verantwortlicher</h3>
<p>Verantwortlich im Sinne der Datenschutz-Grundverordnung (DSGVO) ist Prof. Dr. Ulrich Kaiser (Kontaktdaten siehe oben).</p>

<h3>Hosting und Server-Logfiles</h3>
<p>
  Diese Website wird über Cloudflare Pages bereitgestellt (Cloudflare, Inc., 101 Townsend St., San Francisco, CA 94107, USA).
  Beim Aufruf der Seiten verarbeitet Cloudflare technisch notwendige Daten, insbesondere IP-Adresse, Zeitpunkt des Zugriffs,
  aufgerufene Seite, Referrer sowie Browser- und Betriebssystemangaben. Das ist erforderlich, um die Website auszuliefern
  und ihre Sicherheit zu gewährleisten. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an einer
  sicheren und funktionsfähigen Bereitstellung). Cloudflare ist unter dem EU-US Data Privacy Framework zertifiziert
  (Angemessenheitsbeschluss nach Art. 45 DSGVO). Weitere Informationen:
  <a href="https://www.cloudflare.com/de-de/privacypolicy/">Datenschutzerklärung von Cloudflare</a>.
</p>

<h3>Keine Cookies, kein Tracking</h3>
<p>Diese Website setzt keine Cookies, verwendet keine Analyse- oder Trackingdienste und bindet keine externen Inhalte ein.</p>

<h3>Weiterleitung</h3>
<p>
  Die Startseite leitet automatisch auf <a href="${NEW_URL}">openmusic.academy</a> weiter.
  Für die Datenverarbeitung dort gilt die Datenschutzerklärung des Betreibers dieser Website.
</p>

<h3>Ihre Rechte</h3>
<p>
  Sie haben das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der
  Verarbeitung (Art. 18), Datenübertragbarkeit (Art. 20) und Widerspruch gegen die Verarbeitung (Art. 21 DSGVO).
  Außerdem können Sie sich bei einer Datenschutz-Aufsichtsbehörde beschweren, z.&nbsp;B. beim
  <a href="https://www.lda.bayern.de/">Bayerischen Landesamt für Datenschutzaufsicht</a>.
</p>`;
  return layout('Impressum / Datenschutz', '/impressum/', body);
}

function main() {
  if (fs.existsSync(DIST)) fs.rmSync(DIST, { recursive: true });
  mkdirp(DIST);

  copyDir(STATIC, DIST);

  writeHtml(path.join(DIST, 'index.html'),                         genMoved());
  writeHtml(path.join(DIST, '404.html'),                           genMoved());
  writeHtml(path.join(DIST, 'impressum',            'index.html'), genImpressum());

  // Cloudflare Pages: entfernte Seiten umleiten. Alle übrigen unbekannten URLs
  // (z. B. alte Aufnahme-Seiten) liefern 404.html = Umzugshinweis mit Countdown.
  fs.writeFileSync(path.join(DIST, '_redirects'), [
    '/about    /           301',
    '/about/   /           301',
    '/dsgvo    /impressum/ 301',
    '/dsgvo/   /impressum/ 301',
    `/urheberrecht           ${URHG_URL} 301`,
    `/urheberrecht/          ${URHG_URL} 301`,
    `/leistungsschutzrecht   ${LSR_URL} 301`,
    `/leistungsschutzrecht/  ${LSR_URL} 301`,
    ''
  ].join('\n'), 'utf8');

  console.log('Done!');
}

main();
