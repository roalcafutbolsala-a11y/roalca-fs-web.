@import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;700;800;900&family=Inter:wght@400;500;600;700;800&display=swap');
:root{--bg:#0b0b10;--panel:#14141c;--panel2:#1b1b25;--text:#f7f5f7;--muted:#a6a2aa;--pink:#ff168b;--line:#2d2931;--shadow:0 20px 60px #0005}
body.light{--bg:#f5f3f6;--panel:#fff;--panel2:#eeeaf0;--text:#17131a;--muted:#68616d;--line:#ded8e1;--shadow:0 18px 45px #33223312}
*{box-sizing:border-box}html{scroll-behavior:smooth;scroll-padding-top:90px}body{margin:0;background:var(--bg);color:var(--text);font-family:Inter,Arial,sans-serif;transition:.25s}a{color:inherit;text-decoration:none}.topbar{height:76px;padding:0 5vw;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid var(--line);position:sticky;top:0;background:color-mix(in srgb,var(--bg) 92%,transparent);backdrop-filter:blur(16px);z-index:20}.brand{display:flex;align-items:center;gap:10px;font-weight:900;letter-spacing:.04em}.brand small{display:block;font-size:8px;letter-spacing:.18em;color:var(--muted);margin-top:3px}.brand b{color:var(--pink)}.crest{width:46px;height:46px;object-fit:contain;display:block;flex:none;filter:drop-shadow(0 0 8px #ff168b35)}nav{display:flex;gap:25px;color:var(--muted);font-size:12px;font-weight:700;text-transform:uppercase}nav a:hover,footer a:hover{color:var(--pink)}.themeBtn,.menuBtn{border:1px solid var(--line);background:var(--panel);color:var(--text);border-radius:50%;width:38px;height:38px;cursor:pointer}.menuBtn{display:none}.hero{min-height:540px;padding:90px 8vw 55px;display:grid;grid-template-columns:1.2fr .8fr;align-items:center;position:relative;overflow:hidden;background:radial-gradient(ellipse at 75% 40%,#ff168b22,transparent 38%),linear-gradient(125deg,var(--bg),var(--panel))}.hero:after{content:"";position:absolute;width:430px;height:430px;border:1px solid #ff168b33;border-radius:50%;right:12%;top:8%;box-shadow:0 0 0 35px #ff168b08,0 0 0 75px #ff168b06}.eyebrow{font-size:10px;letter-spacing:.2em;font-weight:800;color:var(--pink);text-transform:uppercase}.hero h1,h2{font:900 clamp(42px,6vw,76px)/.92 'Barlow Condensed',sans-serif;letter-spacing:-.02em;margin:18px 0}.hero h1 em,h2 em{font-style:normal;color:var(--pink)}.heroText>p:not(.eyebrow){color:var(--muted);max-width:480px}.heroBtns{display:flex;gap:12px;margin-top:30px;flex-wrap:wrap}.btn{padding:14px 20px;border-radius:4px;font-size:10px;font-weight:900;letter-spacing:.1em}.pink{background:var(--pink);color:white;box-shadow:0 8px 24px #ff168b40}.ghost{border:1px solid var(--line)}.heroMark{z-index:1;text-align:center}.bigcrest{width:270px;height:270px;object-fit:contain;display:block;margin:auto;filter:drop-shadow(0 0 22px #ff168b35)}.heroMark small{display:block;margin-top:24px;letter-spacing:.2em;color:var(--muted);font-size:9px}.heroStrip{position:absolute;bottom:0;left:0;right:0;background:var(--pink);color:#fff;display:flex;justify-content:center;gap:30px;padding:12px;font-size:10px;font-weight:900;letter-spacing:.16em}.heroStrip i{height:13px;width:1px;background:#fff8}.section{padding:78px 8vw}.selector,.sectionHead{display:flex;justify-content:space-between;align-items:end;gap:20px}.selector h2,.sectionHead h2,.sponsors h2{font-size:clamp(34px,4.5vw,54px);margin:12px 0 0}.tabs{display:flex;background:var(--panel);border:1px solid var(--line);padding:4px;border-radius:6px}.tabs button,.positionFilters button,.statsTabs button{background:none;border:0;color:var(--muted);padding:11px 18px;font-size:10px;font-weight:900;letter-spacing:.08em;cursor:pointer;border-radius:4px}.tabs button.active,.positionFilters button.active,.statsTabs button.active{background:var(--pink);color:#fff}.pill{border:1px solid var(--line);color:var(--muted);border-radius:30px;padding:8px 13px;font-size:9px;font-weight:800;letter-spacing:.12em;white-space:nowrap}.positionFilters{display:flex;gap:5px;margin:30px 0 22px;flex-wrap:wrap}.playersGrid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}.player{background:var(--panel);border:1px solid var(--line);border-radius:7px;overflow:hidden;transition:.2s}.player:hover{transform:translateY(-5px);border-color:var(--pink)}.player img{width:100%;height:245px;object-fit:cover;object-position:top;background:var(--panel2)}.player .avatar{height:245px;display:grid;place-items:center;background:linear-gradient(135deg,var(--panel2),var(--panel));font:900 70px 'Barlow Condensed';color:var(--pink)}.playerInfo{padding:14px}.playerInfo small{color:var(--pink);font-weight:800;font-size:9px;letter-spacing:.12em}.playerInfo h3{margin:6px 0;font:800 25px 'Barlow Condensed';text-transform:uppercase}.playerInfo p{margin:0;color:var(--muted);font-size:10px}.darkPanel{background:var(--panel);border-block:1px solid var(--line)}.lineupEmpty{display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:45px;margin-top:35px}.lineupEmpty h3{font:800 28px 'Barlow Condensed'}.lineupEmpty p,.lineupEmpty small{color:var(--muted);line-height:1.7}.court{height:260px;border:2px solid #ff168b88;border-radius:12px;position:relative;background:linear-gradient(90deg,#ff168b12 1px,transparent 1px),linear-gradient(#ff168b12 1px,transparent 1px);background-size:25px 25px;display:grid;place-items:center}.court:before{content:"";position:absolute;inset:0 50%;border-left:1px solid #ff168b88}.centerCircle{width:90px;height:90px;border:1px solid #ff168b88;border-radius:50%}.goal{position:absolute;bottom:-2px;width:100px;height:35px;border:2px solid #ff168b88;border-bottom:0}.courtLabel{position:absolute;top:16px;letter-spacing:.25em;color:#ff168b;font-size:9px;font-weight:900}.agendaTools{display:flex;justify-content:space-between;align-items:center;margin:30px 0 18px;gap:12px}.tabs.small button{padding:9px 14px}select{background:var(--panel);border:1px solid var(--line);color:var(--text);padding:11px;border-radius:5px}.fixtureList{display:grid;grid-template-columns:1fr 1fr;gap:10px}.fixture{background:var(--panel);border:1px solid var(--line);padding:17px;border-radius:6px;display:grid;grid-template-columns:65px 1fr auto;gap:12px;align-items:center}.fixture .round{color:var(--pink);font:800 19px 'Barlow Condensed'}.fixture time{display:block;color:var(--muted);font-size:9px;margin-top:5px}.fixture .teams{font-size:11px;font-weight:800;line-height:1.8}.fixture .venue{font-size:9px;color:var(--muted);text-align:right}.fixture .tag{font-size:8px;color:var(--pink);font-weight:900}.resultCard{margin-top:28px;background:var(--bg);border:1px solid var(--line);border-radius:8px;padding:25px;display:flex;align-items:center;justify-content:space-around;gap:18px;text-align:center}.resultCard strong{display:block;font:900 36px 'Barlow Condensed'}.score{font:900 44px 'Barlow Condensed';color:var(--pink)}.resultCard small{color:var(--muted)}.statsTabs{display:flex;gap:8px;margin:30px 0 18px}.statTable{width:100%;border-collapse:collapse;background:var(--panel);border-radius:8px;overflow:hidden}.statTable th,.statTable td{text-align:left;padding:13px 16px;border-bottom:1px solid var(--line);font-size:12px}.statTable th{color:var(--muted);font-size:9px;letter-spacing:.12em}.statTable td:last-child{text-align:right;color:var(--pink);font-weight:900}.rank{color:var(--muted);width:40px}.note{font-size:10px;color:var(--muted);line-height:1.6}.sponsors{text-align:center;background:radial-gradient(ellipse at 50% 100%,#ff168b15,transparent 60%)}.sponsorGrid{display:grid;grid-template-columns:repeat(3,1fr);gap:15px;margin-top:35px}.sponsorGrid div{padding:28px 12px;border:1px solid var(--line);background:var(--panel);font:900 21px 'Barlow Condensed';letter-spacing:.06em}.sponsorGrid b{color:var(--pink)}footer{padding:28px 8vw;display:flex;justify-content:space-between;align-items:center;gap:20px;border-top:1px solid var(--line)}footer small{color:var(--muted);font-size:9px}footer a{font-size:10px;font-weight:900;color:var(--pink)}.empty{padding:22px;background:var(--panel);border:1px dashed var(--line);border-radius:7px;color:var(--muted);font-size:12px;line-height:1.7}
@media(max-width:900px){nav{gap:12px;font-size:10px}.playersGrid{grid-template-columns:repeat(3,1fr)}.section{padding:60px 5vw}.hero{padding-inline:6vw}}
@media(max-width:650px){.topbar{padding:0 4vw;height:66px}.menuBtn{display:block;margin-left:auto;margin-right:10px}nav{display:none;position:absolute;top:66px;left:0;right:0;background:var(--panel);padding:18px;flex-direction:column;border-bottom:1px solid var(--line)}nav.open{display:flex}.hero{grid-template-columns:1fr;min-height:580px;padding:70px 6vw 65px}.heroMark{margin-top:45px}.bigcrest{width:190px;height:190px}.heroStrip{gap:12px;font-size:8px}.selector,.sectionHead{align-items:flex-start;flex-direction:column}.playersGrid{grid-template-columns:repeat(2,1fr);gap:10px}.player img,.player .avatar{height:190px}.lineupEmpty{grid-template-columns:1fr;gap:22px}.fixtureList{grid-template-columns:1fr}.fixture{grid-template-columns:52px 1fr auto;padding:13px}.fixture .teams{font-size:10px}.agendaTools{align-items:flex-start;flex-direction:column}.resultCard{padding:18px 8px}.resultCard strong{font-size:20px}.score{font-size:30px}.sponsorGrid{grid-template-columns:1fr}footer{padding:25px 5vw;flex-wrap:wrap}footer small{order:3;width:100%}}
html {
  scroll-behavior: smooth;
}

.heroBtns {
  position: relative;
  z-index: 20;
}

.heroBtns a {
  pointer-events: auto;
}

.heroMark {
  pointer-events: none;
}

section[id] {
  scroll-margin-top: 100px;
}
/* MENU INFERIOR ROALCA */
.bottom-nav {
  position: fixed;
  bottom: 12px;
  left: 12px;
  right: 12px;
  z-index: 9999;
  display: flex;
  justify-content: space-around;
  align-items: center;
  padding: 12px 5px;
  background: #141414;
  border: 1px solid #333;
  border-radius: 18px;
  box-shadow: 0 5px 25px #000;
}

.bottom-nav a {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
  color: #aaa;
  text-decoration: none;
  font-size: 11px;
  font-weight: 700;
}

.bottom-nav a span {
  font-size: 23px;
}

.bottom-nav a:first-child {
  color: #ff168b;
}

body {
  padding-bottom: 90px;
}
.bottom-nav {
  position: fixed !important;
  top: auto !important;
  left: 12px !important;
  right: 12px !important;
  bottom: 12px !important;
  width: auto !important;
  height: 76px !important;
  display: flex !important;
  flex-direction: row !important;
  justify-content: space-around !important;
  align-items: center !important;
  padding: 6px !important;
  background: #141414 !important;
  border: 1px solid #333 !important;
  border-radius: 18px !important;
  z-index: 99999 !important;
}

.bottom-nav a {
  flex: 1 !important;
  height: 100% !important;
  display: flex !important;
  flex-direction: column !important;
  justify-content: center !important;
  align-items: center !important;
  gap: 4px !important;
  color: #aaa !important;
  text-decoration: none !important;
  font-size: 11px !important;
}

.bottom-nav a span {
  font-size: 23px !important;
}

body {
  padding-bottom: 100px !important;
}
/* NAVEGACION POR APARTADOS */
main > section {
  display: none !important;
}

body:not(:has(main > section:target)) main > #inicio,
main > section:target {
  display: block !important;
}

main > .selector {
  display: none !important;
}

body:has(#plantilla:target) main > .selector {
  display: block !important;
}


/* AJUSTE DE ESCUDOS Y PARTIDOS */
.fixture {
  display: grid;
  grid-template-columns: minmax(0,1fr) 58px minmax(0,1fr);
  gap: 10px;
  align-items: center;
}

.fixtureTeam {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  font-size: 11px;
}

.fixtureTeam.away {
  justify-content: flex-end;
  text-align: right;
}

.teamCrest {
  width: 38px;
  height: 38px;
  flex: 0 0 38px;
  display: inline-grid;
  place-items: center;
  overflow: hidden;
  border-radius: 50%;
  background: #242430;
  border: 1px solid #555;
  color: white;
}

.teamCrest img {
  display: block;
  width: 100%;
  height: 100%;
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  border-radius: 50%;
}

.fixtureScore {
  text-align: center;
  color: #ff168b;
  font-weight: 900;
}

@media(max-width:650px) {
  .fixture {
    grid-template-columns: minmax(0,1fr) 40px minmax(0,1fr);
    gap: 4px;
    padding: 11px 8px;
  }
  .teamCrest {
    width: 30px;
    height: 30px;
    flex-basis: 30px;
  }
  .fixtureTeam {
    gap: 5px;
    font-size: 9px;
  }
}

/* ESTADISTICAS JUGADORES ROALCA */
.playerStats {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 4px;
  margin-top: 18px;
  padding-top: 14px;
  border-top: 1px solid rgba(255,255,255,.12);
}

.playerStats div {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.playerStats span {
  font-size: 11px;
  color: #999;
  letter-spacing: 1px;
}

.playerStats strong {
  font-size: 20px;
  color: #fff;
}


/* =================================
   PRÓXIMOS PARTIDOS EN PORTADA
================================= */
.homePage { padding: 0; }
.homeNextSection { padding: 54px 8vw 70px; background: var(--bg); }
.homeNextHeading { display:flex; justify-content:space-between; align-items:end; gap:18px; margin-bottom:24px; }
.homeNextHeading h2 { font-size:clamp(34px,4.5vw,54px); margin:12px 0 0; }
.homeNextMatches { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:16px; }
.homeMatchCard { min-width:0; background:var(--panel); border:1px solid var(--line); border-radius:9px; padding:19px; box-shadow:var(--shadow); }
.homeMatchA { border:1px solid #ff168b; }
.homeMatchB { border:1px solid #43b66b; }
.homeMatchTop { display:flex; justify-content:space-between; gap:10px; align-items:center; color:var(--muted); font-size:9px; font-weight:900; letter-spacing:.12em; }
.homeMatchA .homeMatchTop span { color:var(--pink); }
.homeMatchB .homeMatchTop span { color:#43b66b; }
.homeMatchTop b { font-size:9px; color:var(--text); }
.homeMatchTeams { display:grid; grid-template-columns:minmax(0,1fr) auto minmax(0,1fr); align-items:center; gap:10px; margin:23px 0 18px; }
.homeMatchTeam { min-width:0; display:flex; flex-direction:column; align-items:center; text-align:center; gap:9px; }
.homeMatchTeam strong { font-size:11px; line-height:1.25; overflow-wrap:anywhere; }
.homeMatchTeam.away { text-align:center; }
.homeMatchCrest { width:52px; height:52px; display:grid; place-items:center; overflow:hidden; border-radius:50%; background:var(--panel2); border:1px solid var(--line); color:var(--text); font-weight:900; }
.homeMatchCrest img { width:100%; height:100%; object-fit:contain; }
.homeMatchScore { white-space:nowrap; font:900 32px 'Barlow Condensed',sans-serif; color:var(--text); }
.homeMatchA .homeMatchScore { color:var(--pink); }
.homeMatchB .homeMatchScore { color:#43b66b; }
.homeMatchScore i { font-style:normal; opacity:.65; padding:0 2px; }
.homeMatchMeta { border-top:1px solid var(--line); padding-top:13px; color:var(--muted); font-size:10px; line-height:1.6; text-align:center; }
.homeMatchUnavailable { color:var(--muted); font-size:12px; }
@media(max-width:650px) {
 .homeNextSection { padding:42px 5vw 55px; }
 .homeNextHeading { align-items:flex-start; flex-direction:column; }
 .homeNextMatches { grid-template-columns:1fr; gap:12px; }
 .homeMatchCard { padding:16px 13px; }
 .homeMatchTeams { gap:6px; margin:19px 0 15px; }
 .homeMatchCrest { width:44px; height:44px; }
 .homeMatchTeam strong { font-size:10px; }
 .homeMatchScore { font-size:28px; }
}

/* =========================================
   ROALCA FS · BARRA INFERIOR COMPACTA
   Ajuste final para igualar la referencia móvil
========================================= */
@media (max-width: 650px) {
  .bottom-nav {
    position: fixed !important;
    left: 12px !important;
    right: 12px !important;
    bottom: 10px !important;
    top: auto !important;
    width: auto !important;
    height: 68px !important;
    min-height: 68px !important;
    padding: 5px 3px !important;
    display: flex !important;
    flex-direction: row !important;
    justify-content: space-around !important;
    align-items: center !important;
    gap: 0 !important;
    background: #141414 !important;
    border: 1px solid #333 !important;
    border-radius: 22px !important;
    box-shadow: 0 5px 25px #000b !important;
    z-index: 99999 !important;
  }

  .bottom-nav a {
    flex: 1 1 0 !important;
    min-width: 0 !important;
    height: 100% !important;
    padding: 3px 1px !important;
    display: flex !important;
    flex-direction: column !important;
    justify-content: center !important;
    align-items: center !important;
    gap: 3px !important;
    color: #aaa !important;
    font-size: 8px !important;
    line-height: 1.1 !important;
    font-weight: 800 !important;
    letter-spacing: .035em !important;
    text-align: center !important;
    white-space: nowrap !important;
    overflow: hidden !important;
  }

  .bottom-nav a span {
    display: block !important;
    font-size: 21px !important;
    line-height: 1 !important;
    margin: 0 !important;
  }

  .bottom-nav a:first-child {
    color: #aaa !important;
  }

  body {
    padding-bottom: 86px !important;
  }
}

@media (min-width: 651px) {
  .bottom-nav {
    height: 68px !important;
    padding: 5px 8px !important;
  }
  .bottom-nav a {
    font-size: 9px !important;
    gap: 3px !important;
  }
  .bottom-nav a span {
    font-size: 21px !important;
  }
  body {
    padding-bottom: 86px !important;
  }
}

/* DATOS DEL PARTIDO EN UNA SOLA FILA: FECHA · HORA · PABELLON */
.fixtureMeta {
  grid-column: 1 / -1;
  display: flex;
  flex-wrap: nowrap;
  align-items: center;
  justify-content: flex-start;
  gap: 12px;
  min-width: 0;
  margin-top: 5px;
  color: var(--muted);
  font-size: 12px;
  line-height: 1.25;
  white-space: nowrap;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
}

.fixtureMeta::-webkit-scrollbar {
  display: none;
}

.fixtureMeta span {
  display: inline-flex;
  align-items: center;
  flex: 0 0 auto;
  gap: 3px;
  font-size: inherit;
}

@media (max-width: 650px) {
  .fixtureMeta {
    gap: 9px;
    margin-top: 7px;
    font-size: 11px;
  }
}


/* =========================================
   CLASIFICACIONES ROALCA A / ROALCA B
   Recupera el tamaño correcto de escudos y tablas
========================================= */
.classificationBlock {
  margin-top: 30px;
  padding: 20px;
  background: var(--panel);
  border: 1px solid var(--line);
  border-radius: 10px;
  overflow: hidden;
}
.classificationTitle {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  margin-bottom: 18px;
}
.classificationTitle .eyebrow {
  margin: 0 0 5px;
}
.classificationTitle h3 {
  margin: 0;
  font: 900 28px/1 'Barlow Condensed', sans-serif;
  color: var(--text);
}
.classificationTitle h3 em {
  color: var(--pink);
  font-style: normal;
}
.classificationTitle img {
  display: block;
  width: 58px;
  height: 58px;
  max-width: 58px;
  max-height: 58px;
  object-fit: contain;
  flex: 0 0 58px;
}
.classificationTableWrap {
  width: 100%;
  max-width: 100%;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  border: 1px solid var(--line);
  border-radius: 7px;
}
.classificationTable {
  width: 100%;
  min-width: 760px;
  border-collapse: collapse;
  background: var(--panel);
  color: var(--text);
  font-size: 11px;
}
.classificationTable th,
.classificationTable td {
  padding: 11px 9px;
  border-bottom: 1px solid var(--line);
  text-align: center;
  white-space: nowrap;
  font-size: 11px;
}
.classificationTable th {
  color: var(--muted);
  font-size: 9px;
  font-weight: 900;
  letter-spacing: .06em;
  background: var(--panel2);
}
.classificationTable th.teamColumn,
.classificationTable td.teamColumn,
.classificationTable td:nth-child(2) {
  text-align: left;
}
.classificationTable td:nth-child(2) {
  font-weight: 800;
}
.classificationTable tr:last-child td {
  border-bottom: 0;
}
.classificationA {
  border-top: 2px solid var(--pink);
}
.classificationB {
  border-top: 2px solid #43b66b;
}
.classificationB .classificationTitle h3 em {
  color: #43b66b;
}
@media (max-width: 650px) {
  .classificationBlock {
    margin-top: 22px;
    padding: 12px 10px;
    border-radius: 8px;
  }
  .classificationTitle {
    margin-bottom: 12px;
  }
  .classificationTitle h3 {
    font-size: 24px;
  }
  .classificationTitle img {
    width: 46px;
    height: 46px;
    max-width: 46px;
    max-height: 46px;
    flex-basis: 46px;
  }
  .classificationTable {
    min-width: 740px;
  }
  .classificationTable th,
  .classificationTable td {
    padding: 9px 7px;
    font-size: 10px;
  }
  .classificationTable th {
    font-size: 8px;
  }
}


/* CORRECCION ESTRICTA: LOGOS DENTRO DE CLASIFICACIONES */
#clasificacion .classificationBlock img,
#clasificacion .classificationTable img,
#clasificacion .classificationTableWrap img,
#clasificacion table img,
#clasificacion td img,
#clasificacion th img {
  width: 28px !important;
  height: 28px !important;
  min-width: 28px !important;
  max-width: 28px !important;
  min-height: 28px !important;
  max-height: 28px !important;
  object-fit: contain !important;
  display: inline-block !important;
  vertical-align: middle !important;
  flex: 0 0 28px !important;
}

/* El escudo decorativo del encabezado conserva un tamaño moderado */
#clasificacion .classificationTitle > img,
#clasificacion .classificationTitle img {
  width: 48px !important;
  height: 48px !important;
  min-width: 48px !important;
  max-width: 48px !important;
  min-height: 48px !important;
  max-height: 48px !important;
  flex: 0 0 48px !important;
}

/* Evita que una imagen dentro de una celda ensanche la tabla */
#clasificacion .classificationTable td,
#clasificacion .classificationTable th {
  overflow: hidden;
  vertical-align: middle;
}


/* BOTONES DE SELECCION DE EQUIPO EN ESTADISTICAS */
.statsTeamTabs {
  display: flex;
  align-items: center;
  gap: 6px;
  margin: 18px 0 22px;
  padding: 4px;
  width: fit-content;
  max-width: 100%;
  background: var(--panel);
  border: 1px solid var(--line);
  border-radius: 7px;
}
.statsTeamTabs button {
  appearance: none;
  -webkit-appearance: none;
  border: 0;
  border-radius: 5px;
  background: transparent;
  color: var(--muted);
  padding: 11px 20px;
  min-height: 40px;
  font: 900 10px/1 Inter, Arial, sans-serif;
  letter-spacing: .09em;
  cursor: pointer;
  transition: background .18s ease, color .18s ease;
}
.statsTeamTabs button.active {
  background: var(--pink);
  color: #fff;
  box-shadow: 0 5px 16px #ff168b35;
}
.statsTeamTabs button:focus-visible,
.statsTabs button:focus-visible {
  outline: 2px solid var(--pink);
  outline-offset: 2px;
}
.statsTabs {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  margin: 22px 0 18px;
}
.statsTabs button {
  border: 1px solid transparent;
  background: var(--panel);
  color: var(--muted);
  padding: 10px 13px;
  min-height: 42px;
  border-radius: 6px;
  font: 800 10px/1.2 Inter, Arial, sans-serif;
  cursor: pointer;
}
.statsTabs button.active {
  background: var(--pink);
  border-color: var(--pink);
  color: #fff;
}
@media (max-width: 650px) {
  .statsTeamTabs {
    width: 100%;
    gap: 5px;
    margin: 16px 0 18px;
  }
  .statsTeamTabs button {
    flex: 1 1 0;
    padding: 10px 12px;
    min-height: 38px;
    font-size: 10px;
  }
  .statsTabs {
    gap: 5px;
    margin: 18px 0 16px;
  }
  .statsTabs button {
    flex: 1 1 calc(50% - 5px);
    padding: 10px 8px;
    min-height: 40px;
    font-size: 9px;
  }
}


/* AJUSTE: SELECTOR ROALCA A / B EN ESTADISTICAS
   Mismo tamaño visual que el selector de plantilla */
#estadisticas .statsTeamTabs {
  width: 100% !important;
  max-width: 100% !important;
  justify-content: flex-start !important;
  gap: 5px !important;
  padding: 4px !important;
  min-height: 80px !important;
  box-sizing: border-box !important;
}
#estadisticas .statsTeamTabs button {
  flex: 0 0 auto !important;
  width: auto !important;
  min-width: 0 !important;
  min-height: 62px !important;
  padding: 17px 30px !important;
  font-size: 15px !important;
  line-height: 1.1 !important;
  border-radius: 6px !important;
}
@media (max-width: 650px) {
  #estadisticas .statsTeamTabs {
    width: 100% !important;
    min-height: 80px !important;
    gap: 5px !important;
  }
  #estadisticas .statsTeamTabs button {
    flex: 0 0 auto !important;
    min-height: 62px !important;
    padding: 17px 30px !important;
    font-size: 15px !important;
  }
}


/* PORTADA: PARTIDOS EN TARJETAS COMPACTAS COMO LA REFERENCIA */
@media (max-width: 650px) {
  .heroText > .eyebrow,
  .heroText > h1 { display: none !important; }
  .hero { padding-top: 26px !important; }
  .heroText > p:not(.eyebrow) { margin-top: 0 !important; font-size: 16px; line-height: 1.35; }
  .heroBtns { margin-top: 18px !important; }
}
.homeMatchCard { padding: 12px 14px !important; border-width: 2px !important; border-radius: 12px !important; }
.homeMatchRound { margin: 8px 0 10px !important; font: 800 17px/1.15 Inter, Arial, sans-serif !important; color: var(--text); }
.homeMatchTeams { grid-template-columns: minmax(0,1fr) 104px minmax(0,1fr) !important; gap: 8px !important; margin: 8px 0 10px !important; }
.homeMatchTeam { flex-direction: row !important; align-items: center !important; justify-content: flex-start !important; text-align: left !important; gap: 8px !important; }
.homeMatchTeam.away { flex-direction: row-reverse !important; justify-content: flex-start !important; text-align: right !important; }
.homeMatchCrest { width: 46px !important; height: 46px !important; flex: 0 0 46px !important; }
.homeMatchTeam strong { font-size: 11px !important; line-height: 1.2 !important; }
.homeMatchScore { min-width: 104px; padding: 6px 8px; border: 1px solid var(--pink); border-radius: 8px; text-align: center; font-size: 28px !important; }
.homeMatchB .homeMatchScore { border-color: #43b66b; }
.homeMatchMeta { padding-top: 9px !important; font-size: 9px !important; line-height: 1.2 !important; white-space: nowrap; overflow-x: auto; }
@media (max-width: 380px) {
  .homeMatchTeams { grid-template-columns: minmax(0,1fr) 76px minmax(0,1fr) !important; gap: 4px !important; }
  .homeMatchScore { min-width: 76px; font-size: 23px !important; }
  .homeMatchCrest { width: 38px !important; height: 38px !important; flex-basis: 38px !important; }
  .homeMatchTeam strong { font-size: 9px !important; }
}


/* =========================================
   AJUSTE BOTONES DE EQUIPO · ROALCA A / B
   Añadir AL FINAL de styles.css
========================================= */

/* ESTADISTICAS - SELECTOR DE EQUIPOS */
#estadisticas .statsTeamTabs {
  display: flex !important;
  justify-content: flex-start !important;
  align-items: center !important;
  gap: 4px !important;
  width: 100% !important;
  max-width: 640px !important;
  padding: 4px !important;
  box-sizing: border-box !important;
}

#estadisticas .statsTeamTabs > button {
  display: inline-flex !important;
  flex: 0 0 auto !important;
  width: max-content !important;
  min-width: 0 !important;
  max-width: max-content !important;
  height: auto !important;
  min-height: 0 !important;
  padding: 11px 18px !important;
  font-size: 10px !important;
  border: 0 !important;
  border-radius: 5px !important;
  white-space: nowrap !important;
}

#estadisticas .statsTeamTabs button[data-stat-team="A"].active {
  background: #ff1493 !important;
  color: #fff !important;
}

