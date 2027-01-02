const D = window.ROALCA_DATA;

let team = "A";
let position = "Todos";
let agendaTeam = "A";
let agendaMode = "roalca";
let stat = "goals";

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

/* =================================
   CLASIFICACIONES OFICIALES
================================= */

const classificationA = [
  { name:"WWW.ROALCAFUTBOLSALA.COM", pts:16, pj:6, g:5, e:1, p:0, gf:36, gc:19, form:["G","G","G","E","G","G"], san:0 },
  { name:"GAGO,S PIZZA-IMPALA TATOO", pts:14, pj:6, g:4, e:2, p:0, gf:21, gc:12, form:["G","E","G","E","G","G"], san:0 },
  { name:"LA BORDALETA", pts:12, pj:6, g:4, e:0, p:2, gf:34, gc:23, form:["G","P","G","G","G","P"], san:0 },
  { name:"SERESANT F.S", pts:10, pj:6, g:3, e:1, p:2, gf:19, gc:13, form:["G","G","P","E","P","G"], san:0 },   
  { name:"CDE DEVILS R.M ESTUDIO DE ARQUITECTURA", pts:8, pj:6, g:2, e:2, p:2, gf:20, gc:15, form:["P","E","P","E","G","G"], san:0 },  
  { name:"CLUB INDEPENDIENTE F.S.", pts:7, pj:6, g:2, e:1, p:3, gf:26, gc:21, form:["G","P","P","E","G","P"], san:0 },
  { name:"PERLITAS UNITED", pts:7, pj:6, g:2, e:1, p:3, gf:16, gc:26, form:["P","G","G","E","P","P"], san:0 },
  { name:"ROCKET-DENAPOLE FC.F", pts:6, pj:6, g:2, e:0, p:4, gf:15, gc:22, form:["P","P","G","G","P","P"], san:0 },
  { name:"CHARNALS F.C", pts:3, pj:6, g:1, e:0, p:5, gf:10, gc:37, form:["P","G","P","P","P","P"], san:0 },
  { name:"EUROCOSLADA FS", pts:3, pj:6, g:1, e:0, p:5, gf:19, gc:28, form:["P","P","P","P","P","G"], san:0 },
];

const classificationB = [
  { name:'WWW.ROALCAFUTBOLSALA.COM "B"', pts:16, pj:6, g:5, e:1, p:0, gf:34, gc:13, form:["G","G","G","G","E","G"], san:0 },
  { name:"SPARTA CALATRAVA FOOTBALL CLUB", pts:15, pj:5, g:5, e:0, p:0, gf:44, gc:8, form:["G","G","G","G","G"], san:0 },
  { name:"DESDE CERO F.C", pts:15, pj:6, g:5, e:0, p:1, gf:24, gc:10, form:["G","G","G","P","G","G"], san:0 },
  { name:"CUBATASARAY F.C", pts:9, pj:5, g:3, e:0, p:2, gf:23, gc:16, form:["G","P","G","G","P"], san:0 },
  { name:"TEAM PPLU", pts:9, pj:5, g:3, e:0, p:2, gf:25, gc:16, form:["P","G","G","P","G"], san:0 },    
  { name:"ROUSILLON", pts:7, pj:6, g:2, e:1, p:3, gf:18, gc:25, form:["P","P","G","G","E","P"], san:0 },
  { name:"CASTILLA 2.0 LAST DANCE", pts:6, pj:6, g:2, e:0, p:4, gf:11, gc:20, form:["P","P","G","P","G","G"], san:0 },
  { name:"C.D SORDOS DE COSLADA", pts:6, pj:5, g:2, e:0, p:3, gf:18, gc:21, form:["G","P","P","G","P"], san:0 },  
  { name:"CENTOLLOS FURIOSOS", pts:3, pj:5, g:1, e:0, p:4, gf:24, gc:15, form:["P","P","P","P","G"], san:0 },   
  { name:"TALLERES LIJAI PIM PAM F.S", pts:3, pj:6, g:1, e:0, p:5, gf:21, gc:50, form:["G","P","P","P","P"], san:0 },
  { name:"LOS CREKIS", pts:0, pj:5, g:0, e:0, p:5, gf:7, gc:55, form:["P","P","P","P","P"], san:0 },
  { name:"TOIS", pts:0, pj:0, g:0, e:0, p:0, gf:0, gc:0, form:[], san:0 },                                                                     
];

function renderClassification(target, rows) {
  const container = $(target);
  if (!container) return;

  container.innerHTML = rows.map((r, i) => {
    const isRoalca = isRoalcaTeam(r.name);
    const form = (r.form || []).map(result => {
      const label = result === "G" ? "Victoria" :
                    result === "E" ? "Empate" : "Derrota";
      const cls = result === "G" ? "win" :
                  result === "E" ? "draw" : "loss";
      return `<span class="formResult ${cls}" title="${label}">${result}</span>`;
    }).join("");

    return `
      <tr class="${isRoalca ? "roalcaClassificationRow" : ""}">
        <td class="rank">${i + 1}</td>
        <td class="classificationTeam">
          <span class="classificationCrest">${crestHtml(r.name)}</span>
          <span>${shortName(r.name)}</span>
        </td>
        <td class="points">${r.pts}</td>
        <td>${r.pj}</td>
        <td>${r.g}</td>
        <td>${r.e}</td>
        <td>${r.p}</td>
        <td>${r.gf}</td>
        <td>${r.gc}</td>
        <td><div class="formList">${form || "—"}</div></td>
        <td>${r.san}</td>
      </tr>
    `;
  }).join("");
}

function renderClassifications() {
  renderClassification("#classificationA", classificationA);
  renderClassification("#classificationB", classificationB);
}


/* =================================
   CENTRO DE COMPETICIÓN · SEIS DIVISIONES
   Datos transcritos de los documentos oficiales facilitados.
================================= */
const leagueData = {
  honor: {
    title: "DIVISIÓN DE HONOR", eyebrow: "SENIOR SALA", round: 7, date: "12/12/2026", standings: classificationA,
    results: [
      ["PERLITAS UNITED",2,5,"WWW.ROALCAFUTBOLSALA.COM"],
      ["SERESANT F.S",1,2,"GAGO,S PIZZA-IMPALA TATOO"],
      ["CHARNALS F.C",2,11,"CLUB INDEPENDIENTE F.S."],
      ["EUROCOSLADA FS",3,4,"CDE DEVILS R.M ESTUDIO DE ARQUITECTURA"],
      ["LA BORDALETA",8,1,"ROCKET-DENAPOLE FC.F"]
    ]
  },
  plata: {
    title: "PLATA", eyebrow: "SENIOR SALA", round: 7, date: "12/12/2026",
    standings: [
      ["SAD CIUHOY",13,6,4,1,1,34,21,"GGGPG"],["DOMINGOL",12,6,4,0,2,32,29,"PPGGG"],["TIKI TANGA F.S",12,6,4,0,2,22,18,"GGGPG"],["KAOS F.S.",10,6,3,1,2,19,10,"GPGPG"],["OPORTI F.S",9,6,3,0,3,23,12,"GPPGP"],["PISTAS FS",9,6,3,0,3,22,20,"PGGPP"],["RANGER FUTSAL",9,6,3,0,3,17,19,"GPPGG"],["JBOSS",9,6,3,0,3,18,26,"PGPGP"],["PARQUE HENARES F.C",6,6,2,0,4,17,27,"PGPGP"],["DISTRITO ELITE",0,6,0,0,6,16,38,"PPPPP"]
    ].map(x=>({name:x[0],pts:x[1],pj:x[2],g:x[3],e:x[4],p:x[5],gf:x[6],gc:x[7],form:x[8].split(""),san:0})),
    results: [["PISTAS FS",4,7,"TIKI TANGA F.S"],["SAD CIUHOY",4,3,"OPORTI F.S"],["DOMINGOL",10,5,"JBOSS"],["KAOS F.S.",5,4,"DISTRITO ELITE"],["PARQUE HENARES F.C",0,2,"RANGER FUTSAL"]]
  },
  bronce: {
    title: "BRONCE", eyebrow: "SENIOR SALA", round: 7, date: "12/12/2026",
    standings: [
      ["PITICLUB F.S",16,6,5,1,0,31,18,"GEGGG"],["ALBERTO MORENO INSTALACIONES",13,5,4,1,0,24,13,"GGEGG"],["HENARES FS",9,5,3,0,2,27,15,"GPGPG"],["ADEMAR COSLADA",9,5,3,0,2,24,13,"GGGPP"],["LA Ü",8,6,2,2,2,21,22,"PEGEP"],["ANDAMORULETA F.C",7,5,2,1,2,14,15,"PGEGP"],["SE QUEDA F.S.",6,4,2,0,2,13,14,"PPGG"],["UNION MADRID",3,6,1,0,5,18,27,"PPPPG"],["SCHALKE",3,4,1,0,3,6,17,"PGPP"],["RESACAS F.C",1,6,0,1,5,4,28,"PPPEP"]
    ].map(x=>({name:x[0],pts:x[1],pj:x[2],g:x[3],e:x[4],p:x[5],gf:x[6],gc:x[7],form:x[8].split(""),san:0})),
    results: [["RESACAS F.C",0,5,"UNION MADRID"],["SE QUEDA F.S.",4,1,"LA Ü"],["ALBERTO MORENO INSTALACIONES",4,0,"ANDAMORULETA F.C"],["HENARES FS",null,null,"ADEMAR COSLADA"],["PITICLUB F.S",4,1,"SCHALKE"]]
  },
  afA: {
    title: "AFICIONADOS A", eyebrow: "SENIOR SALA · GRUPO A", round: 7, date: "12/12/2026", standings: classificationB,
    results: [["ROUSILLON",5,5,'WWW.ROALCAFUTBOLSALA.COM "B"'],["TALLERES LIJAI PIM PAM F.S",0,11,"DESDE CERO F.C"],["TOIS",null,null,"CENTOLLOS FURIOSOS"],["CASTILLA 2.0 LAST DANCE",3,2,"C.D SORDOS DE COSLADA"],["CUBATASARAY F.C",8,3,"TEAM PPLU"],["LOS CREKIS",0,15,"SPARTA CALATRAVA FOOTBALL CLUB"]]
  },
  afB: {
    title: "AFICIONADOS B", eyebrow: "SENIOR SALA · GRUPO B", round: 7, date: "12/12/2026",
    standings: [
      ["MAHOUCHESTER CITY",18,6,6,0,0,30,11,"GGGGG"],["TETEO F.C",15,6,5,0,1,38,14,"GGGGG"],["PROPENSOS F.S",15,6,5,0,1,27,14,"GGGGP"],["F.S CORPA",14,6,4,2,0,23,10,"GGE EG".replace(/ /g,"")],["VIEJA GUARDIA FUTSAL",7,6,2,1,3,12,18,"PGE PG".replace(/ /g,"")],["PESCADOS Y MARISCOS AG",7,6,2,1,3,16,21,"PGGEP"],["REAL ATLETICO BURGER BUEY",6,6,2,0,4,15,30,"PPGGP"],["CHETOS F.S",6,6,2,0,4,20,21,"GPPPP"],["LA PANZA ME AVANZA",6,6,2,0,4,16,24,"PPPGG"],["ASTON BIRRA",6,6,2,0,4,8,15,"GPPPP"],["DEPORTIVO CORIALES FUTSAL",3,6,1,0,5,17,23,"PPPPP"],["TU PADRE TEAM",3,6,1,0,5,16,37,"PPPPG"]
    ].map(x=>({name:x[0],pts:x[1],pj:x[2],g:x[3],e:x[4],p:x[5],gf:x[6],gc:x[7],form:x[8].split(""),san:0})),
    results: [["PESCADOS Y MARISCOS AG",3,5,"VIEJA GUARDIA FUTSAL"],["REAL ATLETICO BURGER BUEY",0,5,"F.S CORPA"],["TU PADRE TEAM",4,3,"CHETOS F.S"],["ASTON BIRRA",2,3,"LA PANZA ME AVANZA"],["DEPORTIVO CORIALES FUTSAL",2,4,"TETEO F.C"],["MAHOUCHESTER CITY",5,3,"PROPENSOS F.S"]]
  },
  super30: {
    title: "SÚPER 30", eyebrow: "SENIOR SALA", round: 8, date: "12/12/2026",
    standings: [
      ["CELTA SANFER-BAR EL CURRO",16,6,5,1,0,27,12,"GGGGE"],["SHAONA INMOVELILLA F.S",13,7,4,1,2,30,20,"GGPEG"],["COSLADA LEGENDS",13,6,4,1,1,31,20,"GGGGE"],["POMPITOMOYO",12,6,4,0,2,51,21,"GGPGG"],["EL PORTAL",11,6,3,2,1,20,16,"GPGEE"],["ATHLETIC 04",7,6,2,1,3,32,39,"PGGPE"],["RAYO COSLADA",6,5,2,0,3,12,12,"GGPPP"],["AMBIZURDOS F.S.",0,6,0,0,6,14,42,"PPPPP"],["REAL 30 F.C.",0,6,0,0,6,13,48,"PPPPP"]
    ].map(x=>({name:x[0],pts:x[1],pj:x[2],g:x[3],e:x[4],p:x[5],gf:x[6],gc:x[7],form:x[8].split(""),san:0})),
    results: [["DESCANSA",null,null,"SHAONA INMOVELILLA F.S"],["ATHLETIC 04",null,null,"RAYO COSLADA"],["COSLADA LEGENDS",null,null,"EL PORTAL"],["POMPITOMOYO",null,null,"CELTA SANFER-BAR EL CURRO"],["REAL 30 F.C.",null,null,"AMBIZURDOS F.S."]]
  }
};

