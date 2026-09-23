// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// ============================================================
//  AJUSTE FINO GLOBAL
//  · Si las letras salen ANTES de que empiece la voz → sube el número (ej. 2)
//  · Si las letras salen DESPUÉS de la voz → bájalo (ej. -2)
//  · Si todo va bien → déjalo en 0
// ============================================================
var OFFSET = 0;

// ⚠️ La letra oficial de "Yellow" es propiedad de Coldplay, así que no
// puedo pegarla yo. Cópiala de un sitio de letras (Genius, Musixmatch,
// AZLyrics, o la app de Spotify) y pégala línea por línea donde dice
// "VERSO X · LÍNEA Y". Los tiempos YA están calibrados para tu archivo
// (la voz entra en 0:36).
//
// 📏 Regla fácil: dentro de cada verso, cada línea entra cada ~4 segundos.
//    Si la letra oficial tiene una línea MÁS en algún verso, copia una
//    entrada y dale un "time" 3-4 segundos después de la anterior.
var lyricsData = [
  // ===== VERSO 1 (0:36) =====
  { text: "Look at the stars", time: 36 },
  { text: "Look how they shine for you", time: 40 },
  { text: "And everything you do", time: 44 },
  { text: "Yeah, they were all yellow", time: 48 },

  // ===== VERSO 2 (0:51) =====
  { text: "I came along", time: 51 },
  { text: "I wrote a song for you", time: 55 },
  { text: "And all the things you do", time: 59 },
  { text: "And it was called Yellow", time: 63 },

  // ===== VERSO 3 (1:07) — 3 líneas =====
  { text: "So, then, I took my turn", time: 67 },
  { text: "Oh, what a thing to have done", time: 71 },
  { text: "And it was all yellow", time: 75 },

  // ===== VERSO 4 (1:19) =====
  { text: "Your skin", time: 79 },
  { text: "Oh, yeah, your skin and bones", time: 83 },
  { text: "Turn into something beautiful", time: 87 },
  { text: "Do you know", time: 91 },

  // ===== INTERLUDIO INSTRUMENTAL (1:35 - 1:49) =====

  // ===== VERSO 5 (1:49) =====
  { text: "I swam across", time: 109 },
  { text: "I jumped across for you", time: 113 },
  { text: "Oh, what a thing to do", time: 117 },
  { text: "'Cause you were all yellow", time: 121 },

  // ===== VERSO 6 (2:05) =====
  { text: "I drew a line", time: 125 },
  { text: "I drew a line for you", time: 129 },
  { text: "Oh, what a thing to do", time: 133 },
  { text: "And it was all yellow", time: 137 },

  // ===== VERSO 7 (2:21) =====
  { text: "And your skin", time: 141 },
  { text: "Oh, yeah, your skin and bones", time: 145 },
  { text: "Turn into something beautiful", time: 149 },
  { text: "Do you know", time: 153 },
 
];

// Animar las letras
function updateLyrics() {
  var time = Math.floor(audio.currentTime);

  // Busca la ÚLTIMA línea cuyo tiempo ya llegó (más el ajuste global)
  var currentLine = null;
  for (var i = 0; i < lyricsData.length; i++) {
    if (time >= lyricsData[i].time + OFFSET) {
      currentLine = lyricsData[i];
    }
  }

  // La muestra si no lleva más de 6 segundos en pantalla
  if (currentLine && time - (currentLine.time + OFFSET) < 6) {
    if (lyrics.innerHTML !== currentLine.text) {
      lyrics.innerHTML = currentLine.text;
    }
    lyrics.style.opacity = 1;
  } else {
    lyrics.style.opacity = 0;
  }
}

setInterval(updateLyrics, 250);

// Función para ocultar el título después de un tiempo
function ocultarTitulo() {
  var titulo = document.querySelector(".titulo");
  titulo.style.animation = "fadeOut 3s ease-in-out forwards";
  setTimeout(function () {
    titulo.style.display = "none";
  }, 3000);
}

// El mensaje amarillo se oculta a los 216 segundos (3:36),
// justo durante el instrumental largo.
// Si quieres que se quede TODO el tiempo, borra esta línea:
setTimeout(ocultarTitulo, 216000);

// Por si el navegador bloquea el autoplay (pasa mucho en celulares):
// al tocar la pantalla una vez, la canción arranca.
window.addEventListener("click", function () {
  if (audio.paused) {
    audio.play().catch(function () {});
  }
});
window.addEventListener("touchstart", function () {
  if (audio.paused) {
    audio.play().catch(function () {});
  }
});