#estadisticas .statsTeamTabs button[data-stat-team="B"] {
  color: #43d66f !important;
}

#estadisticas .statsTeamTabs button[data-stat-team="B"].active {
  background: #20a94c !important;
  color: #fff !important;
}

/* AJUSTE DEFINITIVO: BOTONES ROALCA A / B EN ESTADISTICAS */

#estadisticas .statsTeamTabs button[data-stat-team] {
  flex: 0 0 auto !important;
  width: auto !important;
  min-width: 0 !important;
  max-width: none !important;
  height: 42px !important;
  min-height: 42px !important;
  padding: 10px 18px !important;
  font-size: 10px !important;
  border-radius: 6px !important;
  white-space: nowrap !important;
}

/* ROALCA A */
#estadisticas .statsTeamTabs button[data-stat-team="A"].active {
  background: #ff1493 !important;
  color: #fff !important;
}

/* ROALCA B */
#estadisticas .statsTeamTabs button[data-stat-team="B"] {
  color: #43d66f !important;
}

#estadisticas .statsTeamTabs button[data-stat-team="B"].active {
  background: #20a94c !important;
  color: #fff !important;
}

/* ESTADÍSTICAS: selector compacto definitivo */
#estadisticas .statsTeamTabs {
  display: inline-flex !important;
  width: max-content !important;
  max-width: 100% !important;
  align-self: flex-start !important;
  justify-self: start !important;
  flex: 0 0 auto !important;
  padding: 3px !important;
  gap: 2px !important;
  height: auto !important;
  min-height: 0 !important;
  background: var(--panel, #14141c) !important;
  border: 1px solid var(--line, #303039) !important;
  border-radius: 12px !important;
  box-sizing: border-box !important;
}

#estadisticas .statsTeamTabs button {
  flex: 0 0 auto !important;
  width: auto !important;
  min-width: 0 !important;
  max-width: none !important;
  height: 42px !important;
  min-height: 42px !important;
  padding: 10px 16px !important;
  border-radius: 7px !important;
  white-space: nowrap !important;
}

