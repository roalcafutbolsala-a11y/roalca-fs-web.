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
  { name:"WWW.ROALCAFUTBOLSALA.COM", pts:10, pj:4, g:3, e:1, p:0, gf:24, gc:12, form:["G","G","G","E"], san:0 },
  { name:"LA BORDALETA", pts:9, pj:4, g:3, e:0, p:1, gf:21, gc:15, form:["G","P","G","G"], san:0 },
  { name:"GAGO,S PIZZA-IMPALA TATOO", pts:8, pj:4, g:2, e:2, p:0, gf:14, gc:9, form:["G","E","G","E"], san:0 },
  { name:"SERESANT F.S", pts:7, pj:4, g:2, e:1, p:1, gf:14, gc:8, form:["G","G","P","E"], san:0 },
  { name:"PERLITAS UNITED", pts:7, pj:4, g:2, e:1, p:1, gf:12, gc:16, form:["P","G","G","E"], san:0 },
  { name:"CLUB INDEPENDIENTE F.S.", pts:4, pj:4, g:1, e:1, p:2, gf:12, gc:15, form:["G","P","P","E"], san:0 },
  { name:"ROCKET-DENAPOLE FC.F", pts:3, pj:3, g:1, e:0, p:2, gf:7, gc:9, form:["P","P","G"], san:0 },
  { name:"CHARNALS F.C", pts:3, pj:3, g:1, e:0, p:2, gf:7, gc:12, form:["P","G","P"], san:0 },
  { name:"CDE DEVILS R.M ESTUDIO DE ARQUITECTURA", pts:2, pj:4, g:0, e:2, p:2, gf:8, gc:11, form:["P","E","P","E"], san:0 },
  { name:"EUROCOSLADA FS", pts:0, pj:4, g:0, e:0, p:4, gf:11, gc:23, form:["P","P","P","P"], san:0 }
];

