// BASE DE DATOS DE FICHAS TÉCNICAS Y LECTURAS CURATORIALES
const fichasData = {
  sala1: {
    categoria: "SALA I • EL NACIMIENTO DESDE LA CRÍTICA A LA MODERNIDAD",
    titulo: "Génesis Fragmentada",
    campos: [
      {
        label: "Origen del Movimiento",
        valor: "Surgió a finales de los años sesenta como crítica a la arquitectura moderna. Frente a las cajas de vidrio y concreto sin adornos, recuperó el color, el ornamento, el humor y las referencias históricas (columnas, frontones y arcos) usados de forma irónica."
      },
      {
        label: "Marco Filosófico (Lyotard, 1979)",
        valor: "Jean-François Lyotard publicó «La condición posmoderna», describiendo el fin de los grandes relatos únicos. La arquitectura adopta esa apertura aceptando la diversidad de estilos, gustos y culturas donde conviven lo culto y lo popular, lo antiguo y lo nuevo."
      },
      {
        label: "Manifiesto de Venturi (1964–1966)",
        valor: "Robert Venturi publicó «Complejidad y contradicción en la arquitectura» (1966), respondiendo al «menos es más» de Mies van der Rohe con «menos es aburrido». Su Casa Vanna Venturi (1964) reinterpretó las grandes cubiertas del estilo shingle del siglo XIX."
      },
      {
        label: "1972: Las Vegas y Pruitt-Igoe",
        valor: "Venturi, Denise Scott Brown y Steven Izenour publicaron «Aprendiendo de Las Vegas», reivindicando la arquitectura comercial. Ese mismo año se dinamitó el conjunto Pruitt-Igoe en San Luis (EE. UU.), hito usado por Charles Jencks para declarar simbólicamente «la muerte de la arquitectura moderna»."
      },
      {
        label: "Consagración Internacional (1980)",
        valor: "La primera Bienal de Arquitectura de Venecia, dirigida por Paolo Portoghesi, presentó la «Strada Novissima», una calle de fachadas diseñadas por arquitectos posmodernos que proyectó el movimiento a nivel mundial."
      }
    ]
  },
  sala2: {
    categoria: "SALA II • EL MOMENTO DE MAYOR MEZCLA ESTILÍSTICA",
    titulo: "Cumbre Híbrida",
    campos: [
      {
        label: "Apogeo Arquitectónico (1980–1984)",
        valor: "Tras «La presenza del passato» y la Strada Novissima en Venecia (1980), se inauguran obras emblemáticas como el Portland Building de Michael Graves (1982), el Edificio AT&T de Philip Johnson y John Burgee (1984) y la Neue Staatsgalerie de James Stirling (1984)."
      },
      {
        label: "Escultura: Damien Hirst (1991)",
        valor: "«A Thousand Years» (1991): Vitrina rectangular de vidrio y acero que deconstruye la naturaleza muerta (vanitas), enfrentando el ciclo de vida y muerte mediante una cabeza de vaca, larvas de mosca y un matamoscas electrónico de luz ultravioleta."
      },
      {
        label: "Pintura / Femmage: Miriam Schapiro (1976)",
        valor: "«Anatomy of a Kimono» (1976): Empleó trozos de tela de kimonos japoneses junto con collage, pintura y bordado, uniendo el «arte elevado» y el «arte decorativo» mediante una apropiación transcultural y feminista."
      },
      {
        label: "Transición Final",
        valor: "A partir de finales de la década de 1980, nuevas corrientes como el deconstructivismo comenzaron a ganar protagonismo, iniciando el declive del movimiento."
      }
    ]
  },
  sala4: {
    categoria: "SALA IV • EL DESVANECIMIENTO DEL MOVIMIENTO",
    titulo: "Horizonte Disperso",
    campos: [
      {
        label: "Debate Estético y Popular",
        valor: "Obras como el Edificio AT&T de Philip Johnson, reconocido por su coronación inspirada en el estilo «Chippendale», despertaron opiniones encontradas por su carácter decorativo y su reinterpretación de la cultura popular."
      },
      {
        label: "Críticas Funcionales",
        valor: "Algunas edificaciones enfrentaron críticas técnicas y funcionales con el paso del tiempo, como el Portland Building, que requirió una importante rehabilitación para resolver filtraciones, modernizar sistemas e incorporar mejoras estructurales."
      },
      {
        label: "Giro hacia el Deconstructivismo (1988)",
        valor: "La exposición «Deconstructivist Architecture», presentada en 1988 en el Museo de Arte Moderno de Nueva York (MoMA), marcó el surgimiento de nuevas tendencias y señaló el declive de la influencia posmoderna hacia comienzos de los años noventa."
      }
    ]
  },
  piezaMes: {
    categoria: "PIEZA DEL MES DE DICIEMBRE • OBRA DESTACADA",
    titulo: "Casa Vanna Venturi (1964)",
    campos: [
      { label: "Arquitecto", valor: "Robert Venturi" },
      { label: "Año y Ubicación", valor: "1964 — Chestnut Hill, Filadelfia, Estados Unidos" },
      { label: "Características Formales", valor: "Fachada simétrica alterada con frontón partido, chimenea central desplazada, arco ornamental aplicado sobre el dintel y reinterpretación de las grandes cubiertas del estilo shingle del siglo XIX." },
      { label: "Características Funcionales", valor: "Vivienda unifamiliar diseñada para su madre, articulada en torno al núcleo central de la chimenea y la escalera con espacios interiores complejos y de escalas variables." },
      { label: "Relevancia Patrimonial", valor: "Considerada la primera obra manifiesto de la arquitectura postmoderna, sintetiza la crítica a la pureza moderna formulada en «Complejidad y contradicción en la arquitectura»." }
    ]
  }
};

