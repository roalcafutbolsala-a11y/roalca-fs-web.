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
    ]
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
    ]
  }
};
/* =================================
   PRÓXIMOS PARTIDOS EN PORTADA
   Edita aquí los marcadores cuando termine cada encuentro.
   Ejemplo: A: { 6: { homeScore: 3, awayScore: 2 } }
================================= */
const homeMatchResults = {
  A: {},
  B: {}
};
const selectedRoundByTeam = { A: null, B: null };

function parseFixtureDate(value) {
  if (!value) return null;
  const parts = String(value).split('/').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return null;
  return new Date(parts[2], parts[1] - 1, parts[0], 23, 59, 59, 999);
}

function getRoalcaMatch(round) {
  if (!round || !Array.isArray(round.matches)) return null;
  const index = round.matches.findIndex(m => isRoalca(m.home) || isRoalca(m.away));
  return index < 0 ? null : { ...round.matches[index], index };
}

function getMatchTiming(teamKey, round, match) {
  const detail = fixtureDetails[teamKey]?.[round.round]?.[match.index] || null;
  const dateText = detail?.[0] || round.date || '';
  const date = parseFixtureDate(dateText);
  if (date && detail?.[1]) {
    const [hour, minute] = detail[1].split(':').map(Number);
    date.setHours(hour || 0, minute || 0, 0, 0);
  }
  return { detail, dateText, date };
}

function getCurrentOrNextRound(teamKey) {
  const rounds = (teamKey === 'A' ? D.fixturesA : D.fixturesB) || [];
  const now = new Date();
  const fixtures = rounds.map(round => {
    const match = getRoalcaMatch(round);
    if (!match) return null;
    const timing = getMatchTiming(teamKey, round, match);
    return { round, match, ...timing };
  }).filter(Boolean).filter(item => item.date);

  if (!fixtures.length) return null;
  fixtures.sort((a, b) => a.date - b.date);

  // Mantiene el encuentro hasta 48 horas después de su fecha/hora.
  const stillInWindow = fixtures.find(item => {
    const expiry = new Date(item.date.getTime() + 48 * 60 * 60 * 1000);
    return now >= item.date && now <= expiry;
  });
  if (stillInWindow) return stillInWindow;

  const upcoming = fixtures.find(item => item.date > now);
  return upcoming || fixtures[fixtures.length - 1];
}

function renderHomeNextMatches() {
  const container = $('#homeNextMatches');
  if (!container) return;

  container.innerHTML = ['A', 'B'].map(teamKey => {
    const item = getCurrentOrNextRound(teamKey);
    if (!item) return `<article class="homeMatchCard homeMatch${teamKey}"><p class="eyebrow">ROALCA FS ${teamKey}</p><p class="homeMatchUnavailable">Calendario pendiente de cargar.</p></article>`;

    const { round, match, detail, dateText } = item;
    const scores = homeMatchResults[teamKey]?.[round.round] || { homeScore: 0, awayScore: 0 };
    const home = isRoalca(match.home);
    const homeName = shortName(match.home);
    const awayName = shortName(match.away);
    const meta = [dateText ? `📅 ${dateText}` : '', detail?.[1] ? `🕒 ${detail[1]} h` : '', detail?.[2] ? `📍 ${detail[2]}` : ''].filter(Boolean).join(' · ');

    return `
      <article class="homeMatchCard homeMatch${teamKey}">
        <div class="homeMatchTop"><span>ROALCA FS ${teamKey}</span><b>JORNADA ${round.round}</b></div>
        <div class="homeMatchTeams">
          <div class="homeMatchTeam ${home ? 'isRoalca' : ''}"><span class="homeMatchCrest">${crestHtml(match.home)}</span><strong>${homeName}</strong></div>
          <div class="homeMatchScore">${scores.homeScore ?? 0} <i>–</i> ${scores.awayScore ?? 0}</div>
          <div class="homeMatchTeam away ${!home ? 'isRoalca' : ''}"><span class="homeMatchCrest">${crestHtml(match.away)}</span><strong>${awayName}</strong></div>
        </div>
        <div class="homeMatchMeta">${meta || 'Horario y pabellón pendientes de confirmar'}</div>
      </article>
    `;
  }).join('');
}

function renderFixtures() {
  const sel = $('#roundFilter');
  if (!sel) return;
  const rounds = (agendaTeam === 'A' ? D.fixturesA : D.fixturesB) || [];
  sel.innerHTML = rounds.map(f => `<option value="${f.round}">Jornada ${f.round}</option>`).join('');

  const autoRound = getCurrentOrNextRound(agendaTeam)?.round;
  const saved = selectedRoundByTeam[agendaTeam];
  const chosen = rounds.some(f => String(f.round) === String(saved))
    ? String(saved)
    : (autoRound != null ? String(autoRound) : (rounds.length ? String(rounds[0].round) : ''));
  sel.value = chosen;
  const round = rounds.find(f => String(f.round) === chosen);

  const matches = round
    ? round.matches.map((m, index) => ({ ...m, index })).filter(m =>
        agendaMode === 'todos' || isRoalca(m.home) || isRoalca(m.away)
      )
    : [];

  $('#fixtures').innerHTML = matches.length
    ? `<div class="fixtureRoundHead"><b>JORNADA ${round.round}</b><span>${round.date || ''}</span></div>` +
      matches.map(m => {
        const home = isRoalca(m.home);
        const away = isRoalca(m.away);
        const score = m.homeScore !== null && m.homeScore !== undefined
          ? `${m.homeScore} - ${m.awayScore}` : 'VS';
        const detail = fixtureDetails[agendaTeam]?.[round.round]?.[m.index];
        const meta = detail ? [detail[0] ? `📅 ${detail[0]}` : '', detail[1] ? `🕒 ${detail[1]} h` : '', detail[2] ? `📍 ${detail[2]}` : ''].filter(Boolean).join(' · ') : '';
        return `
          <article class="fixture">
            <div class="fixtureTeam ${home ? 'roalcaTeam' : ''}"><span class="teamCrest">${crestHtml(m.home)}</span><b>${shortName(m.home)}</b></div>
            <div class="fixtureScore">${score}</div>
            <div class="fixtureTeam away ${away ? 'roalcaTeam' : ''}"><b>${shortName(m.away)}</b><span class="teamCrest">${crestHtml(m.away)}</span></div>
            ${meta ? `<div class="fixtureMeta">${meta}</div>` : ''}
          </article>`;
      }).join('')
    : '<div class="empty">No hay partidos para esta jornada.</div>';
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

$("#roundFilter").onchange = () => { selectedRoundByTeam[agendaTeam] = $("#roundFilter").value; renderFixtures(); };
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
renderHomeNextMatches();
renderFixtures();
renderResults();
renderStats();
