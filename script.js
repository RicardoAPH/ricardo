/**
 * JUEGO DE VEINTIUNO (BLACKJACK)
 * Lógica principal del tablero
 */

let mazo = [];
const figuras = ["C", "D", "H", "S"];
const alfabeticos = ["A", "J", "Q", "K"];

let cartas_jugador = [];
let cartas_pc = [];

let puntucion_jugador = 0;
let puntos_pc = 0;

// Referencias del DOM (Botones)
const boton_iniciar_juego = document.getElementById("boton_juego_nuevo");
const boton_pedir = document.getElementById("boton_pedir_carta");
const boton_parar = document.getElementById("boton_parar");

// Referencias del DOM (Mesas de juego)
const mesa_jugador = document.getElementById("cartas_jugador");
const mesa_pc = document.getElementById("cartas_pc");

// Referencias del DOM (Marcadores)
const lblJugador = document.getElementById("puntos_jugador");
const lblPC = document.getElementById("puntos_pc");

// ==========================================
// Actualizar Marcadores en Pantalla
// ==========================================
const actualizarPuntos = () => {
  lblJugador.innerText = puntucion_jugador;
  lblPC.innerText = puntos_pc;
};

// ==========================================
// Calcular Suma Dinámica de Cartas (Regra del As)
// ==========================================
const calcularSuma = (cartas) => {
  let total = 0;
  let ases = 0;

  cartas.forEach((carta) => {
    // Extrae el valor quitando la última letra (la figura)
    let valor = carta.slice(0, -1);

    if (!isNaN(valor)) {
      total += Number(valor);
    } else if (valor === "A") {
      ases++;
    } else {
      total += 10; // J, Q, K valen 10
    }
  });

  // Lógica para determinar si el As vale 11 o 1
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
// Inicializar y Barajar un Nuevo Mazo
// ==========================================
const crearMazo = () => {
  mazo = [];

  // Reiniciar arreglos y contadores
  cartas_jugador = [];
  cartas_pc = [];
  puntucion_jugador = 0;
  puntos_pc = 0;

  // Limpiar el tablero visual
  mesa_jugador.innerHTML = "";
  mesa_pc.innerHTML = "";
  actualizarPuntos();

  // Restablecer estado de los controles
  boton_pedir.disabled = false;
  boton_parar.disabled = false;

  // Generar cartas numéricas (2 al 10)
  for (let figura of figuras) {
    for (let valor = 2; valor <= 10; valor++) {
      mazo.push(`${valor}${figura}`);
    }
  }

  // Generar figuras (A, J, Q, K)
  for (let figura of figuras) {
    for (let letra of alfabeticos) {
      mazo.push(`${letra}${figura}`);
    }
  }

  // Barajar utilizando la librería externa Lodash
  mazo = _.shuffle(mazo);
  console.log("Nuevo mazo barajado listo.");
  
  return mazo;
};

// ==========================================
// Renderizar Carta en el Tablero
// ==========================================
const dibujarCarta = (carta, mesa) => {
  const carta_img = document.createElement("img");
  carta_img.src = `assets/cartas/${carta}.png`;
  carta_img.classList.add("carta");
  carta_img.alt = `Carta ${carta}`;
  mesa.append(carta_img);
};

// ==========================================
// Acción: Pedir Carta (Jugador)
// ==========================================
const pedirCarta = () => {
  if (mazo.length === 0) return;

  const carta = mazo.pop();
  cartas_jugador.push(carta);
  dibujarCarta(carta, mesa_jugador);

  // Calcular puntuación actual del jugador
  puntucion_jugador = calcularSuma(cartas_jugador);
  actualizarPuntos();

  // Validaciones automáticas de fin de turno
  if (puntucion_jugador > 21) {
    boton_pedir.disabled = true;
    boton_parar.disabled = true;
    setTimeout(() => {
      alert("Te pasaste de 21. ¡Suerte para la próxima!");
      turnoPC();
    }, 150); // Delay corto para permitir que la carta se dibuje visualmente primero

  } else if (puntucion_jugador === 21) {
    boton_pedir.disabled = true;
    boton_parar.disabled = true;
    setTimeout(() => {
      alert("¡21 perfecto!");
      turnoPC();
    }, 150);
  }
};

// ==========================================
// Inteligencia Artificial: Turno de la PC
// ==========================================
const turnoPC = () => {
  // La PC solo pide cartas si el jugador no se ha pasado de 21
  if (puntucion_jugador <= 21) {
    while (puntos_pc < puntucion_jugador && puntos_pc <= 21) {
      const carta = mazo.pop();
      cartas_pc.push(carta);
      dibujarCarta(carta, mesa_pc);
      puntos_pc = calcularSuma(cartas_pc);
      actualizarPuntos();
    }
  }

  // Evaluar las condiciones del juego para declarar al ganador
  setTimeout(() => {
    if (puntucion_jugador > 21) {
      alert("La PC gana. El jugador excedió los 21 puntos.");
    } else if (puntos_pc > 21) {
      alert("¡Ganaste! La PC se pasó de 21.");
    } else if (puntos_pc === puntucion_jugador) {
      alert("Es un empate técnico.");
    } else if (puntos_pc > puntucion_jugador) {
      alert("La PC gana por mayor puntuación.");
    } else {
      alert("¡Ganaste! Superaste el puntaje de la PC.");
    }
  }, 400);
};

// ==========================================
// Definición de Eventos de Usuario
// ==========================================
boton_iniciar_juego.addEventListener("click", crearMazo);
boton_pedir.addEventListener("click", pedirCarta);

boton_parar.addEventListener("click", () => {
  boton_pedir.disabled = true;
  boton_parar.disabled = true;
  turnoPC();
});

// Estado Inicial: Forzar al usuario a presionar "Juego Nuevo"
boton_pedir.disabled = true;
boton_parar.disabled = true;