const classificationB = [
  { name:'WWW.ROALCAFUTBOLSALA.COM "B"', pts:12, pj:4, g:4, e:0, p:0, gf:13, gc:6, form:["G","G","G","G"], san:0 },
  { name:"SPARTA CALATRAVA FOOTBALL CLUB", pts:9, pj:3, g:3, e:0, p:0, gf:21, gc:4, form:["G","G","G"], san:0 },
  { name:"DESDE CERO F.C", pts:9, pj:4, g:3, e:0, p:1, gf:11, gc:9, form:["G","G","G","P"], san:0 },
  { name:"TEAM PPLU", pts:6, pj:3, g:2, e:0, p:1, gf:18, gc:6, form:["P","G","G"], san:0 },
  { name:"ROUSILLON", pts:6, pj:4, g:2, e:0, p:2, gf:12, gc:18, form:["P","P","G","G"], san:0 },
  { name:"CUBATASARAY F.C", pts:6, pj:3, g:2, e:0, p:1, gf:11, gc:5, form:["G","P","G"], san:0 },
  { name:"C.D SORDOS DE COSLADA", pts:6, pj:4, g:2, e:0, p:2, gf:16, gc:18, form:["G","P","P","G"], san:0 },
  { name:"TALLERES LIJAI PIM PAM F.S", pts:3, pj:4, g:1, e:0, p:3, gf:20, gc:25, form:["G","P","P","P"], san:0 },
  { name:"CASTILLA 2.0 LAST DANCE", pts:3, pj:4, g:1, e:0, p:3, gf:6, gc:14, form:["P","P","G","P"], san:0 },
  { name:"TOIS", pts:0, pj:0, g:0, e:0, p:0, gf:0, gc:0, form:[], san:0 },
  { name:"CENTOLLOS FURIOSOS", pts:0, pj:4, g:0, e:0, p:4, gf:10, gc:14, form:["P","P","P","P"], san:0 },
  { name:"LOS CREKIS", pts:0, pj:3, g:0, e:0, p:3, gf:5, gc:24, form:["P","P","P"], san:0 }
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
  const n = name.toLowerCase();

  if (isRoalca(name)) return "escudo-roalca.png";

  const escudos = [
    ["devil","cde-devils.png"],
    ["charnals","charnals-fc.png"],
    ["independiente","club-independiente-fs.png"],
    ["eurocoslada","eurocoslada-fs.png"],
    ["bordaleta","la-bordaleta.png"],
    ["perlitas","perlitas-united.png"],
    ["rocket","rocket-fc.png"],
    ["seresant","seresant-fs.png"],
    ["gago","union-fs-coslada-gagos.png"],
    ["impala","union-fs-coslada-gagos.png"],
    ["castilla","01 Castillo 2.0 escudo.png"],
    ["centollos","02 Centollos Furiosos escudo.png"],
    ["cubatasaray","03 Cubatasaray F.C.png"],
    ["desde cero","04 Desde Cero F.C Escudo.png"],
    ["crekis","04 Los Crekis escudo.png"],
    ["rousillon","06 Rousillon Escudo.png"],
    ["sparta","06 Saparta Calatrava escudo.png"],
    ["talleres lijai","08 Talleres Lijai escudo.png"],
    ["tois","10 Los Tois Futsal escudo.png"],
    ["pplu","11 Team Pplu escudo.png"],
    ["sordos","11 CD Sordos escudo.jpg"]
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
    6: [
      ["12/12/2026", "15:00", "Justo Gómez Salto"],
      ["13/12/2026", "13:00", "Camino de la Huerta"],
      ["13/12/2026", "20:30", "Valleaguado P-2"],
      ["13/12/2026", "10:00", "Justo Gómez Salto"],
      ["13/12/2026", "15:00", "El Cerro"]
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
    6: [
      ["12/12/2026", "16:00", "Valleaguado P-2"],
      ["12/12/2026", "18:00", "El Cerro"],
      null,
      ["13/12/2026", "19:30", "El Cerro"],
      ["12/12/2026", "19:00", "El Cerro"],
      ["13/12/2026", "17:30", "Camino de la Huerta"]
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
            <strong>${shortName(match.home)}</strong>
          </div>
          <strong class="homeMatchScore">${score}</strong>
          <div class="homeMatchTeam away ${!home ? 'isRoalca' : ''}">
            <span class="homeMatchCrest">${crestHtml(match.away)}</span>
            <strong>${shortName(match.away)}</strong>
          </div>
        </div>
        <div class="homeMatchMeta">${meta || 'Horario y pabellón pendientes de confirmar'}</div>
      </article>`;
  }).join('');
}

/* =================================
   RESULTADOS
================================= */

function renderResults() {
  if (team === "A") {
    $("#results").innerHTML = `
      <div><small>ROALCA FS A</small><strong>ROALCA</strong></div>
      <div class="score">8 – 1</div>
      <div><small>JORNADA 1 · 17/10/2026</small><strong>CHARNALS FC</strong></div>
      <div class="scorerLine">
        <small>GOLEADORES ROALCA</small>
        <p>Juanjo (2) · Fran (2) · Perona · D. Jiménez · Pablo · Thito</p>
      </div>
    `;
  } else {
    $("#results").innerHTML =
      '<div class="empty">Todavía no hay resultados de Roalca B cargados en el archivo de datos.</div>';
  }
}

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

/* MENÚ MÓVIL: abrir/cerrar y cerrar al navegar */
const menuButton = $("#menuBtn");
const navMenu = $("#nav");

function closeMobileMenu() {
  if (!navMenu) return;
  navMenu.classList.remove("open");
  if (menuButton) {
    menuButton.setAttribute("aria-expanded", "false");
  }
}

if (menuButton && navMenu) {
  menuButton.setAttribute("aria-expanded", navMenu.classList.contains("open") ? "true" : "false");

  menuButton.addEventListener("click", event => {
    event.stopPropagation();
    const isOpen = navMenu.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });

  // Delegación: funciona también si los enlaces se generan o cambian dinámicamente.
  navMenu.addEventListener("click", event => {
    const link = event.target.closest("a");
    if (link) closeMobileMenu();
  });

  // Cierra el desplegable al tocar fuera de él.
  document.addEventListener("click", event => {
    if (
      navMenu.classList.contains("open") &&
      !navMenu.contains(event.target) &&
      !menuButton.contains(event.target)
    ) {
      closeMobileMenu();
    }
  });

  // Cierra el menú con Escape.
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeMobileMenu();
  });
}

/* =================================
   INICIO
================================= */

$("#year").textContent = new Date().getFullYear();

renderClassifications();
renderPlayers();
renderFixtures();
renderHomeNextMatches();
renderResults();
renderStats();
/* =====================================================
   ROALCA FS · ALINEACIÓN + MVP
   Configuración de convocatorias y votos del dispositivo
   Para cada partido se rellenan los dorsales en ROALCA_LINEUPS.
===================================================== */

// Completa aquí los dorsales titulares y suplentes cuando se confirme cada convocatoria.
// Ejemplo: A: { round: 6, starters: [13, 5, 7, 9, 10], bench: [2, 3, 6, 8] }
// El quinteto se muestra en el orden indicado. Los jugadores se buscan en data.js.
window.ROALCA_LINEUPS = window.ROALCA_LINEUPS || {
  A: { round: null, starters: [], bench: [], date: "", venue: "" },
  B: { round: null, starters: [], bench: [], date: "", venue: "" }
};

let lineupTeam = "A";
let mvpView = "vote";
const MVP_STORAGE_KEY = "roalca_fs_mvp_v1";

function lineupEscape(value) {
  return String(value ?? "").replace(/[&<>"']/g, ch => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[ch]));
}

function getMvpStore() {
  try { return JSON.parse(localStorage.getItem(MVP_STORAGE_KEY) || '{"votes":{},"history":[]}'); }
  catch { return { votes: {}, history: [] }; }
}

function saveMvpStore(store) {
  try { localStorage.setItem(MVP_STORAGE_KEY, JSON.stringify(store)); }
  catch (error) { console.warn("No se pudo guardar el MVP en este navegador", error); }
}

function findLineupMatch(teamKey, config) {
  const rounds = D?.[`fixtures${teamKey}`] || [];

  function buildFixture(round) {
    if (!round) return null;

    const index = (round.matches || []).findIndex(
      m => isRoalca(m.home) || isRoalca(m.away)
    );

    if (index < 0) return null;

    const detail = fixtureDetails[teamKey]?.[round.round]?.[index] || null;

    return {
      round: round.round,
      date: config?.date || detail?.[0] || round.date || "",
      time: detail?.[1] || "",
      detail,
      match: round.matches[index]
    };
  }

  const targetRound = Number(config?.round);

  if (targetRound) {
    const selected = rounds.find(r => Number(r.round) === targetRound);
    const result = buildFixture(selected);
    if (result) return result;
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const upcoming = rounds
    .map(buildFixture)
    .filter(x => x && parseSpanishDate(x.date) >= today)
    .sort((a, b) => parseSpanishDate(a.date) - parseSpanishDate(b.date))[0];

  if (upcoming) return upcoming;

  return rounds.slice().reverse().map(buildFixture).find(Boolean) || null;
}

function parseSpanishDate(value) {
  const parts = String(value || "").split("/");
  if (parts.length !== 3) return new Date("invalid");
  return new Date(Number(parts[2]), Number(parts[1])-1, Number(parts[0]));
}

function playerByNumber(teamKey, number) {
  return (D?.teams?.[teamKey]?.players || []).find(p => String(p.number) === String(number));
}

function lineupPlayerMarkup(player, compact = false) {
  if (!player) return "";
  const initialsText = lineupEscape((player.name || "?").split(/\s+/).map(x => x[0]).slice(0,2).join(""));
  return `<div class="lineupPlayer ${compact ? "compact" : ""}">
    <span class="lineupPlayerAvatar">${lineupEscape(player.number)}</span>
    <strong>${lineupEscape(player.name)}</strong>
    <small>#${lineupEscape(player.number)} · ${lineupEscape(player.position || "Jugador")}</small>
  </div>`;
}

function renderLineup() {
  const config = window.ROALCA_LINEUPS?.[lineupTeam] || {};
  const roster = D?.teams?.[lineupTeam]?.players || [];
  const fixture = findLineupMatch(lineupTeam, config);
  const badge = document.querySelector("#lineupTeamBadge");
  if (badge) badge.textContent = `ROALCA ${lineupTeam}`;
  const roundLabel = document.querySelector("#lineupRoundLabel");
  if (roundLabel) roundLabel.textContent = fixture ? `JORNADA ${fixture.round}` : "ONCE / QUINTETO";

  const starters = (config.starters || []).map(n => playerByNumber(lineupTeam, n)).filter(Boolean);
  const bench = (config.bench || []).map(n => playerByNumber(lineupTeam, n)).filter(Boolean);
  const pitch = document.querySelector("#lineupPlayers");
  const benchBox = document.querySelector("#lineupBenchPlayers");
  if (pitch) pitch.innerHTML = starters.length
    ? starters.map(p => lineupPlayerMarkup(p)).join("")
    : '<div class="lineupPlaceholder">El quinteto titular se publicará cuando se confirme la convocatoria.</div>';
  if (benchBox) benchBox.innerHTML = bench.length
    ? bench.map(p => lineupPlayerMarkup(p, true)).join("")
    : '<p class="lineupPlaceholder">Suplentes pendientes de confirmar.</p>';

  const match = fixture?.match;
  const home = match?.home || `ROALCA FS ${lineupTeam}`;
  const away = match?.away || "RIVAL";
  const homeName = document.querySelector("#lineupHomeName");
  const awayName = document.querySelector("#lineupAwayName");
  const score = document.querySelector("#lineupMatchScore");
  const round = document.querySelector("#lineupMatchRound");
  const date = document.querySelector("#lineupMatchDate");
  const venue = document.querySelector("#lineupMatchVenue");

  // Actualiza los nombres y los dos escudos según quién juega como local.
  if (homeName) homeName.textContent = shortName(home);
  if (awayName) awayName.textContent = shortName(away);

  const homeCrest = document.querySelector("#lineupHomeName")?.parentElement?.querySelector("img");
  const awayCrest = document.querySelector("#lineupOpponentCrest");
  const homePath = crestPath(home);
  if (homeCrest && homePath) {
    homeCrest.src = homePath;
    homeCrest.alt = `Escudo de ${shortName(home)}`;
  }
  if (awayCrest) {
    const awayMarkup = crestHtml(away);
    awayCrest.innerHTML = awayMarkup || lineupEscape(initials(away));
    awayCrest.setAttribute("aria-label", `Escudo de ${shortName(away)}`);
  }

  if (score) score.textContent = match?.homeScore != null ? `${match.homeScore}–${match.awayScore}` : "VS";
  if (round) round.textContent = fixture ? `JORNADA ${fixture.round}` : "PRÓXIMO ENCUENTRO";

  const matchDate = fixture?.date || "";
  const matchTime = fixture?.time || fixture?.detail?.[1] || "";
  const matchVenue = config.venue || fixture?.detail?.[2] || "";
  if (date) date.textContent = `📅 ${matchDate || "Fecha pendiente"}${matchTime ? ` · ${matchTime} h` : ""}`;
  if (venue) venue.textContent = `📍 ${matchVenue || "Pabellón pendiente de confirmar"}`;

  const candidates = (config.mvpCandidates?.length ? config.mvpCandidates : (config.starters || []).concat(config.bench || []))
    .map(n => playerByNumber(lineupTeam, n)).filter(Boolean);
  renderMvpCandidates(candidates, fixture);
  renderMvpExtraView();
}

function renderMvpCandidates(candidates, fixture) {
  const box = document.querySelector("#mvpPlayers");
  const feedback = document.querySelector("#mvpFeedback");
  if (!box) return;
  if (!fixture || !candidates.length) {
    box.innerHTML = '<div class="empty">La votación se activará cuando publiquemos la convocatoria del partido.</div>';
    if (feedback) feedback.textContent = "";
    return;
  }
  const voteId = `${lineupTeam}-${fixture.round}-${fixture.date || "sin-fecha"}`;
  const store = getMvpStore();
  const alreadyVoted = Boolean(store.votes[voteId]);
  box.innerHTML = candidates.map(p => `
    <button class="mvpCandidate ${store.votes[voteId] === String(p.number) ? "selected" : ""}" type="button" data-mvp-player="${lineupEscape(p.number)}" ${alreadyVoted ? "disabled" : ""}>
      <span class="mvpCandidateAvatar">#${lineupEscape(p.number)}</span>
      <span><strong>${lineupEscape(p.name)}</strong><small>${lineupEscape(p.position || "Jugador")}</small></span>
    </button>`).join("");
  if (feedback) feedback.textContent = alreadyVoted
    ? "¡Gracias! Ya has votado en este partido desde este navegador."
    : "Selecciona un jugador para registrar tu voto en este dispositivo.";
  box.querySelectorAll("[data-mvp-player]").forEach(button => {
    button.addEventListener("click", () => castMvpVote(voteId, button.dataset.mvpPlayer, candidates, fixture));
  });
}

function castMvpVote(voteId, playerNumber, candidates, fixture) {
  const store = getMvpStore();
  if (store.votes[voteId]) return;
  const player = candidates.find(p => String(p.number) === String(playerNumber));
  if (!player) return;
  store.votes[voteId] = String(player.number);
  const existing = store.history.find(x => x.id === voteId);
  if (existing) existing.votes[String(player.number)] = (existing.votes[String(player.number)] || 0) + 1;
  else store.history.push({ id: voteId, team: lineupTeam, round: fixture.round, date: fixture.date || "", votes: { [String(player.number)]: 1 } });
  saveMvpStore(store);
  renderMvpCandidates(candidates, fixture);
  renderMvpExtraView();
}

function renderMvpExtraView() {
  const target = document.querySelector("#mvpExtraView");
  if (!target) return;
  const store = getMvpStore();
  const history = store.history.filter(x => x.team === lineupTeam);
  if (mvpView === "vote") {
    target.innerHTML = '<p class="note">Cada navegador puede registrar un voto por partido. Los votos todavía no se comparten entre distintos dispositivos.</p>';
    return;
  }
  if (mvpView === "ranking") {
    const totals = {};
    history.forEach(item => Object.entries(item.votes || {}).forEach(([number, count]) => {
      totals[number] = (totals[number] || 0) + Number(count || 0);
    }));
    const rows = Object.entries(totals).map(([number, votes]) => ({ player: playerByNumber(lineupTeam, number), votes }))
      .filter(x => x.player).sort((a,b) => b.votes-a.votes);
    target.innerHTML = rows.length ? `<div class="mvpRankingList">${rows.map((x,i) => `
      <div class="mvpRankingRow"><span class="rankNo">${i+1}</span><div><strong>${lineupEscape(x.player.name)}</strong><small>ROALCA ${lineupTeam} · #${x.player.number}</small></div><b>${x.votes} voto${x.votes===1?"":"s"}</b></div>`).join("")}</div>`
      : '<div class="empty">El ranking aparecerá cuando se registren los primeros votos en este navegador.</div>';
    return;
  }
  const items = history.slice().reverse();
  target.innerHTML = items.length ? items.map(item => {
    const winner = Object.entries(item.votes || {}).sort((a,b) => b[1]-a[1])[0];
    const player = winner ? playerByNumber(lineupTeam, winner[0]) : null;
    return `<div class="mvpHistoryItem"><div><strong>JORNADA ${lineupEscape(item.round)}</strong><small>${lineupEscape(item.date || "Fecha pendiente")}</small></div><b>${player ? lineupEscape(player.name) : "Sin resultado"}</b></div>`;
  }).join("") : '<div class="empty">Todavía no hay MVP registrados para este equipo.</div>';
}

function setupLineupControls() {
  const header = document.querySelector(".lineupTeamHeader");
  if (header && !document.querySelector("#lineupTeamTabs")) {
    const tabs = document.createElement("div");
    tabs.id = "lineupTeamTabs";
    tabs.className = "tabs small";
    tabs.innerHTML = '<button type="button" class="active" data-lineup-team="A">ROALCA A</button><button type="button" data-lineup-team="B">ROALCA B</button>';
    header.appendChild(tabs);
    tabs.querySelectorAll("[data-lineup-team]").forEach(button => button.addEventListener("click", () => {
      lineupTeam = button.dataset.lineupTeam;
      tabs.querySelectorAll("button").forEach(x => x.classList.toggle("active", x === button));
      renderLineup();
    }));
  }
  document.querySelectorAll("[data-mvp-view]").forEach(button => button.addEventListener("click", () => {
    mvpView = button.dataset.mvpView;
    document.querySelectorAll("[data-mvp-view]").forEach(x => x.classList.toggle("active", x === button));
    renderMvpExtraView();
  }));
}

setupLineupControls();
renderLineup();