function openFicha(key) {
  const data = fichasData[key];
  if (!data) return;

  const rowsHTML = data.campos.map(item => `
    <tr>
      <th>${item.label}</th>
      <td>${item.valor}</td>
    </tr>
  `).join("");

  document.getElementById("modalBody").innerHTML = `
    <span class="eyebrow">${data.categoria}</span>
    <h2>${data.titulo}</h2>
    <table class="ficha-table">
      <tbody>${rowsHTML}</tbody>
    </table>
  `;

  document.getElementById("fichaModal").classList.add("open");
}

function closeFicha() {
  document.getElementById("fichaModal").classList.remove("open");
}

function closeModalOutside(event) {
  if (event.target.id === "fichaModal") {
    closeFicha();
  }
}

// SALA AUDIOVISUAL: 2 VIDEOS LOCALES DESCARGADOS
// SALA AUDIOVISUAL: VIDEOS DE SALA I Y SALA IV
const archiveContent = {
  video1: {
    mediaHTML: `
      <div class="archive-media">
        <video controls preload="metadata">
          <source src="videos/video 1.mp4" type="video/mp4" />
          <source src="videos/video1.mp4" type="video/mp4" />
          Tu navegador no soporta la reproducción de video HTML5.
        </video>
      </div>`,
    kicker: "PROYECCIÓN 01 • SALA I",
    titulo: "Génesis Fragmentada: El Nacimiento desde la Crítica a la Modernidad",
    descripcion: "Presentación audiovisual sobre la eclosión del movimiento postmoderno a finales de los años sesenta, la crítica al racionalismo moderno y el marco filosófico de Jean-François Lyotard.",
    nota: "Archivo Audiovisual I • El Laberinto de Copias"
  },
  video2: {
    mediaHTML: `
      <div class="archive-media">
        <video controls preload="metadata">
          <source src="videos/video 2.mp4" type="video/mp4" />
          <source src="videos/video2.mp4" type="video/mp4" />
          Tu navegador no soporta la reproducción de video HTML5.
        </video>
      </div>`,
    kicker: "PROYECCIÓN 02 • SALA IV",
    titulo: "Horizonte Disperso: El Desvanecimiento del Movimiento",
    descripcion: "Análisis audiovisual del debate estético y funcional en obras emblemáticas como el Edificio AT&T y la transición hacia nuevas corrientes arquitectónicas a finales de los años ochenta.",
    nota: "Archivo Audiovisual II • El Laberinto de Copias"
  }
};
function switchArchiveTab(tabKey, btnElement) {
  document.querySelectorAll(".tab-btn").forEach(btn => btn.classList.remove("active"));
  if (btnElement) btnElement.classList.add("active");

  const item = archiveContent[tabKey];
  if (!item) return;

  document.getElementById("archiveDisplay").innerHTML = `
    ${item.mediaHTML}
    <div class="archive-details">
      <span class="eyebrow">${item.kicker}</span>
      <h3>${item.titulo}</h3>
      <p>${item.descripcion}</p>
      <div class="thin-divider"></div>
      <p style="font-size:0.84rem; color:var(--text-dark); font-weight:500;">${item.nota}</p>
    </div>
  `;
}

switchArchiveTab("video1");

// TALLER DE RECONSTRUCCIÓN (ROMPECABEZAS DESLIZANTE 3x3)
const puzzlesData = [
  {
    title: "Casa Vanna Venturi (1964) — Robert Venturi",
    desc: "Haz clic en una pieza contigua al espacio vacío para reconstruir esta obra fundacional en Filadelfia.",
    img: "img/Vanna-Venturi-House.jpeg"
  },
  {
    title: "Portland Building (1982) — Michael Graves",
    desc: "Ordena los bloques para revelar la composición policromática y monumental de este ícono cívico.",
    img: "img/Portland-Building.jpg.jpeg"
  },
  {
    title: "Edificio AT&T (1984) — Philip Johnson",
    desc: "Reconstruye el rascacielos neoyorquino célebre por su remate inspirado en el estilo Chippendale.",
    img: "img/EDIFICIO AT&T.jpg.jpeg"
  }
];

