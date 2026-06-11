let mazo = [];

const figuras = ["C", "D", "H", "S"];
const alfabeticos = ["A", "J", "Q", "K"];

let cartas_jugador = [];
let cartas_pc = [];

let puntucion_jugador = 0;
let puntos_pc = 0;

// Botones
const boton_iniciar_juego = document.getElementById("boton_juego_nuevo");
const boton_pedir = document.getElementById("boton_pedir_carta");
const boton_parar = document.getElementById("boton_parar");

// Mesas
const mesa_jugador = document.getElementById("cartas_jugador");
const mesa_pc = document.getElementById("cartas_pc");

// Marcadores
const lblJugador = document.getElementById("puntos_jugador");
const lblPC = document.getElementById("puntos_pc");

// ==========================================
// Actualizar marcador
// ==========================================

const actualizarPuntos = () => {
  lblJugador.innerText = puntucion_jugador;
  lblPC.innerText = puntos_pc;
};

// ==========================================
// Calcular suma de cartas
// ==========================================

const suma = (cartas) => {
  let total = 0;
  let ases = 0;

  cartas.forEach((carta) => {
    let valor = carta.slice(0, -1);

    if (!isNaN(valor)) {
      total += Number(valor);
    } else if (valor === "A") {
      ases++;
    } else {
      total += 10;
    }
  });

  for (let i = 0; i < ases; i++) {
    if (total + 11 <= 21) {
      total += 11;
    } else {
      total += 1;
    }
  }

  return total;
};

// ==========================================
// Crear mazo
// ==========================================

const crear_mazo = () => {
  mazo = [];

  // Limpiar variables
  cartas_jugador = [];
  cartas_pc = [];

  puntucion_jugador = 0;
  puntos_pc = 0;

  // Limpiar mesa
  mesa_jugador.innerHTML = "";
  mesa_pc.innerHTML = "";

  actualizarPuntos();

  // Habilitar botones
  boton_pedir.disabled = false;
  boton_parar.disabled = false;

  // Cartas numéricas
  for (let figura of figuras) {
    for (let valor = 2; valor <= 10; valor++) {
      mazo.push(`${valor}${figura}`);
    }
  }

  // Figuras
  for (let figura of figuras) {
    for (let letra of alfabeticos) {
      mazo.push(`${letra}${figura}`);
    }
  }

  mazo = _.shuffle(mazo);

  console.log("Mazo creado:", mazo);

  return mazo;
};

// ==========================================
// Dibujar carta
// ==========================================

const dibujarCarta = (carta, mesa) => {
  const carta_img = document.createElement("img");

  carta_img.src = `assets/cartas/${carta}.png`;

  carta_img.classList.add("carta");

  mesa.append(carta_img);
};

// ==========================================
// Pedir carta jugador
// ==========================================

const pedir_carta = () => {
  if (mazo.length === 0) {
    alert("Primero inicia un juego nuevo.");
    return;
  }

  const carta = mazo.pop();

  cartas_jugador.push(carta);

  dibujarCarta(carta, mesa_jugador);

  puntucion_jugador = suma(cartas_jugador);

  actualizarPuntos();

  if (puntucion_jugador > 21) {
    alert("Te pasaste de 21");

    boton_pedir.disabled = true;
    boton_parar.disabled = true;

    turnoPC();
  } else if (puntucion_jugador === 21) {
    alert("¡21!");

    boton_pedir.disabled = true;
    boton_parar.disabled = true;

    turnoPC();
  }
};

// ==========================================
// Turno PC
// ==========================================

const turnoPC = () => {
  while (puntos_pc < puntucion_jugador && puntucion_jugador <= 21) {
    const carta = mazo.pop();

    cartas_pc.push(carta);

    dibujarCarta(carta, mesa_pc);

    puntos_pc = suma(cartas_pc);

    actualizarPuntos();
  }

  setTimeout(() => {
    if (puntucion_jugador > 21) {
      alert("La PC gana");
    } else if (puntos_pc > 21) {
      alert("Ganaste");
    } else if (puntos_pc === puntucion_jugador) {
      alert("Empate");
    } else if (puntos_pc > puntucion_jugador) {
      alert("La PC gana");
    } else {
      alert("Ganaste");
    }
  }, 500);
};

// ==========================================
// Eventos
// ==========================================

boton_iniciar_juego.addEventListener("click", crear_mazo);

boton_pedir.addEventListener("click", pedir_carta);

boton_parar.addEventListener("click", () => {
  if (mazo.length === 0) {
    alert("Primero inicia un juego nuevo.");
    return;
  }

  boton_pedir.disabled = true;
  boton_parar.disabled = true;

  turnoPC();
});

// Iniciar con botones bloqueados
boton_pedir.disabled = true;
boton_parar.disabled = true;
