<!doctype html>  <html lang="es">  
<head>  
<meta charset="utf-8">  
<meta name="viewport" content="width=device-width,initial-scale=1">  
<meta name="theme-color" content="#0b0b10">  
<meta name="description" content="Roalca Fútbol Sala · Equipos, plantillas, agenda, resultados, clasificación y estadísticas.">  
<title>ROALCA FS · Fútbol Sala</title>  
<link rel="stylesheet" href="styles.css">  
</head>  
<body>  <header class="topbar">  
 <a class="brand" href="#inicio">  
  <img class="crest" src="escudo-roalca.png" alt="Escudo oficial de Roalca Fútbol Sala">  
  <span>ROALCA <b>FS</b><small>FÚTBOL SALA · SAN FERNANDO DE HENARES</small></span>  
 </a>  
 <button class="menuBtn" id="menuBtn" aria-label="Abrir menú">☰</button>  
 <nav id="nav">  
  <a href="#inicio">Inicio</a>  
  <a href="#clasificacion">Clasificación</a>  
  <a href="#plantilla">Plantilla</a>  
  <a href="#alineacion">Alineación</a>  
  <a href="#agenda">Agenda</a>  
  <a href="#resultados">Resultados</a>  
  <a href="#estadisticas">Estadísticas</a>  
 </nav>  
 <button class="themeBtn" id="themeBtn" aria-label="Cambiar tema">☼</button>  
</header>  <main>  <section class="hero" id="inicio">  
 <div class="heroText">  
  <p class="eyebrow">TEMPORADA 2026 / 2027 · 28ª TEMPORADA</p>  
  <h1>UN ESCUDO.<br><em>DOS EQUIPOS.</em></h1>  
  <p>La pasión por el fútbol sala se defiende jornada a jornada.</p>  
  <div class="heroBtns">  
   <a class="btn pink" href="#agenda">VER CALENDARIO</a>  
   <a class="btn ghost" href="#plantilla">NUESTROS JUGADORES</a>  
  </div>  
 </div>  
 <div class="heroMark">  
  <img class="bigcrest" src="escudo-roalca.png" alt="Escudo oficial de Roalca Fútbol Sala">  
  <small>COMPETIR · CRECER · DISFRUTAR</small>  
 </div>  
 <div class="heroStrip">  
  <span>ROALCA FS A</span><i></i>  
  <span>ROALCA FS B</span><i></i>  
  <span>DESDE 1998</span>  
 </div>  
</section>  <!-- CLASIFICACIONES -->  <section class="section" id="clasificacion">  
 <div class="sectionHead">  
  <div>  
   <p class="eyebrow">01 / COMPETICIÓN</p>  
   <h2>NUESTRA <em>CLASIFICACIÓN.</em></h2>  
  </div>  
  <span class="pill">TEMPORADA 2026/27</span>  
 </div>   <div class="classificationBlock classificationA">  
  <div class="classificationTitle">  
   <div>  
    <p class="eyebrow">DIVISIÓN DE HONOR</p>  
    <h3>ROALCA FS <em>A</em></h3>  
   </div>  
   <img src="escudo-roalca.png" alt="Escudo Roalca FS A">  
  </div>  
  <div class="classificationTableWrap">  
   <table class="classificationTable">  
    <thead>  
     <tr>  
      <th>POS</th>  
      <th class="teamColumn">EQUIPO</th>  
      <th>PTS</th>  
      <th>PJ</th>  
      <th>G</th>  
      <th>E</th>  
      <th>P</th>  
      <th>GF</th>  
      <th>GC</th>  
      <th>ÚLTIMOS</th>  
      <th>SAN.</th>  
     </tr>  
    </thead>  
    <tbody id="classificationA"></tbody>  
   </table>  
  </div>  
 </div>   <div class="classificationBlock classificationB">  
  <div class="classificationTitle">  
   <div>  
    <p class="eyebrow">AFICIONADOS · GRUPO A</p>  
    <h3>ROALCA FS <em>B</em></h3>  
   </div>  
   <img src="escudo-roalca.png" alt="Escudo Roalca FS B">  
  </div>  
  <div class="classificationTableWrap">  
   <table class="classificationTable">  
    <thead>  
     <tr>  
      <th>POS</th>  
      <th class="teamColumn">EQUIPO</th>  
      <th>PTS</th>  
      <th>PJ</th>  
      <th>G</th>  
      <th>E</th>  
      <th>P</th>  
      <th>GF</th>  
      <th>GC</th>  
      <th>ÚLTIMOS</th>  
      <th>SAN.</th>  
     </tr>  
    </thead>  
    <tbody id="classificationB"></tbody>  
   </table>  
  </div>  
 </div>  
</section>  <section class="section selector">  
 <div>  
  <p class="eyebrow">ELIGE TU EQUIPO</p>  
  <h2>UN CLUB, <em>DOS VESTUARIOS.</em></h2>  
 </div>  
 <div class="tabs" id="teamTabs">  
  <button class="active" data-team="A">ROALCA A</button>  
  <button data-team="B">ROALCA B</button>  
 </div>  