let currentPuzzleIdx = 0;
let boardState = [0, 1, 2, 3, 4, 5, 6, 7, 8];
let moves = 0;

function selectPuzzle(idx, btn) {
  currentPuzzleIdx = idx;
  document.querySelectorAll(".puzzle-choice").forEach(b => b.classList.remove("active"));
  if (btn) btn.classList.add("active");

  document.getElementById("puzzleTitle").textContent = puzzlesData[idx].title;
  document.getElementById("puzzleDesc").textContent = puzzlesData[idx].desc;
  shufflePuzzle();
}

function shufflePuzzle() {
  boardState = [0, 1, 2, 3, 4, 5, 6, 7, 8];
  for (let i = 0; i < 45; i++) {
    const emptyPos = boardState.indexOf(8);
    const neighbors = getValidNeighbors(emptyPos);
    const randNeighbor = neighbors[Math.floor(Math.random() * neighbors.length)];
    [boardState[emptyPos], boardState[randNeighbor]] = [boardState[randNeighbor], boardState[emptyPos]];
  }
  moves = 0;
  updateStats("En proceso");
  renderPuzzle();
}

function solvePuzzlePreview() {
  boardState = [0, 1, 2, 3, 4, 5, 6, 7, 8];
  updateStats("Obra revelada");
  renderPuzzle();
}

function getValidNeighbors(pos) {
  const row = Math.floor(pos / 3);
  const col = pos % 3;
  const neighbors = [];
  if (row > 0) neighbors.push(pos - 3);
  if (row < 2) neighbors.push(pos + 3);
  if (col > 0) neighbors.push(pos - 1);
  if (col < 2) neighbors.push(pos + 1);
  return neighbors;
}

function handleTileClick(pos) {
  const emptyPos = boardState.indexOf(8);
  const neighbors = getValidNeighbors(emptyPos);
  if (neighbors.includes(pos)) {
    [boardState[emptyPos], boardState[pos]] = [boardState[pos], boardState[emptyPos]];
    moves++;
    const isSolved = boardState.every((val, index) => val === index);
    updateStats(isSolved ? "¡Reconstrucción completada!" : "En proceso");
    renderPuzzle();
  }
}

function updateStats(statusText) {
  document.getElementById("moveCounter").textContent = moves;
  document.getElementById("puzzleStatus").textContent = statusText;
}

function renderPuzzle() {
  const board = document.getElementById("puzzleBoard");
  const imgUrl = puzzlesData[currentPuzzleIdx].img;
  board.innerHTML = "";

  boardState.forEach((tileVal, pos) => {
    const tile = document.createElement("div");
    tile.className = "puzzle-tile" + (tileVal === 8 ? " empty" : "");

    if (tileVal !== 8) {
      const origRow = Math.floor(tileVal / 3);
      const origCol = tileVal % 3;
      tile.style.backgroundImage = `url('${imgUrl}')`;
      tile.style.backgroundPosition = `${origCol * 50}% ${origRow * 50}%`;
      tile.onclick = () => handleTileClick(pos);
    }

    board.appendChild(tile);
  });
}

shufflePuzzle();

// FORMULARIO DE CONTÁCTANOS / COMENTARIOS
document.getElementById("commentForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const name = document.getElementById("visitorName").value.trim();
  const email = document.getElementById("visitorEmail").value.trim();
  const message = document.getElementById("visitorMessage").value.trim();

  if (!name || !message) return;

  const list = document.getElementById("commentsList");
  const article = document.createElement("article");
  article.className = "comment-item";
  article.innerHTML = `
    <div class="comment-header">
      <strong>${escapeHTML(name)}</strong>
      <span>${escapeHTML(email)}</span>
    </div>
    <p>${escapeHTML(message)}</p>
  `;

  list.prepend(article);
  this.reset();
});

function escapeHTML(str) {
  return str.replace(/[&<>"']/g, m => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[m]));
}

// BARRA DE PROGRESO Y NAVEGACIÓN ACTIVA
window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = (scrollTop / docHeight) * 100;
  document.getElementById("progressBar").style.width = progress + "%";

  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll(".nav-links a");

  sections.forEach(sec => {
    const top = sec.offsetTop - 130;
    const height = sec.offsetHeight;
    const id = sec.getAttribute("id");
    if (scrollTop >= top && scrollTop < top + height) {
      navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === "#" + id) {
          link.classList.add("active");
        }
      });
    }
  });
});