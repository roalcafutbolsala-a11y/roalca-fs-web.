const D = window.ROALCA_DATA;

let team = "A";
// SUPABASE - VOTACIONES MVP
const SUPABASE_URL = "https://hogwfqpbmwrsyhxwcevp.supabase.co";
const SUPABASE_KEY = "sb_publishable_H0sQ6-4qKHN8AsEXL4mEFw_Yr-a4HiH";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);
console.log("Supabase cargado:", !!window.supabase);
console.log("Cliente creado:", !!supabaseClient);

supabaseClient
  .from("mvp_matches")
  .select("id,team,round_number")
  .limit(3)
  .then(({ data, error }) => {
    console.log("Prueba jornadas:", data);
    console.error("Error Supabase:", error);
  });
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

const resultFilter = { team: 'A', round: null, autoRound: true };

const resultScorers = {
  A: {
    1: ['Fran (2)', 'Juanjo (2)', 'Pablo (1)', 'Perona (1)', 'D. Jiménez (1)', 'Thito (1)'],
    2: ['Perona (2)', 'Fran (1)', 'D. Jiménez (1)', 'Thito (1)'],
    3: ['Juanjo (3)', 'Albert (2)', 'Fran (1)', 'Perona (1)', 'Dani (1)', 'Isaac (1)'],
    4: ['Fran (2)']
  },
  B: {
    1: ['Adri (1)', 'Enzo (1)', 'Baena (1)', 'Aarón (1)'],
    2: ['Berlanga (2)', 'Baena (1)', 'Albert (1)'],
    3: ['Berlanga (1)', 'Albert (1)', 'Polo (1)'],
    4: ['Berlanga (2)']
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
  // Default: última jornada cuya fecha ya llegó y en la que se ha cargado
  // al menos un marcador real. No se basa en el número de jornada,
  // por lo que jornadas aplazadas no adelantan el histórico.
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const completed = rounds.filter(round => {
    const dateText = round.A?.date || round.B?.date || '';
    const parts = dateText.split('/');
    if (parts.length !== 3) return false;
    const date = new Date(Number(parts[2]), Number(parts[1]) - 1, Number(parts[0]));
    if (Number.isNaN(date.getTime()) || date > today) return false;
    const fixtures = [...(round.A?.matches || []), ...(round.B?.matches || [])];
    return fixtures.some(match =>
      Number.isFinite(Number(match.homeScore)) && match.homeScore !== null && match.homeScore !== '' &&
      Number.isFinite(Number(match.awayScore)) && match.awayScore !== null && match.awayScore !== ''
    );
  });
  return completed.sort((a, b) => Number(b.round) - Number(a.round))[0]?.round || 1;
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
renderPlayers();
renderFixtures();
renderHomeNextMatches();
renderResults();
renderStats();

/* =========================================
   ROALCA MVP - SESIÓN ANÓNIMA
========================================= */

async function mvpEnsureSession() {
  const { data: sessionData, error: sessionError } =
    await supabaseClient.auth.getSession();

  if (sessionError) throw sessionError;

  if (sessionData.session) {
    return sessionData.session;
  }

  const { data, error } =
    await supabaseClient.auth.signInAnonymously();

  if (error) throw error;

  return data.session;
}

/* =========================================
   ROALCA MVP - CARGAR JORNADAS
========================================= */

async function mvpLoadMatches() {
  const { data, error } = await supabaseClient
    .from("mvp_matches")
    .select("*")
    .order("round_number", { ascending: false });

  if (error) {
    console.error("Error cargando jornadas MVP:", error);
    throw error;
  }

  return data || [];
}


/* =========================================
   ROALCA MVP - CARGAR CONVOCATORIA
========================================= */

async function mvpLoadCandidates(matchId) {
  const { data, error } = await supabaseClient
    .from("mvp_candidates")
    .select("*")
    .eq("match_id", matchId)
    .order("shirt_number", { ascending: true });

  if (error) {
    console.error("Error cargando candidatos MVP:", error);
    throw error;
  }

  return data || [];
}


/* =========================================
   ROALCA MVP - SELECTOR DE JORNADAS
========================================= */

async function mvpInitMatchSelector() {
  const selector = document.getElementById("mvpMatchSelector");

  if (!selector) {
    console.warn("No se encuentra #mvpMatchSelector");
    return;
  }

  selector.innerHTML =
    '<option value="">Consultando jornadas...</option>';

  try {
    console.log("MVP: consultando Supabase...");

    const { data, error } = await supabaseClient
      .from("mvp_matches")
      .select("id, team, season, round_number, status")
      .order("round_number", { ascending: false });

    if (error) {
      console.error("Supabase MVP error:", error);
      throw error;
    }

    console.log("Jornadas recibidas:", data);

    selector.innerHTML =
      '<option value="">Selecciona jornada</option>';

    if (!data || data.length === 0) {
      selector.innerHTML =
        '<option value="">No hay jornadas publicadas</option>';
      return;
    }

    data.forEach(match => {
      const option = document.createElement("option");
      option.value = match.id;
      option.textContent =
        `Jornada ${match.round_number} · Roalca ${match.team}`;

      selector.appendChild(option);
    });

  } catch (error) {
    console.error("Error cargando jornadas MVP:", error);

    selector.innerHTML =
      '<option value="">Error al cargar jornadas</option>';
  }
}

/* =========================================
   ROALCA MVP - MOSTRAR CONVOCADOS
========================================= */

async function mvpRenderCandidates(matchId) {
  const container = document.getElementById("mvpCandidates");

  if (!container) return;

  container.innerHTML = "<p>Cargando convocados...</p>";

  try {
    const candidates = await mvpLoadCandidates(matchId);

    container.innerHTML = "";

    if (!candidates.length) {
      container.innerHTML =
        "<p>Esta jornada todavía no tiene convocatoria publicada.</p>";
      return;
    }

    candidates.forEach(player => {
      const item = document.createElement("div");
      item.className = "mvp-candidate";

      const label = document.createElement("label");
      const radio = document.createElement("input");

      radio.type = "radio";
      radio.name = "mvpCandidate";
      radio.value = player.id;

      label.appendChild(radio);

      const text = document.createElement("span");
      text.textContent =
        `#${player.shirt_number ?? "-"} ${player.player_name}`;

      label.appendChild(text);
      item.appendChild(label);
      container.appendChild(item);
    });

  } catch (error) {
    console.error(error);
    container.innerHTML =
      "<p>No se pudieron cargar los convocados.</p>";
  }
}

/* Escuchar cambios de jornada */
document
  .getElementById("mvpMatchSelector")
  ?.addEventListener("change", event => {
    const matchId = event.target.value;

    const container = document.getElementById("mvpCandidates");
    if (container) container.innerHTML = "";

    if (matchId) {
      mvpRenderCandidates(matchId);
    }
  });


/* =========================================
   ROALCA MVP - EMITIR VOTO
========================================= */

async function mvpCastVote(matchId, candidateId) {
  try {
    await mvpEnsureSession();

    const { data, error } = await supabaseClient.rpc(
      "cast_mvp_vote",
      {
        p_match_id: matchId,
        p_candidate_id: candidateId
      }
    );

    if (error) throw error;

    return {
      success: true,
      voteId: data
    };

  } catch (error) {
    console.error("Error al votar MVP:", error);

    return {
      success: false,
      message: error.message || "No se pudo registrar el voto."
    };
  }
}


/* =========================================
   ROALCA MVP - BOTÓN DE VOTACIÓN
========================================= */

document
  .getElementById("mvpVoteButton")
  ?.addEventListener("click", async () => {
    const selector = document.getElementById("mvpMatchSelector");
    const message = document.getElementById("mvpVoteMessage");

    const matchId = selector?.value;
    const selected = document.querySelector(
      'input[name="mvpCandidate"]:checked'
    );

    if (!matchId) {
      message.textContent = "Selecciona primero una jornada.";
      return;
    }

    if (!selected) {
      message.textContent = "Selecciona un jugador para votar.";
      return;
    }

    const button = document.getElementById("mvpVoteButton");
    button.disabled = true;
    message.textContent = "Registrando tu voto...";

    const result = await mvpCastVote(matchId, selected.value);

    if (result.success) {
      message.textContent = "¡Tu voto se ha registrado correctamente! ⚽";
      document.querySelectorAll(
        'input[name="mvpCandidate"]'
      ).forEach(input => input.disabled = true);
    } else {
      message.textContent =
        result.message || "No se pudo registrar el voto.";
    }

    button.disabled = false;
  });


/* =========================================
   ROALCA MVP - INICIALIZACIÓN
========================================= */

async function mvpInitialize() {
  try {
    await mvpEnsureSession();
    await mvpInitMatchSelector();

    console.log("Sistema MVP Roalca inicializado correctamente.");
  } catch (error) {
    console.error("Error inicializando MVP:", error);
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", mvpInitialize);
} else {
  mvpInitialize();
}