</section>  <section class="section" id="plantilla">  
 <div class="sectionHead">  
  <div>  
   <p class="eyebrow">02 / PLANTILLA</p>  
   <h2>LOS QUE DEFIENDEN <em>EL ESCUDO.</em></h2>  
  </div>  
  <span class="pill" id="rosterCount">14 JUGADORES</span>  
 </div>  
 <div class="positionFilters" id="positionFilters">  
  <button class="active" data-position="Todos">Todos</button>  
  <button data-position="Portero">Porteros</button>  
  <button data-position="Cierre">Cierres</button>  
  <button data-position="Ala">Alas</button>  
  <button data-position="Pívot">Pívots</button>  
 </div>  
 <div class="playersGrid" id="playersGrid"></div>  
</section>  <section class="section darkPanel" id="alineacion">  
 <div class="sectionHead">  
  <div>  
   <p class="eyebrow">03 / DÍA DE PARTIDO</p>  
   <h2>LA <em>ALINEACIÓN.</em></h2>  
  </div>  
  <span class="pill">ONCE / QUINTETO</span>  
 </div>  
 <div class="lineupEmpty">  
  <div class="court">  
   <div class="centerCircle"></div>  
   <div class="goal"></div>  
   <span class="courtLabel">ROALCA FS</span>  
  </div>  
  <div>  
   <h3>LA PIZARRA DEL MÍSTER</h3>  
   <p>Las alineaciones y los suplentes se publicarán aquí antes de cada encuentro.</p>  
   <small>Próxima actualización: cuando se confirme la convocatoria.</small>  
  </div>  
 </div>  
</section>  <section class="section" id="agenda">  
 <div class="sectionHead">  
  <div>  
   <p class="eyebrow">04 / COMPETICIÓN</p>  
   <h2>CALENDARIO <em>2026–2027.</em></h2>  
  </div>  
  <span class="pill">DIVISIÓN DE HONOR</span>  
 </div>  
 <div class="agendaTools">  
  <div class="tabs small" id="agendaMode">  
   <button class="active" data-mode="roalca">ROALCA</button>  
   <button data-mode="todos">TODOS</button>  
  </div>  
  <div class="tabs small">  
   <button class="active" data-agenda="A">ROALCA A</button>  
   <button data-agenda="B">ROALCA B</button>  
  </div>  
  <select id="roundFilter" aria-label="Filtrar jornada">  
   <option value="all">Todas las jornadas</option>  
  </select>  
 </div>  
 <div id="fixtures" class="fixtureList"></div>  
</section>  <section class="section darkPanel" id="resultados">  
 <div class="sectionHead">  
  <div>  
   <p class="eyebrow">05 / MARCADORES</p>  
   <h2>ÚLTIMOS <em>RESULTADOS.</em></h2>  
  </div>  
  <span class="pill">OFICIALES</span>  
 </div>  
 <div id="results" class="resultCard"></div>  
</section>  <section class="section" id="estadisticas">  
 <div class="sectionHead">  
  <div>  
   <p class="eyebrow">06 / NÚMEROS DEL EQUIPO</p>  
   <h2>ESTADÍSTICAS <em>ROALCA.</em></h2>  
  </div>  
  <span class="pill">TEMPORADA 2026/27</span>  
 </div>  
 <div class="statsTeamTabs">  
  <button class="active" data-stat-team="A">ROALCA A</button>  
  <button data-stat-team="B">ROALCA B</button>  
</div>  <div class="statsTabs">  
  <button class="active" data-stat="goals">Goleadores ⚽️</button>  
  <button data-stat="assists">Asistencias 🙋🏻‍♂️</button>  
  <button data-stat="cards">Tarjetas 🟨🟥</button>  
  <button data-stat="zamoras">Zamoras 🧤</button>  
</div>  
 <div id="statsTable"></div>  
 <p class="note" id="statsNote"></p>  
</section>  <section class="section sponsors">  
 <p class="eyebrow">GRACIAS POR JUGAR CON NOSOTROS</p>  
 <h2>NUESTROS <em>PATROCINADORES.</em></h2>  
 <div class="sponsorGrid">  
  <div>MILLENIUM</div>  
  <div>BAR <b>SIMSOM</b></div>  
  <div>URBAN COMBAT</div>  
 </div>  
</section>  </main>  <footer>  
 <span class="brand">  
  <img class="crest" src="escudo-roalca.png" alt="Escudo oficial de Roalca Fútbol Sala">  
  <span>ROALCA <b>FS</b></span>  
 </span>  
 <small>FÚTBOL SALA · SAN FERNANDO DE HENARES · © <span id="year"></span></small>  
 <a href="#inicio">VOLVER ARRIBA ↑</a>  
</footer>  <nav class="bottom-nav">  
  <a href="#inicio"><span>⌂</span>Inicio</a>  
  <a href="#clasificacion"><span>🏆</span>Clasificación</a>  
  <a href="#plantilla"><span>⚽</span>Jugadores</a>  
  <a href="#resultados"><span>📊</span>Resultados</a>  
  <a href="#estadisticas"><span>📈</span>Estadísticas</a>  
</nav>  <script src="data.js"></script>  <script src="script.js"></script>  </body>  
</html>  