// Horarios oficiales de la siguiente jornada (Jornada 7; Súper 30 Jornada 8).
const leagueSchedules = {
  honor: [
    ["WWW.ROALCAFUTBOLSALA.COM","09/01/2027","18:30","ROCKET-DENAPOLE FC.F","JUSTO GOMEZ SALTO"],
    ["CDE DEVILS R.M ESTUDIO DE ARQUITECTURA","09/01/2027","19:30","LA BORDALETA","JUSTO GOMEZ SALTO"],
    ["GAGO,S PIZZA-IMPALA TATOO","09/01/2027","20:00","CHARNALS F.C","VALLEAGUADO P-2"],
    ["PERLITAS UNITED","09/01/2027","20:30","SERESANT F.S","JUSTO GOMEZ SALTO"],
    ["CLUB INDEPENDIENTE F.S.","10/01/2027","11:00","EUROCOSLADA FS","EL CERRO"]
  ],
  plata: [
    ["TIKI TANGA F.S","09/01/2027","19:00","RANGER FUTSAL","VALLEAGUADO P-2"],
    ["OPORTI F.S","10/01/2027","11:00","DOMINGOL","CAMINO DE LA HUERTA"],
    ["JBOSS","10/01/2027","15:30","KAOS F.S.","CAMINO DE LA HUERTA"],
    ["DISTRITO ELITE","10/01/2027","16:30","PARQUE HENARES F.C","CAMINO DE LA HUERTA"],
    ["PISTAS FS","10/01/2027","17:30","SAD CIUHOY","CAMINO DE LA HUERTA"]
  ],
  bronce: [
    ["LA Ü","09/01/2027","15:30","ALBERTO MORENO INSTALACIONES","EL CERRO"],
    ["ANDAMORULETA F.C","10/01/2027","10:00","HENARES FS","EL CERRO"],
    ["UNION MADRID","10/01/2027","13:15","SCHALKE","EL CERRO"],
    ["ADEMAR COSLADA","10/01/2027","15:00","PITICLUB F.S","VALLEAGUADO P-3"],
    ["RESACAS F.C","10/01/2027","18:30","SE QUEDA F.S.","CAMINO DE LA HUERTA"]
  ],
  afA: [
    ["DESDE CERO F.C","09/01/2027","—","TOIS","Campo pendiente de asignar"],
    ["ROUSILLON","09/01/2027","16:30","TALLERES LIJAI PIM PAM F.S","EL CERRO"],
    ["C.D SORDOS DE COSLADA","09/01/2027","17:45","CUBATASARAY F.C","EL CERRO"],
    ["CENTOLLOS FURIOSOS","10/01/2027","12:00","CASTILLA 2.0 LAST DANCE","CAMINO DE LA HUERTA"],
    ['WWW.ROALCAFUTBOLSALA.COM "B"',"10/01/2027","12:15","SPARTA CALATRAVA FOOTBALL CLUB","EL CERRO"],
    ["TEAM PPLU","10/01/2027","17:15","LOS CREKIS","VALLEAGUADO P-3"]
  ],
  afB: [
    ["TETEO F.C","09/01/2027","16:00","MAHOUCHESTER CITY","JUSTO GOMEZ SALTO"],
    ["F.S CORPA","09/01/2027","18:45","TU PADRE TEAM","EL CERRO"],
    ["PESCADOS Y MARISCOS AG","10/01/2027","10:00","REAL ATLETICO BURGER BUEY","CAMINO DE LA HUERTA"],
    ["VIEJA GUARDIA FUTSAL","10/01/2027","13:00","PROPENSOS F.S","CAMINO DE LA HUERTA"],
    ["LA PANZA ME AVANZA","10/01/2027","15:30","DEPORTIVO CORIALES FUTSAL","EL CERRO"],
    ["CHETOS F.S","10/01/2027","16:00","ASTON BIRRA","VALLEAGUADO P-3"]
  ],
  super30: [
    ["DESCANSA","—","—","SHAONA INMOVELILLA F.S","—"],
    ["COSLADA LEGENDS","09/01/2027","15:00","EL PORTAL","JUSTO GOMEZ SALTO"],
    ["POMPITOMOYO","10/01/2027","16:30","CELTA SANFER-BAR EL CURRO","JUSTO GOMEZ SALTO"],
    ["REAL 30 F.C.","10/01/2027","17:45","AMBIZURDOS F.S.","EL CERRO"],
    ["ATHLETIC 04","10/01/2027","18:45","RAYO COSLADA","EL CERRO"]
  ]
};