/* CENTRAR TEXTO ROALCA A / ROALCA B */
#estadisticas .statsTeamTabs button {
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  text-align: center !important;
}
/* =====================================================
   ROALCA FS · DASHBOARD ALINEACIÓN + MVP
   Estética negro / rosa flúor · responsive
===================================================== */
.lineupSection{overflow:hidden}
.lineupDashboard{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(290px,.75fr);gap:22px;margin-top:30px;align-items:start}
.lineupMain,.lineupSide{min-width:0}
.lineupTeamHeader{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px}
.lineupTeamBadge,.lineupRoundTag{display:inline-flex;align-items:center;gap:7px;padding:8px 12px;border:1px solid #ff168b70;border-radius:5px;background:#ff168b12;color:var(--pink);font-size:10px;font-weight:900;letter-spacing:.13em}
.lineupPitch{position:relative;min-height:520px;overflow:hidden;border:2px solid #ff168b9c;border-radius:12px;background:linear-gradient(135deg,#171720,#101016 60%,#1a111a);box-shadow:inset 0 0 50px #ff168b0b}
.pitchMarkings{position:absolute;inset:12px;border:1px solid #ff168b85;border-radius:7px;pointer-events:none}
.pitchCenterLine{position:absolute;left:0;right:0;top:50%;border-top:1px solid #ff168b85}
.pitchCenterCircle{position:absolute;width:112px;height:112px;left:50%;top:50%;transform:translate(-50%,-50%);border:1px solid #ff168b85;border-radius:50%}
.pitchTopArea,.pitchBottomArea{position:absolute;left:50%;transform:translateX(-50%);width:48%;height:17%;border:1px solid #ff168b85}
.pitchTopArea{top:0;border-top:0;border-radius:0 0 50% 50%}
.pitchBottomArea{bottom:0;border-bottom:0;border-radius:50% 50% 0 0}
.pitchTopGoal,.pitchBottomGoal{position:absolute;left:50%;transform:translateX(-50%);width:23%;height:24px;border:1px solid #ff168b85;background:#ff168b0b}
.pitchTopGoal{top:0;border-top:0}.pitchBottomGoal{bottom:0;border-bottom:0}
.lineupPlayers{position:relative;z-index:1;min-height:520px;display:flex;flex-direction:column;justify-content:space-around;align-items:center;padding:24px 12px;gap:12px}
.lineupPlaceholder{color:var(--muted);font-size:12px;text-align:center;padding:18px}
.lineupPlayer{display:flex;flex-direction:column;align-items:center;gap:5px;min-width:66px;text-align:center;color:#fff}
.lineupPlayerAvatar{width:44px;height:44px;display:grid;place-items:center;border:2px solid var(--pink);border-radius:50%;background:#15151d;color:#fff;font:900 15px 'Barlow Condensed';box-shadow:0 0 16px #ff168b45}
.lineupPlayer strong{font-size:9px;line-height:1.15;text-shadow:0 1px 5px #000;max-width:84px;overflow-wrap:anywhere}
.lineupPlayer small{color:#ff8ac5;font-size:8px;font-weight:800}
.lineupBench{margin-top:16px;padding:18px;background:var(--bg);border:1px solid var(--line);border-radius:9px}
.lineupBench h3,.lineupCoach h3{margin:0 0 12px;font:800 21px 'Barlow Condensed';letter-spacing:.05em}
#lineupBenchPlayers{display:flex;flex-wrap:wrap;gap:9px}
#lineupBenchPlayers .lineupPlayer{flex-direction:row;min-width:0;gap:7px;padding:7px 10px;background:var(--panel);border:1px solid var(--line);border-radius:7px}
#lineupBenchPlayers .lineupPlayerAvatar{width:32px;height:32px;font-size:12px}
#lineupBenchPlayers .lineupPlayer strong{max-width:none}
.lineupCoach{display:flex;gap:14px;align-items:center;margin-top:14px;padding:17px;background:linear-gradient(110deg,#ff168b18,transparent);border:1px solid #ff168b40;border-radius:9px}
.lineupCoach h3{margin:0 0 4px}.lineupCoach p,.lineupCoach small{margin:0;color:var(--muted);font-size:10px;line-height:1.5}.lineupCoachIcon{width:42px;height:42px;display:grid;place-items:center;border-radius:8px;background:#ff168b20;color:var(--pink);font-size:22px;flex:none}
.lineupSide{display:grid;gap:16px}
.lineupMatchCard,.mvpCard{padding:19px;background:var(--bg);border:1px solid var(--line);border-radius:10px;box-shadow:var(--shadow)}
.lineupMatchTeams{display:grid;grid-template-columns:minmax(0,1fr) 44px minmax(0,1fr);align-items:center;gap:8px;margin:20px 0}
.lineupMatchTeams>div{min-width:0;display:flex;flex-direction:column;align-items:center;gap:9px;text-align:center}
.lineupMatchTeams img,.lineupOpponentCrest{width:54px;height:54px;object-fit:contain;display:grid;place-items:center;border-radius:50%;background:var(--panel);border:1px solid var(--line);font-size:23px}
.lineupMatchTeams strong{font-size:10px;line-height:1.25;overflow-wrap:anywhere}
.lineupMatchScore{text-align:center;color:var(--pink);font:900 21px 'Barlow Condensed'}
.lineupMatchMeta{display:grid;gap:8px;padding-top:13px;border-top:1px solid var(--line);color:var(--muted);font-size:10px;line-height:1.4}
.mvpHeading{display:flex;align-items:center;gap:12px;margin-bottom:16px}
.mvpHeading>span{width:42px;height:42px;display:grid;place-items:center;background:#ff168b18;border-radius:9px;font-size:21px}
.mvpHeading h2{font-size:28px;margin:0 0 4px}.mvpHeading p{margin:0;color:var(--muted);font-size:10px}
.mvpPlayers{display:grid;gap:8px}
.mvpCandidate{display:flex;align-items:center;gap:10px;width:100%;padding:10px;background:var(--panel);border:1px solid var(--line);border-radius:7px;color:var(--text);text-align:left;cursor:pointer;transition:.18s}
.mvpCandidate:hover,.mvpCandidate.selected{border-color:var(--pink);background:#ff168b13}
.mvpCandidateAvatar{width:34px;height:34px;display:grid;place-items:center;flex:none;border-radius:50%;background:var(--panel2);color:var(--pink);font:900 13px 'Barlow Condensed'}
.mvpCandidate strong{font-size:11px}.mvpCandidate small{display:block;color:var(--muted);font-size:9px;margin-top:3px}
.mvpFeedback{min-height:16px;margin:10px 0 0;color:var(--pink);font-size:10px}
.mvpNavigation{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:22px}
.mvpNavCard{display:flex;flex-direction:column;align-items:center;gap:5px;padding:15px 8px;background:var(--panel);border:1px solid var(--line);border-radius:8px;color:var(--muted);cursor:pointer;transition:.18s}
.mvpNavCard>span{font-size:19px}.mvpNavCard strong{font-size:10px;letter-spacing:.06em}.mvpNavCard small{font-size:8px;letter-spacing:.1em}.mvpNavCard.active{border-color:var(--pink);background:#ff168b14;color:var(--pink)}
.mvpExtraView{margin-top:14px}.mvpRankingList{display:grid;gap:8px}.mvpRankingRow{display:grid;grid-template-columns:34px 1fr auto;align-items:center;gap:10px;padding:12px;background:var(--panel);border:1px solid var(--line);border-radius:7px}.mvpRankingRow .rankNo{color:var(--pink);font:900 20px 'Barlow Condensed'}.mvpRankingRow strong{font-size:11px}.mvpRankingRow small{display:block;color:var(--muted);font-size:9px;margin-top:3px}.mvpRankingRow b{color:var(--pink);font:900 20px 'Barlow Condensed'}
.mvpHistoryItem{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:12px;background:var(--panel);border:1px solid var(--line);border-radius:7px;margin-bottom:8px}.mvpHistoryItem strong{font-size:11px}.mvpHistoryItem small{display:block;color:var(--muted);font-size:9px;margin-top:4px}.mvpHistoryItem b{color:var(--pink);font-size:10px;text-align:right}
@media(max-width:900px){.lineupDashboard{grid-template-columns:1fr}.lineupSide{grid-template-columns:1fr 1fr;align-items:start}.lineupPitch,.lineupPlayers{min-height:480px}}
@media(max-width:650px){.lineupDashboard{gap:14px;margin-top:22px}.lineupSide{grid-template-columns:1fr}.lineupPitch,.lineupPlayers{min-height:450px}.pitchMarkings{inset:9px}.pitchCenterCircle{width:88px;height:88px}.lineupPlayerAvatar{width:39px;height:39px}.lineupPlayer{min-width:56px}.lineupPlayer strong{font-size:8px;max-width:72px}.lineupBench{padding:13px}.lineupCoach{padding:13px}.lineupMatchCard,.mvpCard{padding:15px}.mvpNavigation{gap:6px}.mvpNavCard{padding:12px 4px}.mvpNavCard strong{font-size:9px}.mvpNavCard small{font-size:7px}}


/* CORRECCION DEFINITIVA · BOTONES DE PORTADA ROALCA */
.heroBtns .btn {
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  min-height: 46px !important;
  padding: 14px 20px !important;
  border-radius: 6px !important;
  font-size: 10px !important;
  font-weight: 900 !important;
  letter-spacing: .1em !important;
  line-height: 1.2 !important;
  text-align: center !important;
  text-decoration: none !important;
  opacity: 1 !important;
  visibility: visible !important;
}

/* Boton principal: rosa fluor */
.heroBtns .btn.pink {
  background: #ff168b !important;
  background-color: #ff168b !important;
  color: #ffffff !important;
  border: 1px solid #ff168b !important;
  box-shadow: 0 8px 24px #ff168b40 !important;
}

/* Segundo boton: negro con texto blanco */
.heroBtns .btn.ghost {
  background: #141414 !important;
  background-color: #141414 !important;
  color: #ffffff !important;
  border: 1px solid #333333 !important;
  box-shadow: 0 8px 24px #00000030 !important;
}

.heroBtns .btn:hover {
  filter: brightness(1.08);
}


/* =====================================================
   ROALCA FS · CORRECCIÓN DEL DESPLEGABLE DEL MENÚ MÓVIL
   El menú queda fuera del flujo y solo aparece al abrirlo.
===================================================== */

/* Escritorio: navegación normal dentro de la cabecera */
@media (min-width: 651px) {
  #nav {
    position: static !important;
    display: flex !important;
    flex-direction: row !important;
    align-items: center !important;
    visibility: visible !important;
    opacity: 1 !important;
    pointer-events: auto !important;
    max-height: none !important;
    overflow: visible !important;
    transform: none !important;
  }
}

/* Móvil: desplegable independiente, cerrado por defecto */
@media (max-width: 650px) {
  .topbar {
    position: sticky !important;
    top: 0 !important;
    z-index: 10000 !important;
  }

  #nav {
    position: fixed !important;
    top: 66px !important;
    left: 0 !important;
    right: 0 !important;
    width: 100% !important;
    max-height: calc(100dvh - 66px) !important;
    overflow-y: auto !important;
    overscroll-behavior: contain !important;
    display: none !important;
    flex-direction: column !important;
    align-items: stretch !important;
    gap: 0 !important;
    padding: 10px 4vw 18px !important;
    margin: 0 !important;
    background: var(--panel) !important;
    border: 0 !important;
    border-bottom: 1px solid var(--line) !important;
    box-shadow: 0 14px 28px #0008 !important;
    z-index: 10001 !important;
    visibility: hidden !important;
    opacity: 0 !important;
    pointer-events: none !important;
    transform: translateY(-8px) !important;
    transition: opacity .18s ease, transform .18s ease !important;
  }

  #nav.open {
    display: flex !important;
    visibility: visible !important;
    opacity: 1 !important;
    pointer-events: auto !important;
    transform: translateY(0) !important;
  }

  #nav a {
    display: block !important;
    width: 100% !important;
    padding: 14px 8px !important;
    border-bottom: 1px solid var(--line) !important;
    color: var(--text) !important;
    font-size: 12px !important;
    line-height: 1.3 !important;
  }

  #nav a:last-child {
    border-bottom: 0 !important;
  }

  /* Evita que el menú abierto se confunda con la barra inferior fija */
  #nav.bottom-nav {
    bottom: auto !important;
    height: auto !important;
    min-height: 0 !important;
    border-radius: 0 !important;
  }

  html {
    scroll-padding-top: 76px !important;
  }

  section[id] {
    scroll-margin-top: 76px !important;
  }
}

/* HISTORICO OFICIAL DE RESULTADOS ROALCA */
.resultsTools{display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap;margin:28px 0 22px}.resultsRoundLabel{display:flex;align-items:center;gap:10px;color:var(--muted);font-size:10px;font-weight:900;letter-spacing:.1em}.resultsRoundLabel select{min-width:145px}.resultsContainer{display:grid;gap:18px}.resultsRoundHeading{display:flex;justify-content:space-between;align-items:center;color:var(--pink);font:900 20px 'Barlow Condensed';letter-spacing:.06em;margin-bottom:4px}.resultsRoundHeading span{color:var(--muted);font:700 12px Inter,Arial,sans-serif}.officialResultCard{display:grid;grid-template-columns:1fr minmax(150px,1.3fr);gap:18px;padding:22px;border:1px solid #ff168b99;border-radius:14px;background:radial-gradient(ellipse at 50% 100%,#ff168b18,transparent 55%),var(--bg);box-shadow:0 0 18px #ff168b16;position:relative;overflow:hidden}.officialResultTop{grid-column:1/-1;display:flex;align-items:center;gap:18px;border-bottom:1px solid var(--line);padding-bottom:12px}.resultTeamLabel{background:linear-gradient(110deg,#ff168b,#b90061);color:#fff;padding:8px 15px;border-radius:5px;font-weight:900;font-size:12px}.officialResultTop b{font:900 14px 'Barlow Condensed';letter-spacing:.08em}.officialResultTop time{margin-left:auto;color:var(--muted);font-size:12px}.officialResultMain{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:10px}.officialResultSide{display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center;min-width:0}.officialCrest{width:72px;height:72px;display:grid;place-items:center}.officialCrest img{width:100%;height:100%;object-fit:contain}.officialResultSide strong{font:800 13px 'Barlow Condensed';text-transform:uppercase;overflow-wrap:anywhere}.officialResultScore{font:900 clamp(34px,5vw,58px) 'Barlow Condensed';color:var(--pink);white-space:nowrap}.officialResultScore i{font-style:normal;color:var(--text)}.officialScorers{border-left:2px solid var(--pink);padding:4px 0 4px 18px;min-width:0}.officialScorers h4{margin:0 0 9px;background:linear-gradient(90deg,#ff168b,#b90061);color:#fff;border-radius:30px;padding:8px 12px;text-align:center;font:900 12px 'Barlow Condensed';letter-spacing:.05em}.officialScorers ul{list-style:none;padding:0;margin:0}.officialScorers li{font-size:12px;font-weight:700;padding:5px 2px;border-bottom:1px solid var(--line)}.officialScorers p{color:var(--muted);font-size:12px}.allResultsList{display:grid;gap:10px}.allResultMatch{padding:14px 16px;border:1px solid var(--line);background:var(--bg);border-radius:8px}.allResultMatch.ourResultMatch{border-color:#ff168b99;box-shadow:0 0 12px #ff168b12}.allResultDivision{display:block;color:var(--pink);font-size:9px;font-weight:900;letter-spacing:.12em;margin-bottom:9px}.allResultTeams{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;gap:12px}.allResultTeam{display:flex;align-items:center;gap:9px;min-width:0;font-size:11px}.allResultTeam span{width:35px;height:35px;display:grid;place-items:center;flex:none}.allResultTeam img{width:100%;height:100%;object-fit:contain}.allResultTeam b{overflow-wrap:anywhere}.allResultTeam.away{justify-content:flex-end;text-align:right}.allResultScore{color:var(--pink);font:900 22px 'Barlow Condensed';white-space:nowrap}.allResultScorers{margin-top:10px;color:var(--muted);font-size:11px;line-height:1.6}.allResultScorers b{color:var(--pink)}
@media(max-width:650px){.resultsTools{align-items:flex-start;flex-direction:column}.resultsTeamTabs{max-width:100%;width:100%}.resultsTeamTabs button{flex:1;padding:10px 8px;font-size:9px}.officialResultCard{grid-template-columns:1fr;padding:15px;gap:12px}.officialResultTop{gap:9px;flex-wrap:wrap}.resultTeamLabel{padding:7px 10px;font-size:10px}.officialResultTop b{font-size:12px}.officialResultTop time{font-size:10px}.officialResultMain{gap:6px}.officialCrest{width:55px;height:55px}.officialResultSide strong{font-size:11px}.officialResultScore{font-size:38px}.officialScorers{border-left:0;border-top:2px solid var(--pink);padding:12px 0 0}.officialScorers li{font-size:12px}.allResultTeams{gap:6px}.allResultTeam{font-size:9px;gap:5px}.allResultTeam span{width:28px;height:28px}.allResultScore{font-size:18px}.allResultMatch{padding:12px 10px}}

/* RESULTADOS: identidad cromática diferenciada Roalca A / B */
.resultsContainer.theme-A{--result-accent:#ff168b;--result-accent-dark:#b90061;--result-glow:#ff168b22}
.resultsContainer.theme-B{--result-accent:#19f545;--result-accent-dark:#00a82a;--result-glow:#19f54522}
.resultsContainer.theme-ALL{--result-accent:#ff168b;--result-accent-dark:#b90061;--result-glow:#ff168b18}
.resultsContainer.theme-A .officialResultCard,.resultsContainer.theme-B .officialResultCard{border-color:color-mix(in srgb,var(--result-accent) 65%,transparent);background:radial-gradient(ellipse at 50% 100%,var(--result-glow),transparent 55%),var(--bg);box-shadow:0 0 18px var(--result-glow)}
.resultsContainer.theme-A .resultTeamLabel,.resultsContainer.theme-A .officialScorers h4,.resultsContainer.theme-B .resultTeamLabel,.resultsContainer.theme-B .officialScorers h4{background:linear-gradient(110deg,var(--result-accent),var(--result-accent-dark))}
.resultsContainer.theme-A .officialResultScore,.resultsContainer.theme-A .officialScorers,.resultsContainer.theme-B .officialResultScore,.resultsContainer.theme-B .officialScorers{color:var(--result-accent)}
.resultsContainer.theme-A .officialScorers,.resultsContainer.theme-B .officialScorers{border-color:var(--result-accent)}
.resultsContainer.theme-A .officialResultScore,.resultsContainer.theme-B .officialResultScore{color:var(--result-accent)}
.resultsContainer.theme-ALL .divisionAResult{--result-accent:#ff168b;--result-glow:#ff168b18}
.resultsContainer.theme-ALL .divisionBResult{--result-accent:#19f545;--result-glow:#19f54518}
.resultsContainer.theme-ALL .allResultMatch.ourResultMatch{border-color:color-mix(in srgb,var(--result-accent) 65%,transparent);box-shadow:0 0 12px var(--result-glow)}
.resultsContainer.theme-ALL .allResultDivision,.resultsContainer.theme-ALL .allResultScore,.resultsContainer.theme-ALL .allResultScorers b{color:var(--result-accent)}
