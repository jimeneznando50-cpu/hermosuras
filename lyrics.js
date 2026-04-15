// lyrics.js — Letra sincronizada con tiempos reales de la canción
// Formato: time en segundos (decimales permitidos)

const SONG_TITLE = "Tan Suaves";

const LYRICS_LINES = [
  // 00:00:00,719 — primera estrofa
  { time: 0.7,  text: "Tan suaves que son tus labios" },
  { time: 3.5,  text: "como plumas de un canario." },
  { time: 6.2,  text: "Tú hueles como la espuma" },
  { time: 9.0,  text: "que brota al rozar del aire que lo toca." },

  // 00:00:12,979 — primera vez el coro
  { time: 13.0, text: "¿Por qué Dios te hizo tan bella?" },
  { time: 16.0, text: "Eres pura, eres una estrella." },
  { time: 19.0, text: "Te amo demasiado," },
  { time: 21.0, text: "te quiero a mi lado," },
  { time: 23.0, text: "púrpura de mi alma," },
  { time: 25.0, text: "agua de mi vida." },

  // 00:00:26,459 — coro repetido
  { time: 26.5, text: "¿Por qué Dios te hizo tan bella?" },
  { time: 29.5, text: "Eres pura, eres una estrella." },
  { time: 32.5, text: "Te amo demasiado," },
  { time: 34.5, text: "te quiero a mi lado," },
  { time: 36.5, text: "púrpura de mi alma," },
  { time: 38.5, text: "agua de mi vida." },

  // 00:00:40,639 — cierre instrumental
  { time: 40.6, text: "♥" },
];

// El botón para ver la carta aparece después de este tiempo (segundos)
const SHOW_LETTER_BTN_AT = 35;

export { SONG_TITLE, LYRICS_LINES, SHOW_LETTER_BTN_AT };