let activeLeague = "honor";
function renderLeagueHub() {
  const data = leagueData[activeLeague];
  if (!data) return;
  $("#leagueTitle").textContent = data.title;
  $("#leagueEyebrow").textContent = data.eyebrow;
  $("#leagueRoundLabel").textContent = `JORNADA ${data.round} · ${data.date}`;
  $("#leagueResultsDate").textContent = `JORNADA ${data.round}`;
  const body = $("#leagueClassification");
  body.innerHTML = data.standings.map((r,i) => {
    const form = (r.form || []).map(v => `<span class="formResult ${v === "G" ? "win" : v === "E" ? "draw" : "loss"}" title="${v === "G" ? "Victoria" : v === "E" ? "Empate" : "Derrota"}">${v}</span>`).join("");
    const roalca = isRoalcaTeam(r.name);
    return `<tr class="${roalca ? "roalcaClassificationRow" : ""}"><td class="rank">${i+1}</td><td class="classificationTeam"><span class="classificationCrest">${crestHtml(r.name)}</span><span>${shortName(r.name)}</span></td><td class="points">${r.pts}</td><td>${r.pj}</td><td>${r.g}</td><td>${r.e}</td><td>${r.p}</td><td>${r.gf}</td><td>${r.gc}</td><td><div class="formList">${form || "—"}</div></td><td>${r.san ?? 0}</td></tr>`;
  }).join("");
  $("#leagueResults").innerHTML = data.results.map(m => {
    const pending = m[1] == null || m[2] == null;
    const roalca = isRoalcaTeam(m[0]) || isRoalcaTeam(m[3]);
    return `<article class="leagueResult ${roalca ? "ourLeagueResult" : ""}"><div class="leagueResultTeam home"><span class="leagueResultCrest">${crestHtml(m[0])}</span><b>${shortName(m[0])}</b></div><strong>${pending ? "—" : `${m[1]} - ${m[2]}`}</strong><div class="leagueResultTeam away"><span class="leagueResultCrest">${crestHtml(m[3])}</span><b>${shortName(m[3])}</b></div></article>`;
  }).join("");
  const schedule = leagueSchedules[activeLeague] || [];
  $("#leagueScheduleDate").textContent = `JORNADA ${data.round}`;
  $("#leagueSchedule").innerHTML = schedule.map(m => {
    const home = m[0] === "DESCANSA";
    return `<article class="leagueScheduleItem"><div class="leagueScheduleTeam"><span class="leagueScheduleCrest">${crestHtml(m[0])}</span><b>${shortName(m[0])}</b></div><div class="leagueScheduleWhen">${m[1]}<strong>${m[2]}</strong></div><div class="leagueScheduleTeam away"><b>${shortName(m[3])}</b><span class="leagueScheduleCrest">${crestHtml(m[3])}</span></div><div class="leagueScheduleVenue"><b>CAMPO:</b> ${m[4]}</div></article>`;
  }).join("");
  $$('[data-league]').forEach(btn => btn.classList.toggle("active", btn.dataset.league === activeLeague));
}
$$('[data-league]').forEach(btn => btn.addEventListener('click', () => { activeLeague = btn.dataset.league; renderLeagueHub(); }));

/* =================================
   PLANTILLAS
================================= */

function renderPlayers() {
  const list = D.teams[team].players.filter(
    p => position === "Todos" || p.position === position
  );

  $("#rosterCount").textContent = list.length + " JUGADORES";

  $("#playersGrid").innerHTML = list.map(p => `
    <article class="player">
      ${p.photo
        ? `<img src="${p.photo}" alt="${p.name}" loading="lazy">`
        : `<div class="avatar">${p.number}</div>`
      }
      <div class="playerInfo">
        <small>#${String(p.number).padStart(2,"0")} · ${p.position.toUpperCase()}</small>
        <h3>${p.name}</h3>
        <div class="playerStats">
          <div><span>PJ</span><strong>${p.stats?.pj ?? 0}</strong></div>
          <div>
            <span>${p.position === "Portero" ? "G.E" : "GOL"}</span>
            <strong>${p.position === "Portero" ? -Math.abs(p.stats?.gol ?? 0) : (p.stats?.gol ?? 0)}</strong>
          </div>
          <div><span>AST</span><strong>${p.stats?.ast ?? 0}</strong></div>
          <div><span>TA</span><strong>${p.stats?.ta ?? 0}</strong></div>
          <div><span>TR</span><strong>${p.stats?.tr ?? 0}</strong></div>
        </div>
      </div>
    </article>
  `).join("") || '<div class="empty">Todavía no hay jugadores cargados.</div>';

  $("#positionFilters").style.display = "flex";
}

/* =================================
   ESCUDOS Y EQUIPOS
================================= */

function shortName(name) {
  return String(name || "")
    .replace('WWW.ROALCAFUTBOLSALA.COM "B"', 'ROALCA B')
    .replace('WWW.ROALCAFUTBOLSALA.COM', 'ROALCA A')
    .replace(/\b(F\.S\.|F\.C\.|FS|FC|F\.S|F\.C)\b/gi, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function initials(name) {
  let n = shortName(name)
    .replace(/[^A-ZÁÉÍÓÚÜÑ0-9 ]/gi, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  return (n.length > 1 ? n[0][0] + n[1][0] : n[0]?.slice(0,2) || '??').toUpperCase();
}

function isRoalca(name) {
  return name.includes('WWW.ROALCAFUTBOLSALA.COM');
}

function isRoalcaTeam(name) {
  return isRoalca(name);
}

function crestPath(name) {
  const n = String(name || "").toLowerCase();

  if (isRoalca(name)) return "escudo-roalca.png";

  const escudos = [
    ["devil", "cde-devils.png"],
    ["charnals", "charnals-fc.png"],
    ["independiente", "club-independiente-fs.png"],
    ["eurocoslada", "eurocoslada-fs.png"],
    ["bordaleta", "la-bordaleta.png"],
    ["perlitas", "perlitas-united.png"],
    ["rocket", "rocket-fc.png"],
    ["seresant", "seresant-fs.png"],
    ["gago", "union-fs-coslada-gagos.png"],
    ["impala", "union-fs-coslada-gagos.png"],
    ["castilla", "01 Castillo 2.0 escudo.png"],
    ["centollos", "02 Centollos Furiosos escudo.png"],
    ["cubatasaray", "03 Cubatasaray F.C.png"],
    ["desde cero", "04 Desde Cero F.C Escudo.png"],
    ["crekis", "04 Los Crekis escudo.png"],
    ["rousillon", "06 Rousillon Escudo.png"],
    ["sparta", "06 Saparta Calatrava escudo.png"],
    ["talleres lijai", "08 Talleres Lijai escudo.png"],
    ["tois", "10 Los Tois Futsal escudo.png"],
    ["pplu", "11 Team Pplu escudo.png"],
    ["sordos", "11 CD Sordos escudo.jpg"],
    ["domingol", "domingol.png"],
    ["oporti", "oporti-fs.png"],
    ["ranger", "ranger-futsal.png"],
    ["sad ciuhoy", "sad-ciuhoy.png"],
    ["tiki tanga", "tiki-tanga.png"],
    ["jboss", "jboss.png"],
    ["andamoruleta","andamoruleta.png"],
    ["henares fs","henares.png"],
    ["piticlub","piticlub.png"],
    ["ademar","ademar-coslada.png"],
    ["mahouchester", "mahouchester.png"],
    ["teteo", "teteo.png"],
    ["propensos", "propensos.png"],
    ["corpa", "corpa.png"],
    ["viejaguardia", "viejaguardia.png"],
    ["vieja guardia", "viejaguardia.png"],
    ["pescados", "agoscados.png"],
    ["mariscos", "agoscados.png"],
    ["real atletico", "realatletico.png"],
    ["burger buey", "realatletico.png"],
    ["chetos", "chetos.png"],
    ["la panza", "lpma.png"],
    ["aston birra", "astonbirra.png"],
    ["coriales", "coriales.png"],
    ["tu padre", "tupadreateam.png"]
  ];

  const encontrado = escudos.find(e => n.includes(e[0]));
  return encontrado ? "assets/escudos/" + encontrado[1] : "";
}

function crestHtml(name) {
  const path = crestPath(name);
  return path
    ? `<img src="${path}" alt="${shortName(name)}">`
    : initials(name);
}

/* =================================
   CALENDARIO
================================= */

const fixtureDetails = {
  A: {
    1: [
      ["17/10/2026", "19:30", "Valleaguado P-2"],
      ["18/10/2026", "18:45", "Justo Gómez Salto"],
      ["18/10/2026", "17:45", "Justo Gómez Salto"],
      ["18/10/2026", "12:15", "Valleaguado P-2"],
      ["17/10/2026", "18:30", "Valleaguado P-2"]
    ],
    2: [
      ["25/10/2026", "09:30", "Justo Gómez Salto"],
      ["24/10/2026", "16:45", "Valleaguado P-2"],
      ["24/10/2026", "18:00", "Valleaguado P-2"],
      ["24/10/2026", "19:00", "Valleaguado P-2"],
      ["25/10/2026", "19:15", "El Cerro"]
    ],
    3: [
      ["08/11/2026", "19:15", "Camino de la Huerta"],
      ["07/11/2026", "18:15", "Valleaguado P-3"],
      ["08/11/2026", "16:00", "Valleaguado P-2"],
      ["08/11/2026", "16:30", "Justo Gómez Salto"],
      ["07/11/2026", "19:15", "Valleaguado P-3"]
    ],
    4: [
      ["14/11/2026", "17:15", "El Cerro"],
      ["14/11/2026", "19:45", "Valleaguado P-3"],
      ["14/11/2026", "16:00", "El Cerro"],
      ["15/11/2026", "19:15", "El Cerro"],
      ["15/11/2026", "11:00", "El Cerro"]
    ],
    5: [
      ["19/12/2026", "17:00", "El Cerro"],
      ["20/12/2026", "13:00", "El Cerro"],
      ["19/12/2026", "16:00", "El Cerro"],
      ["20/12/2026", "18:45", "Valleaguado P-3"],
      ["20/12/2026", "19:30", "Valleaguado P-3"]
    ],      
    6: [
      ["12/12/2026", "15:00", "Justo Gómez Salto"],
      ["13/12/2026", "13:00", "Camino de la Huerta"],
      ["13/12/2026", "20:30", "Valleaguado P-2"],
      ["13/12/2026", "10:00", "Justo Gómez Salto"],
      ["13/12/2026", "15:00", "El Cerro"]
    ],
    7: [
      ["09/01/2027", "20:30", "Justo Gómez Salto"],
      ["09/01/2027", "20:00", "Valleaguado P-2"],
      ["10/01/2027", "11:00", "El Cerro"],
      ["09/01/2027", "19:30", "Justo Gómez Salto"],
      ["09/01/2027", "18:30", "Justo Gómez Salto"]  
    ],   
  },
  B: {
    1: [
      ["17/10/2026", "16:00", "Valleaguado P-3"],
      ["18/10/2026", "16:00", "Camino de la Huerta"],
      ["18/10/2026", "12:30", "Camino de la Huerta"],
      ["18/10/2026", "15:00", "Camino de la Huerta"],
      ["17/10/2026", "17:30", "Camino de la Huerta"],
      ["18/10/2026", "11:30", "Camino de la Huerta"]
    ],
    2: [
      ["25/10/2026", "12:45", "El Cerro"],
      ["24/10/2026", "17:00", "Camino de la Huerta"],
      ["24/10/2026", "16:00", "Camino de la Huerta"],
      ["24/10/2026", "15:00", "Camino de la Huerta"],
      ["25/10/2026", "19:15", "Camino de la Huerta"],
      ["25/10/2026", "20:15", "Camino de la Huerta"]
    ],
    3: [
      ["08/11/2026", "11:30", "El Cerro"],
      ["08/11/2026", "18:45", "El Cerro"],
      ["08/11/2026", "16:30", "El Cerro"],
      null,
      ["08/11/2026", "17:30", "El Cerro"],
      ["08/11/2026", "12:30", "El Cerro"]
    ],
    4: [
      ["14/11/2026", "17:00", "Camino de la Huerta"],
      ["14/11/2026", "18:00", "Camino de la Huerta"],
      ["14/11/2026", "19:00", "Camino de la Huerta"],
      null,
      ["15/11/2026", "17:15", "Valleaguado P-2"],
      ["14/11/2026", "20:00", "Camino de la Huerta"]
    ],
    5: [
      ["19/12/2026", "19:00", "Camino de la Huerta"],
      ["20/12/2026", "12:30", "Camino de la Huerta"],
      null,
      ["20/12/2026", "15:00", "Valleaguado P-2"],
      ["20/12/2026", "10:30", "Camino de la Huerta"],
      ["20/12/2026", "11:30", "Camino de la Huerta"]
    ],
    6: [
      ["12/12/2026", "16:00", "Valleaguado P-2"],
      ["12/12/2026", "18:00", "El Cerro"],
      null,
      ["13/12/2026", "19:30", "El Cerro"],
      ["12/12/2026", "19:00", "El Cerro"],
      ["13/12/2026", "17:30", "Camino de la Huerta"]
    ],
    7: [
      ["09/01/2027", "16:30", "El Cerro"],
      null,
      ["10/01/2027", "12:00", "Camino de la Huerta"],
      ["09/01/2027", "17:45", "El Cerro"],
      ["10/01/2027", "17:15", "Valleaguado P-3"],       
      ["10/01/2027", "12:15", "El Cerro"]
    ],
  }
};
// Fecha local DD/MM/YYYY, opcionalmente con hora HH:MM.
function parseFixtureDate(dateText, timeText) {
  if (!dateText) return null;
  const parts = String(dateText).split('/').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return null;
  const [day, month, year] = parts;
  // Si el calendario solo aporta el día, usamos las 00:00 como referencia.
  // Así la ventana de 48 horas no prolonga una jornada hasta el tercer día.
  let hours = 0, minutes = 0, seconds = 0;
  if (timeText) {
    const timeParts = String(timeText).split(':').map(Number);
    if (timeParts.length >= 2 && timeParts.every(Number.isFinite)) {
      hours = timeParts[0];
      minutes = timeParts[1];
      seconds = 0;
    }
  }
  return new Date(year, month - 1, day, hours, minutes, seconds, 999);
}

function getRoundRoalcaFixture(teamKey, round) {
  if (!round || !Array.isArray(round.matches)) return null;
  const index = round.matches.findIndex(m => isRoalca(m.home) || isRoalca(m.away));
  if (index < 0) return null;

  const detail = fixtureDetails[teamKey]?.[round.round]?.[index] || null;
  const dateText = detail?.[0] || round.date;
  const timeText = detail?.[1] || null;
  const scheduledAt = parseFixtureDate(dateText, timeText);
  if (!scheduledAt) return null;

  return { index, match: round.matches[index], detail, scheduledAt };
}

// Mantiene la jornada durante 48 horas tras el partido y, después,
// selecciona la siguiente fecha futura disponible.
function getCurrentOrNextRound(teamKey) {
  const rounds = (teamKey === 'A' ? D.fixturesA : D.fixturesB) || [];
  const now = new Date();
  const fixtures = rounds
    .map(round => ({ round, fixture: getRoundRoalcaFixture(teamKey, round) }))
    .filter(item => item.fixture)
    .sort((a, b) => a.fixture.scheduledAt - b.fixture.scheduledAt);

  const stillInResultWindow = fixtures.find(item => {
    const endOfWindow = new Date(item.fixture.scheduledAt.getTime() + 48 * 60 * 60 * 1000);
    return now >= item.fixture.scheduledAt && now <= endOfWindow;
  });
  if (stillInResultWindow) return stillInResultWindow.round;

  const upcoming = fixtures.find(item => item.fixture.scheduledAt > now);
  if (upcoming) return upcoming.round;

  return fixtures.length ? fixtures[fixtures.length - 1].round : null;
}

// La elección manual se conserva mientras la página permanezca abierta.
const selectedRoundByTeam = { A: null, B: null };

function renderFixtures() {
  const sel = $('#roundFilter');
  const container = $('#fixtures');
  if (!sel || !container) return;

  const rounds = (agendaTeam === 'A' ? D.fixturesA : D.fixturesB) || [];
  const previous = selectedRoundByTeam[agendaTeam];
  const automaticRound = getCurrentOrNextRound(agendaTeam);
  const defaultRound = previous ?? automaticRound?.round ?? rounds[0]?.round ?? '';

  sel.innerHTML = rounds.map(round =>
    `<option value="${round.round}">Jornada ${round.round}</option>`
  ).join('');

  const validSelection = rounds.some(round => String(round.round) === String(defaultRound));
  sel.value = validSelection ? String(defaultRound) : (rounds[0] ? String(rounds[0].round) : '');
  selectedRoundByTeam[agendaTeam] = Number(sel.value) || null;

  const round = rounds.find(item => String(item.round) === sel.value);
  const matches = round
    ? round.matches
        .map((match, index) => ({ ...match, index }))
        .filter(match => agendaMode === 'todos' || isRoalca(match.home) || isRoalca(match.away))
    : [];

  container.innerHTML = matches.length
    ? `<div class="fixtureRoundHead"><b>JORNADA ${round.round}</b><span>${round.date || ''}</span></div>` +
      matches.map(match => {
        const home = isRoalca(match.home);
        const away = isRoalca(match.away);
        const score = match.homeScore !== null && match.homeScore !== undefined
          ? `${match.homeScore} - ${match.awayScore}`
          : 'VS';
        const detail = fixtureDetails[agendaTeam]?.[round.round]?.[match.index];
        const meta = detail
          ? `<div class="fixtureMeta">
               ${detail[0] ? `<span>📅 ${detail[0]}</span>` : ''}
               ${detail[1] ? `<span>🕒 ${detail[1]} h</span>` : ''}
               ${detail[2] ? `<span>📍 ${detail[2]}</span>` : ''}
             </div>`
          : '';

        return `<article class="fixture">
          <div class="fixtureTeam ${home ? 'roalcaTeam' : ''}">
            <span class="teamCrest">${crestHtml(match.home)}</span>
            <b>${shortName(match.home)}</b>
          </div>
          <div class="fixtureScore">${score}</div>
          <div class="fixtureTeam away ${away ? 'roalcaTeam' : ''}">
            <b>${shortName(match.away)}</b>
            <span class="teamCrest">${crestHtml(match.away)}</span>
          </div>
          ${meta}
        </article>`;
      }).join('')
    : '<div class="empty">No hay partidos para esta jornada.</div>';
}


/* =================================
   TARJETAS DE PRÓXIMOS PARTIDOS EN INICIO
================================= */
function renderHomeNextMatches() {
  const container = $('#homeNextMatches');
  if (!container || !D) return;

  // Horarios y pabellones confirmados que aparecen en la referencia del club.
  const homeDetails = {
  A: {
    6: ['12/12/2026', '15:00', 'Pabellón Justo Gómez Salto', 'San Fernando de Henares']
  },
  B: {
    6: ['12/12/2026', '16:00', 'Pabellón Valleaguado P-2', 'Coslada']
  }
  };

  container.innerHTML = ['A', 'B'].map(teamKey => {
    const round = getCurrentOrNextRound(teamKey);
    if (!round) return '';
    const fixture = getRoundRoalcaFixture(teamKey, round);
    if (!fixture) return '';

    const { match, detail } = fixture;
    const extra = homeDetails[teamKey]?.[round.round] || [];
    const dateText = detail?.[0] || extra[0] || round.date || '';
    const timeText = detail?.[1] || extra[1] || '';
    const venue = detail?.[2] || extra[2] || '';
    const town = extra[3] || '';
    const home = isRoalca(match.home);
    const score = match.homeScore !== null && match.homeScore !== undefined
      ? `${match.homeScore} – ${match.awayScore}` : '0 – 0';
    const meta = [timeText ? `◷ ${timeText} h` : '', venue ? `📍 ${venue}` : '', town]
      .filter(Boolean).join('　│　');

    return `
      <article class="homeMatchCard homeMatch${teamKey}">
        <div class="homeMatchTop">
          <b>◷ PRÓXIMO PARTIDO</b>
          <span>ROALCA ${teamKey}</span>
        </div>
        <h3 class="homeMatchRound">JORNADA ${round.round} · ${dateText}</h3>
        <div class="homeMatchTeams">
          <div class="homeMatchTeam ${home ? 'isRoalca' : ''}">
            <span class="homeMatchCrest">${crestHtml(match.home)}</span>
         <strong>${home ? `ROALCA ${teamKey}` : shortName(match.home)}</strong>
          </div>
          <strong class="homeMatchScore">${score}</strong>
          <div class="homeMatchTeam away ${!home ? 'isRoalca' : ''}">
            <span class="homeMatchCrest">${crestHtml(match.away)}</span>
            <strong>${isRoalca(match.away) ? `ROALCA ${teamKey}` : shortName(match.away)}</strong>
          </div>
        </div>
        <div class="homeMatchMeta">${meta || 'Horario y pabellón pendientes de confirmar'}</div>
      </article>`;
  }).join('');
}

/* =================================
   RESULTADOS
================================= */

const resultFilter = { team: 'A', round: null, autoRound: true };

const resultScorers = {
  A: {
    1: ['Fran (2)', 'Juanjo (2)', 'Pablo (1)', 'Perona (1)', 'D. Jiménez (1)', 'Thito (1)'],
    2: ['Perona (2)', 'Fran (1)', 'D. Jiménez (1)', 'Thito (1)'],
    3: ['Juanjo (3)', 'Albert (2)', 'Fran (1)', 'Perona (1)', 'Dani (1)', 'Isaac (1)'],
    4: ['Fran (2)'],
    5: ['Fran (3)', 'D. Jiménez (3)', 'Dani (1)'],     
    6: ['Fran (2)', 'D. Jiménez (2)', 'Albert (1)'],     
  },
  B: {
    1: ['Adri (1)', 'Enzo (1)', 'Baena (1)', 'Aarón (1)'],
    2: ['Berlanga (2)', 'Baena (1)', 'Albert (1)'],
    3: ['Berlanga (1)', 'Albert (1)', 'Polo (1)'],
    4: ['Berlanga (2)'],
    5: ['D. Pérez (3)', 'Pantoja (3)', 'Berlanga (2)', 'Enzo (2)', 'Unai (2)', 'Albert (1)', 'Polo (1)', 'Adri (1)', 'Aaron (1)',],      
    6: ['Enzo (2)', 'Aitor (2)', 'Berlanga (1)'],
  }
};

function resultRounds() {
  const roundsA = D?.fixturesA || [];
  const roundsB = D?.fixturesB || [];
  return Array.from({ length: 18 }, (_, i) => i + 1).map(n => ({
    round: n,
    A: roundsA.find(r => Number(r.round) === n),
    B: roundsB.find(r => Number(r.round) === n)
  }));
}

function latestCompletedResultRound(rounds) {
  const completed = rounds.filter(round => {
    return ["A", "B"].some(teamKey => {
      const matches = round[teamKey]?.matches || [];

      const match = matches.find(m =>
        isRoalca(m.home) || isRoalca(m.away)
      );

      if (!match) return false;

      return (
        match.homeScore !== null &&
        match.homeScore !== undefined &&
        match.homeScore !== "" &&
        match.awayScore !== null &&
        match.awayScore !== undefined &&
        match.awayScore !== "" &&
        Number.isFinite(Number(match.homeScore)) &&
        Number.isFinite(Number(match.awayScore))
      );
    });
  });

  return completed.reduce(
    (latest, round) => Math.max(latest, Number(round.round) || 0),
    0
  ) || 1;
}

function resultDate(roundA, roundB, match) {
  // La fecha específica de Roalca se toma del calendario cuando está disponible.
  const text = roundA?.date || roundB?.date || '';
  return text;
}

function scoreText(match) {
  return match && match.homeScore !== null && match.homeScore !== undefined &&
    match.awayScore !== null && match.awayScore !== undefined
    ? `${match.homeScore} – ${match.awayScore}` : '—';
}

function renderRoalcaResult(teamKey, roundObj) {
  const round = roundObj?.[teamKey];
  if (!round) return `<div class="empty">No hay partido registrado de Roalca ${teamKey} en la jornada ${roundObj.round}.</div>`;
  const match = round.matches.find(m => isRoalca(m.home) || isRoalca(m.away));
  if (!match) return `<div class="empty">No se encuentra el partido de Roalca ${teamKey} en esta jornada.</div>`;
  const ownHome = isRoalca(match.home);
  const roalcaName = `ROALCA FS ${teamKey}`;
  const opponent = ownHome ? match.away : match.home;
  const ownScore = ownHome ? match.homeScore : match.awayScore;
  const oppScore = ownHome ? match.awayScore : match.homeScore;
  const date = round.date || '';
  const scorers = resultScorers[teamKey]?.[round.round] || [];
  const confirmedDates = { A: { 1: '17/10/2026', 2: '25/10/2026', 3: '07/11/2026', 4: '21/11/2026' }, B: { 1: '17/10/2026', 2: '25/10/2026', 3: '08/11/2026', 4: '21/11/2026' } };
  const displayDate = confirmedDates[teamKey]?.[round.round] || date;
  const hasScore = ownScore !== null && ownScore !== undefined && oppScore !== null && oppScore !== undefined;
  return `<article class="officialResultCard roalcaResult ${teamKey === 'B' ? 'teamBResult' : 'teamAResult'}">
    <div class="officialResultTop"><span class="resultTeamLabel">${roalcaName}</span><b>JORNADA ${round.round}</b><time>${displayDate}</time></div>
    <div class="officialResultMain">
      <div class="officialResultSide ${ownHome ? 'isRoalca' : ''}"><span class="officialCrest">${crestHtml(match.home)}</span><strong>${shortName(match.home)}</strong></div>
      <div class="officialResultScore">${hasScore ? `${match.homeScore} <i>–</i> ${match.awayScore}` : 'VS'}</div>
      <div class="officialResultSide ${!ownHome ? 'isRoalca' : ''}"><span class="officialCrest">${crestHtml(match.away)}</span><strong>${shortName(match.away)}</strong></div>
    </div>
    <aside class="officialScorers"><h4>⚽ GOLEADORES</h4>${scorers.length ? `<ul>${scorers.map(s => `<li>⚽ ${s}</li>`).join('')}</ul>` : '<p>Goleadores pendientes de confirmar.</p>'}</aside>
  </article>`;
}

function renderAllResults(roundObj) {
  const matches = [];
  // Cada competición conserva su índice al construir la lista; no se usa
  // idx dentro del map posterior (allí no existía y provocaba ReferenceError).
  [roundObj.A, roundObj.B].forEach((round, idx) => {
    if (!round || !Array.isArray(round.matches)) return;
    round.matches.forEach(match => matches.push({
      match,
      division: idx === 0 ? 'DIVISIÓN DE HONOR' : 'AFICIONADOS · GRUPO A',
      divisionClass: idx === 0 ? 'divisionAResult' : 'divisionBResult'
    }));
  });
  if (!matches.length) return '<div class="empty">No hay calendario cargado para esta jornada.</div>';
  return `<div class="allResultsList">${matches.map(({match, division, divisionClass}) => {
    const homeRoalca = isRoalca(match.home), awayRoalca = isRoalca(match.away);
    const isOurMatch = homeRoalca || awayRoalca;
    const score = scoreText(match);
    let scorers = [];
    if (isOurMatch) {
      const teamKey = String(match.home).includes('"B"') || String(match.away).includes('"B"') ? 'B' : 'A';
      scorers = resultScorers[teamKey]?.[roundObj.round] || [];
    }
    return `<article class="allResultMatch ${divisionClass} ${isOurMatch ? 'ourResultMatch' : ''}">
      <small class="allResultDivision">${division}</small>
      <div class="allResultTeams"><div class="allResultTeam"><span>${crestHtml(match.home)}</span><b>${shortName(match.home)}</b></div><strong class="allResultScore">${score}</strong><div class="allResultTeam away"><span>${crestHtml(match.away)}</span><b>${shortName(match.away)}</b></div></div>
      ${isOurMatch && scorers.length ? `<div class="allResultScorers"><b>Goleadores Roalca:</b> ${scorers.join(' · ')}</div>` : ''}
    </article>`;
  }).join('')}</div>`;
}

function renderResults() {
  const container = $('#results');
  const roundSelect = $('#resultsRoundFilter');
  if (!container || !roundSelect) return;
  const rounds = resultRounds();
  if (resultFilter.autoRound || !resultFilter.round) {
    resultFilter.round = latestCompletedResultRound(rounds);
  }
  roundSelect.innerHTML = rounds.map(r => `<option value="${r.round}">Jornada ${r.round}</option>`).join('');
  roundSelect.value = String(resultFilter.round);
  const selected = rounds.find(r => r.round === Number(resultFilter.round)) || rounds[0];
  const selectedTeam = resultFilter.team;
  container.classList.remove('theme-A', 'theme-B', 'theme-ALL');
  container.classList.add(`theme-${selectedTeam}`);
  container.innerHTML = `<div class="resultsRoundHeading"><b>JORNADA ${selected.round}</b><span>${selected.A?.date || selected.B?.date || ''}</span></div>` +
    (selectedTeam === 'A' ? renderRoalcaResult('A', selected) :
     selectedTeam === 'B' ? renderRoalcaResult('B', selected) : renderAllResults(selected));
  $$('[data-result-team]').forEach(btn => btn.classList.toggle('active', btn.dataset.resultTeam === selectedTeam));
}

$$('[data-result-team]').forEach(btn => btn.addEventListener('click', () => {
  resultFilter.team = btn.dataset.resultTeam;
  renderResults();
}));
$('#resultsRoundFilter')?.addEventListener('change', e => {
  resultFilter.round = Number(e.target.value) || 1;
  resultFilter.autoRound = false; // respetar la jornada que el visitante elige
  renderResults();
});

/* =================================
   ESTADÍSTICAS
================================= */

function getPlayerStatRows(kind) {
  const players = D?.teams?.[team]?.players || [];

  return players.map(p => {
    const stats = p.stats || {};
    let value = 0;

    if (kind === "goals") value = stats.gol ?? 0;
    if (kind === "assists") value = stats.ast ?? 0;
    if (kind === "cards") value = (stats.ta ?? 0) + (stats.tr ?? 0);

    return {
      name: p.name,
      number: p.number,
      goals: value,
      value,
      yellow: stats.ta ?? 0,
      red: stats.tr ?? 0
    };
  }).filter(p => p.value > 0)
    .sort((a, b) => b.value - a.value || String(a.name).localeCompare(String(b.name), "es"));
}

function renderStats() {
  if (stat === "historic") {
    const isTeamB = team === "B";
    const historicRows = isTeamB
      ? (window.ROALCA_HISTORICAL_SCORERS_B || [])
      : (window.ROALCA_HISTORICAL_SCORERS || []);
    const teamLabel = isTeamB ? "Roalca FS B" : "Roalca FS A";
    const accentClass = isTeamB ? " teamB" : "";
    if (!historicRows.length) {
      $("#statsTable").innerHTML = '<div class="empty">No se han cargado los goleadores históricos.</div>';
      $("#statsNote").textContent = `Goleadores históricos de ${teamLabel} · Datos pendientes.`;
      return;
    }

    $("#statsTable").innerHTML = `
      <div class="historicSearchBar${accentClass}">
        <span class="historicSearchIcon" aria-hidden="true">⌕</span>
        <input id="historicSearch" type="search" placeholder="Buscar jugador por nombre..." autocomplete="off" aria-label="Buscar goleador histórico">
        <span id="historicSearchCount" class="historicSearchCount">${historicRows.length} jugadores</span>
      </div>
      <div class="historicTableWrap">
        <table class="statTable historicTable${accentClass}">
          <thead><tr><th>#</th><th>JUGADOR</th><th>GOLES</th><th>TEMPORADAS</th><th>AÑOS EN EL CLUB</th></tr></thead>
          <tbody id="historicRows"></tbody>
        </table>
      </div>`;

    const paintHistoricRows = (query = "") => {
      const normalized = query.trim().toLocaleLowerCase("es");
      const filtered = historicRows.filter(p => String(p.name).toLocaleLowerCase("es").includes(normalized));
      $("#historicRows").innerHTML = filtered.map(p => `
        <tr>
          <td class="rank">${p.rank}</td>
          <td><strong>${p.name}</strong>${p.active ? ' <small class="historicActive">EN ACTIVO</small>' : ''}</td>
          <td><strong>${p.goals}</strong></td>
          <td>${p.seasons}</td>
          <td>${p.years}</td>
        </tr>`).join("") || '<tr><td colspan="5" class="historicNoResults">No se encontraron jugadores.</td></tr>';
      $("#historicSearchCount").textContent = `${filtered.length} de ${historicRows.length} jugadores`;
    };
    paintHistoricRows();
    $("#historicSearch").addEventListener("input", event => paintHistoricRows(event.target.value));
    $("#statsNote").textContent = isTeamB
      ? `Goleadores históricos de Roalca FS B · ${historicRows.length} jugadores · Temporada 2026/2027 · 34 goles.`
      : `Goleadores históricos de Roalca FS A · ${historicRows.length} jugadores · Datos del archivo histórico 2026.`;
    return;
  }
    if (stat === "zamoras") {
    const porteros = (D.teams[team]?.players || [])
      .filter(p => p.position === "Portero")
      .map(p => ({
        ...p,
        encajados: Math.abs(Number(p.stats?.gol ?? 0)),
        partidos: p.stats?.pj ?? 0
      }))
      .sort((a, b) => a.encajados - b.encajados);

    $("#statsTable").innerHTML = porteros.length
      ? `<table class="statTable">
          <thead>
            <tr>
              <th>#</th>
              <th>PORTERO</th>
              <th>PJ</th>
              <th>G.E</th>
            </tr>
          </thead>
          <tbody>
            ${porteros.map((p, i) => `
              <tr>
                <td class="rank">${i + 1}</td>
                <td>${p.name} <small style="color:var(--muted)">#${p.number}</small></td>
                <td>${p.partidos}</td>
                <td><strong>${p.encajados}</strong></td>
              </tr>
            `).join("")}
          </tbody>
        </table>`
      : '<div class="empty">Todavía no hay porteros cargados.</div>';

    $("#statsNote").textContent =
      `Zamoras de Roalca FS ${team} · Temporada 2026/27.`;

    return;
    } 
  const sourceKey = stat === "goals" ? "scorers" : stat === "assists" ? "assists" : "cards";
  const teamKey = sourceKey + team;
  const legacyTeamA = sourceKey + "A";
  const savedRows = D?.[teamKey] || (team === "A" ? D?.[legacyTeamA] : null);
  const rows = (
  team === "A" && stat !== "goals"
    ? getPlayerStatRows(stat)
    : (
        Array.isArray(savedRows) && savedRows.length > 0
          ? savedRows
          : getPlayerStatRows(stat)
      )
)
  .filter(p => {
    if (stat !== "goals") return true;

    const player = D.teams[team].players.find(x =>
      String(x.number) === String(p.number) ||
      String(x.name).trim().toLowerCase() === String(p.name).trim().toLowerCase()
    );

    return player && player.position !== "Portero";
  });

  const heading = stat === "goals" ? "GOLES" : stat === "assists" ? "ASISTENCIAS" : "TARJETAS";
  const valueFor = p => {
    if (stat === "goals") return p.goals ?? p.value ?? 0;
    if (stat === "assists") return p.assists ?? p.value ?? 0;
    if (p.yellow !== undefined || p.red !== undefined) return `🟨 ${p.yellow ?? 0} · 🟥 ${p.red ?? 0}`;
    return p.value ?? 0;
  };

  $("#statsTable").innerHTML = rows.length
    ? `
      <table class="statTable">
        <thead>
          <tr><th>#</th><th>JUGADOR</th><th>${heading}</th></tr>
        </thead>
        <tbody>
          ${rows.map((p, i) => `
            <tr>
              <td class="rank">${i + 1}</td>
              <td>${p.name} <small style="color:var(--muted)">#${p.number}</small></td>
              <td>${valueFor(p)}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    `
    : '<div class="empty">Esta estadística todavía no tiene datos confirmados para publicar.</div>';

  $("#statsNote").textContent =
  `Estadísticas de Roalca FS ${team} · Temporada 2026/27.`;
}

/* =================================
   CONTROLES
================================= */

function setTeam(t) {
  team = t;

  $$("[data-team]").forEach(b =>
    b.classList.toggle("active", b.dataset.team === t)
  );

  position = "Todos";

  $$("[data-position]").forEach(b =>
    b.classList.toggle("active", b.dataset.position === "Todos")
  );

  renderPlayers();
  renderResults();
  renderStats();
}

$$("[data-team]").forEach(b =>
  b.onclick = () => setTeam(b.dataset.team)
);

$$("[data-position]").forEach(b =>
  b.onclick = () => {
    position = b.dataset.position;
    $$("[data-position]").forEach(x =>
      x.classList.toggle("active", x === b)
    );
    renderPlayers();
  }
);

$$("[data-agenda]").forEach(b =>
  b.onclick = () => {
    agendaTeam = b.dataset.agenda;
    $$("[data-agenda]").forEach(x =>
      x.classList.toggle("active", x === b)
    );
    renderFixtures();
  }
);

$$("[data-mode]").forEach(b =>
  b.onclick = () => {
    agendaMode = b.dataset.mode;
    $$("[data-mode]").forEach(x =>
      x.classList.toggle("active", x === b)
    );
    renderFixtures();
  }
);

$$("[data-stat]").forEach(b =>
  b.onclick = () => {
    stat = b.dataset.stat;
    $$("[data-stat]").forEach(x =>
      x.classList.toggle("active", x === b)
    );
    renderStats();
  }
);

$$("[data-stat-team]").forEach(b =>
  b.onclick = () => {
    team = b.dataset.statTeam;
    $$("[data-stat-team]").forEach(x =>
      x.classList.toggle("active", x === b)
    );
    renderStats();
  }
);

$("#roundFilter").onchange = () => {
  selectedRoundByTeam[agendaTeam] = Number($("#roundFilter").value) || null;
  renderFixtures();
};
$("#themeBtn").onclick = () => document.body.classList.toggle("light");
$("#menuBtn").onclick = () => $("#nav").classList.toggle("open");

$$("nav a").forEach(a =>
  a.onclick = () => $("#nav").classList.remove("open")
);

/* =================================
   INICIO
================================= */

$("#year").textContent = new Date().getFullYear();

renderClassifications();
renderLeagueHub();
renderPlayers();
renderFixtures();
renderHomeNextMatches();
renderResults();
renderStats();
/* =================================
   MVP MANUAL POR JORNADA — ROALCA
================================= */
(function initManualMVP(){
  const mvpData = {
    A: {1:"Fran", 2:"D. Jiménez", 3:"Juanjo", 4:"Fran", 5:"D. Jiménez", 6:"D. Jiménez"},
    B: {1:"Berlanga", 2:"Berlanga", 3:"Berlanga", 4:"Alex", 5:"Baena", 6:"Aitor"}
  };
  const maxRounds = {A:18, B:11};
  let mvpTeam = "A";
  let mvpRound = latestAwarded("A") || 1;
  const byId = id => document.getElementById(id);
  const norm = s => String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]/g,"");
  function latestAwarded(team){
    const rounds=Object.keys(mvpData[team]||{}).map(Number).filter(r=>mvpData[team][r]);
    return rounds.length?Math.max(...rounds):1;
  }
  function playerFor(teamKey, name){
    const roster = D && D.teams && D.teams[teamKey] && D.teams[teamKey].players || [];
    return roster.find(p => norm(p.name) === norm(name)) || roster.find(p => norm(p.name).includes(norm(name)) || norm(name).includes(norm(p.name))) || null;
  }
  function render(){
    const board=byId("mvpBoard");
    if(!board) return;
    const total=maxRounds[mvpTeam];
    mvpRound=Math.min(Math.max(1,mvpRound),total);
    const chosen=mvpData[mvpTeam][mvpRound];
    const player=chosen ? playerFor(mvpTeam,chosen) : null;
    const nameEl=byId("mvpPlayerName"), photo=byId("mvpPhoto"), label=byId("mvpTeamLabel"), title=byId("mvpRoundTitle");
    if(label) label.textContent=mvpTeam==="A"?"ROALCA FS A":"ROALCA FS B";
    if(title) title.textContent="Jornada "+mvpRound;
    if(nameEl) nameEl.textContent=chosen || "MVP pendiente";
    if(photo){ photo.src=player && player.photo ? player.photo : "escudo-roalca.png"; photo.alt=chosen?"MVP "+chosen:"MVP pendiente"; }
    board.dataset.team=mvpTeam; board.dataset.round=String(mvpRound);
    board.classList.toggle("mvpPending",!chosen);
    document.querySelectorAll('[data-mvp-team]').forEach(b=>{
      b.classList.toggle("active",b.dataset.mvpTeam===mvpTeam);
      b.setAttribute("aria-pressed",b.dataset.mvpTeam===mvpTeam?"true":"false");
    });
    const history=byId("mvpHistoryList");
    if(history){
      history.innerHTML="";
      for(let r=1;r<=total;r++){
        const li=document.createElement("button"); li.type="button"; li.className="mvp-history-item";
        li.dataset.team=mvpTeam;
        const who=mvpData[mvpTeam][r] || "Pendiente";
        li.innerHTML='<span>Jornada '+r+'</span><strong></strong>';
        li.querySelector("strong").textContent=who;
        li.classList.toggle("awarded",!!mvpData[mvpTeam][r]);
        if(r===mvpRound) li.classList.add("active");
        li.setAttribute("aria-pressed",r===mvpRound?"true":"false");
        li.addEventListener("click",()=>{mvpRound=r;render();});
        history.appendChild(li);
      }
    }
    // Ranking acumulado: número de jornadas en las que cada jugador ha sido MVP.
    const ranking=byId("mvpRankingList");
    if(ranking){
      const totals={};
      Object.values(mvpData[mvpTeam]||{}).forEach(name=>{
        if(name) totals[name]=(totals[name]||0)+1;
      });
      const rows=Object.entries(totals).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0],"es"));
      ranking.innerHTML="";
      let previousCount=null, rank=0;
      rows.forEach((entry,index)=>{
        if(entry[1]!==previousCount) rank=index+1;
        previousCount=entry[1];
        if(rank>3) return;
        const card=document.createElement("article");
        card.className="mvp-rank-card rank-"+rank;
        const medal=rank===1?"🥇":rank===2?"🥈":"🥉";
        card.innerHTML='<span class="mvp-rank-medal"></span><div class="mvp-rank-copy"><strong class="mvp-rank-position"></strong><span class="mvp-rank-name"></span></div><b class="mvp-rank-count"></b>';
        card.querySelector(".mvp-rank-medal").textContent=medal;
        card.querySelector(".mvp-rank-position").textContent=rank===1?"1.º puesto":rank===2?"2.º puesto":"3.º puesto";
        card.querySelector(".mvp-rank-name").textContent=entry[0];
        card.querySelector(".mvp-rank-count").textContent=entry[1]+(entry[1]===1?" MVP":" MVPs");
        ranking.appendChild(card);
      });
      if(!rows.length) ranking.innerHTML='<p class="mvp-ranking-empty">Todavía no hay MVP asignados.</p>';
    }
  }
  document.querySelectorAll('[data-mvp-team]').forEach(btn=>btn.addEventListener("click",()=>{
    mvpTeam=btn.dataset.mvpTeam; mvpRound=latestAwarded(mvpTeam); render();
  }));
  render();
})();

/* =================================
   LA ALINEACIÓN · PIZARRA DEL MÍSTER
================================= */
(function initLineup() {
  const rosterEl = document.getElementById("lineupRoster");
  const startersEl = document.getElementById("lineupStarters");
  const subsEl = document.getElementById("lineupSubs");

  if (!rosterEl || !startersEl || !subsEl || !D?.teams) return;

  let lineupTeam = "A";
 const storageKey = "roalcaLineup2027";

  let saved = {};
  try {
    saved = JSON.parse(localStorage.getItem(storageKey) || "{}");
  } catch (e) {
    saved = {};
  }

  const selections = {
    A: saved.A || { starters: [], subs: [] },
    B: saved.B || { starters: [], subs: [] }
  };

  function players() {
    return D.teams[lineupTeam]?.players || [];
  }

  function playerKey(p) {
    return String(p.number);
  }

  function getPlayer(key) {
    return players().find(p => playerKey(p) === String(key));
  }

  function current() {
    return selections[lineupTeam];
  }

  function save() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(selections));
    } catch (e) {}
  }

  function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, c => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[c]));
  }

  function setRole(key, role) {
    const data = current();

    data.starters = data.starters.filter(x => x !== key);
    data.subs = data.subs.filter(x => x !== key);

    if (role === "starter") {
      if (data.starters.length >= 5) {
        alert("El quinteto titular ya tiene 5 jugadores.");
        return;
      }
      data.starters.push(key);
    }

    if (role === "sub") {
      data.subs.push(key);
    }

    save();
    render();
  }

function playerCard(p) {
  const key = playerKey(p);
  const data = current();
  const isStarter = data.starters.includes(key);
  const isSub = data.subs.includes(key);

  const selectedRole = isStarter
    ? "starter"
    : isSub
      ? "sub"
      : "none";

  return `
    <article class="lineupPlayerCard ${isStarter ? "isStarter" : ""} ${isSub ? "isSub" : ""}">
      <div class="lineupPlayerIdentity">
        <span class="lineupPlayerNumber">#${escapeHTML(p.number)}</span>
        <div>
          <strong>${escapeHTML(p.name)}</strong>
          <small>${escapeHTML(p.position || "")}</small>
        </div>
      </div>

      <div class="lineupPlayerSelect">
        <select data-player-role="${key}" aria-label="Asignar ${escapeHTML(p.name)}">
          <option value="none" ${selectedRole === "none" ? "selected" : ""}>Sin asignar</option>
          <option value="starter" ${selectedRole === "starter" ? "selected" : ""}>⭐ Titular</option>
          <option value="sub" ${selectedRole === "sub" ? "selected" : ""}>🟢 Suplente</option>
        </select>
      </div>
    </article>
  `;
}

  function render() {
    const data = current();

    // Evitar referencias a jugadores que ya no están en plantilla
    const validKeys = players().map(playerKey);
    data.starters = data.starters.filter(k => validKeys.includes(k)).slice(0, 5);
    data.subs = data.subs.filter(k => validKeys.includes(k) && !data.starters.includes(k));

    document.querySelectorAll("[data-lineup-team]").forEach(btn => {
      const active = btn.dataset.lineupTeam === lineupTeam;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    document.getElementById("lineupRosterCount").textContent =
      players().length + " JUGADORES";

    document.getElementById("lineupStarterCount").textContent =
      data.starters.length + " / 5";

    document.getElementById("lineupSubCount").textContent =
      data.subs.length;

    rosterEl.innerHTML = players().map(playerCard).join("") ||
      '<p class="lineupEmptyText">No hay jugadores cargados.</p>';

    const starters = data.starters.map(getPlayer).filter(Boolean);

  startersEl.dataset.team = lineupTeam;

const positions = [
  { role: "portero", slot: "starterPosition1" },
  { role: "cierre", slot: "starterPosition2" },
  { role: "ala", slot: "starterPosition3" },
  { role: "ala", slot: "starterPosition4" },
  { role: "pivot", slot: "starterPosition5" }
];

const normalizePosition = value =>
  String(value || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();

const remaining = [...starters];
const placed = [];

positions.forEach(pos => {
  const index = remaining.findIndex(p => {
    const role = normalizePosition(p.position);
    return role === pos.role ||
      (pos.role === "pivot" && role.includes("pivot"));
  });

  if (index !== -1) {
    placed.push({ player: remaining.splice(index, 1)[0], slot: pos.slot });
  }
});

remaining.forEach(p => {
  const emptySlot = positions.find(pos =>
    !placed.some(item => item.slot === pos.slot)
  );
  if (emptySlot) placed.push({ player: p, slot: emptySlot.slot });
});


startersEl.innerHTML = placed.map(({ player: p, slot }) => {
  const isGoalkeeper =
    normalizePosition(p.position).includes("portero") ||
    slot === "starterPosition1";

  const kitClass = lineupTeam === "A"
    ? (isGoalkeeper ? "kit-a-gk" : "kit-a-player")
    : (isGoalkeeper ? "kit-b-gk" : "kit-b-player");

  const shirtSrc = lineupTeam === "A"
    ? (isGoalkeeper
        ? "assets/roalca-a-portero.png"
        : "assets/roalca-a-campo.png")
    : (isGoalkeeper
        ? "assets/roalca-b-portero.png"
        : "assets/roalca-b-campo.png");

  return `
    <div class="lineupStarterCard ${slot}">
      <div class="lineupShirt ${kitClass}">
        <img class="lineupShirtImage"
             src="${shirtSrc}"
             alt="Equipación Roalca ${lineupTeam}">
        <span class="lineupShirtNumber">
          ${escapeHTML(p.number)}
        </span>
      </div>
      <div class="lineupStarterInfo">
        <span class="lineupStarterNumber">${escapeHTML(p.number)}</span>
        <strong>${escapeHTML(p.name)}</strong>
      </div>
    </div>
  `;
}).join("") || '<p class="lineupPitchEmpty">Selecciona tus titulares debajo</p>';


    const subs = data.subs.map(getPlayer).filter(Boolean);

    subsEl.innerHTML = subs.length
      ? subs.map(p => `
          <div class="lineupSubPlayer">
            <span>#${escapeHTML(p.number)}</span>
            <strong>${escapeHTML(p.name)}</strong>
          </div>
        `).join("")
      : '<p class="lineupEmptyText">Todavía no hay suplentes.</p>';

    save();
  }

  document.querySelectorAll("[data-lineup-team]").forEach(btn => {
    btn.addEventListener("click", () => {
      lineupTeam = btn.dataset.lineupTeam;
      render();
    });
  });

rosterEl.addEventListener("change", event => {
  const select = event.target.closest("select[data-player-role]");
  if (!select) return;

  const key = select.dataset.playerRole;
  const role = select.value;

  setRole(key, role === "none" ? null : role);
});

  render();
})();

(() => {
  const button = document.getElementById("generateLineupBtn");
  if (!button || button.dataset.proReady) return;
  button.dataset.proReady = "true";

  button.addEventListener("click", async () => {
    const startersBox = document.getElementById("lineupStarters");
    const subsBox = document.getElementById("lineupSubs");
    if (!startersBox || !subsBox) return;

    const teamBtn = document.querySelector("[data-lineup-team].active");
    const teamName = teamBtn ? teamBtn.textContent.trim() : "ROALCA A";
    const isB = /\bB\b/i.test(teamName);
    const accent = isB ? "#20c967" : "#ff168b";

    // Recupera los jugadores de la estructura DOM; no intenta parsear texto unido.
    const readPlayers = box => [...box.children]
      .filter(el => el.querySelector("strong") || el.querySelector(".lineupStarterNumber"))
      .map(el => {
        const number = el.querySelector(".lineupStarterNumber, span");
        const name = el.querySelector("strong");
        return {
          number: (number?.textContent || "").replace("#","").trim(),
          name: (name?.textContent || "").trim()
        };
      })
      .filter(p => p.name);

    const starters = readPlayers(startersBox);
    const subs = readPlayers(subsBox);

    if (starters.length !== 5) {
      alert("Selecciona los 5 titulares antes de generar la imagen.");
      return;
    }

    const canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = 1350;
    const ctx = canvas.getContext("2d");

    // Fondo y color original de cada pizarra Roalca.
    const boardPath = isB
      ? "assets/pizarra-roalca-b.jpg"
      : "assets/pizarra-roalca-a.jpg";

    const loadImage = src => new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = src;
    });

    ctx.fillStyle = "#08080c";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    let board;
    try {
      board = await loadImage(boardPath);
    } catch (e) {
      alert("No encuentro la pizarra de Roalca. Comprueba que la carpeta assets está junto a script.js.");
      return;
    }

    // Pizarra apaisada original (madera, escudo y camisetas), adaptada sin deformar.
    const bx = 24, by = 115, bw = 1032, bh = 688;
    const scale = Math.max(bw / board.width, bh / board.height);
    const sw = board.width * scale, sh = board.height * scale;
    ctx.drawImage(board, bx + (bw-sw)/2, by + (bh-sh)/2, sw, sh);

    // Cabecera sobre banda discreta, respetando la pizarra como protagonista.
    ctx.fillStyle = "#09090dcc";
    ctx.fillRect(0, 0, 1080, 105);
    ctx.fillStyle = accent;
    ctx.fillRect(0, 0, 1080, 8);
    ctx.textAlign = "center";
    ctx.fillStyle = "#fff";
    ctx.font = "900 48px Arial";
    ctx.fillText("ROALCA FS", 540, 61);
    ctx.fillStyle = accent;
    ctx.font = "bold 23px Arial";
    ctx.fillText(`${teamName.toUpperCase()} · QUINTETO TITULAR`, 540, 91);

    // Coordenadas debajo de las cinco camisetas en la imagen original.
    // Se coloca el portero en el extremo izquierdo y cuatro jugadores de campo.
    const shirtSlots = [
      {x:0.17, y:0.60}, // portero
      {x:0.51, y:0.31}, // cierre
      {x:0.34, y:0.60}, // ala
      {x:0.70, y:0.60}, // ala
      {x:0.51, y:0.85}  // pivot
    ];

    const roster = window.ROALCA_DATA?.teams?.[isB ? "B" : "A"]?.players || [];
    const norm = value => String(value || "").toLowerCase()
      .normalize("NFD").replace(/[\u0300-\u036f]/g,"").trim();
    const getPosition = p => {
      const n = String(p.number);
      const name = norm(p.name);
      if (!isB) {
        // Roles confirmados por Roalca A para esta alineación:
        // Chimpu portero, Perona cierre, D. Jiménez/Fran alas, Juanjo pivot.
        if (n === "26" || name.includes("chimpu")) return "portero";
        if (n === "5" || name.includes("perona")) return "cierre";
        if (n === "9" || name.includes("jimenez")) return "ala";
        if (n === "10" || name.includes("juanjo")) return "pivot";
        if (n === "7" || name.includes("fran")) return "ala";
      }
      return norm(roster.find(r => String(r.number) === n)?.position || "");
    };

    // Colocación fiel a la pizarra de referencia:
    // portero a la izquierda; cierre a la izquierda-centro;
    // ala arriba; pivot derecha-centro; ala abajo.
    const slots = [
      { role:"portero", x:0.17, y:0.60 },
      { role:"cierre",  x:0.34, y:0.60 },
      { role:"ala",     x:0.51, y:0.31 },
      { role:"pivot",   x:0.70, y:0.60 },
      { role:"ala",     x:0.51, y:0.85 }
    ];
    const remaining = [...starters];
    const placed = [];
    const matches = (p,role) => {
      const pos=getPosition(p);
      if (role==="portero") return pos.includes("portero") || pos==="keeper";
      if (role==="pivot") return pos==="pivot" || pos==="pivote";
      return pos===role;
    };
    slots.forEach(slot => {
      let idx=remaining.findIndex(p=>matches(p,slot.role));
      // Si no hay jugador etiquetado con ese rol, asigna el siguiente titular.
      // Garantiza 5 jugadores/5 cuadros y evita que desaparezca el nombre de un ala.
      if(idx<0) idx=0;
      if(remaining.length) {
        const p=remaining.splice(idx,1)[0];
        placed.push({p,slot});
      }
    });

    placed.forEach(({p,slot}) => {
      const px = bx + slot.x*bw;
      const py = by + slot.y*bh;
      const pillW = 126, pillH = 32.55;

      // Etiqueta contrastada debajo de la camiseta.
      ctx.save();
      ctx.shadowColor = "rgba(0,0,0,.7)";
      ctx.shadowBlur = 12;
      ctx.fillStyle = "#08080ee8";
      ctx.beginPath();
      ctx.roundRect(px-pillW/2, py-18, pillW, pillH, 7);
      ctx.fill();
      ctx.restore();

      ctx.strokeStyle = accent;
      ctx.lineWidth = 2.25;
      ctx.beginPath();
      ctx.roundRect(px-pillW/2, py-18, pillW, pillH, 7);
      ctx.stroke();

      ctx.textAlign = "center";
      ctx.fillStyle = accent;
      ctx.font = "900 19px Arial";
      ctx.fillText(p.number ? `#${p.number}` : "ROALCA", px, py-3);
      ctx.fillStyle = "#fff";
      ctx.font = "bold 14px Arial";
      const name = p.name.length > 19 ? p.name.slice(0,18)+"…" : p.name;
      ctx.fillText(name, px, py+13);
    });

    // Bloque de suplentes bajo la pizarra.
    const benchY = 850;
    ctx.fillStyle = accent;
    ctx.font = "900 30px Arial";
    ctx.textAlign = "center";
    ctx.fillText("SUPLENTES", 540, benchY);

    const bench = subs.length ? subs.slice(0,10) : [];
    if (!bench.length) {
      ctx.fillStyle = "#bdbdc6";
      ctx.font = "20px Arial";
      ctx.fillText("Convocatoria sin suplentes", 540, benchY+48);
    } else {
      bench.forEach((p,i) => {
        const col = i%2, row=Math.floor(i/2);
        const px=300+(col*480), py=benchY+55+(row*58);
        ctx.fillStyle="#15151ddd";
        ctx.beginPath();
        ctx.roundRect(px-215,py-29,430,45,10);
        ctx.fill();
        ctx.strokeStyle=accent; ctx.lineWidth=2; ctx.stroke();
        ctx.fillStyle=accent; ctx.font="bold 19px Arial";
        ctx.fillText(p.number ? `#${p.number}` : "•",px-155,py);
        ctx.fillStyle="#fff"; ctx.font="bold 19px Arial";
        ctx.fillText(p.name.length>23?p.name.slice(0,22)+"…":p.name,px+35,py);
      });
    }

    ctx.fillStyle=accent;
    ctx.fillRect(95,1290,890,3);
    ctx.fillStyle="#aaa";
    ctx.font="bold 19px Arial";
    ctx.textAlign="center";
    ctx.fillText("FÚTBOL SALA · ROALCA",540,1325);

    const link=document.createElement("a");
    link.download=`roalca-${isB?"B":"A"}-alineacion.png`;
    link.href=canvas.toDataURL("image/png");
    link.click();
  });
})();