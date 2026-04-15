// app.js — Controlador principal de la experiencia romántica
import { SONG_TITLE, LYRICS_LINES, SHOW_LETTER_BTN_AT } from './lyrics.js';

// ── Referencias al DOM ─────────────────────────────────
const screenIntro  = document.getElementById('screen-intro');
const screenMusic  = document.getElementById('screen-music');
const screenLetter = document.getElementById('screen-letter');

const btnPlay     = document.getElementById('btn-play');
const btnContinue = document.getElementById('btn-continue');

const audio       = document.getElementById('bg-music');
const lyricsBox   = document.getElementById('lyrics-box');
const vinylDisc   = document.getElementById('vinyl-disc');

// ── Estado ─────────────────────────────────────────────
let lyricsInterval  = null;
let letterBtnTimer  = null;
let audioStarted    = false;

// ── Inicialización ──────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  setupTitleFromLyrics();
  buildLyricsDOM();
  setupPetals();
  showScreen('intro');
});

// ── Título de la canción ────────────────────────────────
function setupTitleFromLyrics() {
  const el = document.getElementById('song-title');
  if (el) el.textContent = SONG_TITLE;
}

// ── Pantalla de introducción ─────────────────────────────
btnPlay.addEventListener('click', () => {
  startMusic();
  transitionTo('music');
  startLyricsSync();
  scheduleLetterButton();
});

// ── Transición entre pantallas ──────────────────────────
function showScreen(name) {
  ['intro', 'music', 'letter'].forEach(s => {
    const el = document.getElementById(`screen-${s}`);
    el.classList.remove('visible');
    el.classList.add('hidden');
  });
  const target = document.getElementById(`screen-${name}`);
  target.classList.remove('hidden');
  target.classList.add('visible');
}

function transitionTo(name) {
  // Fade out actual
  const current = document.querySelector('.screen.visible');
  if (current) {
    current.style.transition = 'opacity 0.9s ease, transform 0.9s ease';
    current.classList.remove('visible');
    current.classList.add('hidden');
  }
  setTimeout(() => showScreen(name), 900);
}

// ── Música ──────────────────────────────────────────────
function startMusic() {
  if (audioStarted) return;
  audio.volume = 0;
  audio.play().then(() => {
    audioStarted = true;
    fadeInAudio();
  }).catch(err => {
    console.warn('Audio autoplay bloqueado:', err);
    audioStarted = true;
  });
}

function fadeInAudio() {
  let vol = 0;
  const step = setInterval(() => {
    vol = Math.min(vol + 0.04, 0.82);
    audio.volume = vol;
    if (vol >= 0.82) clearInterval(step);
  }, 120);
}

// ── Construcción de la letra en el DOM ──────────────────
function buildLyricsDOM() {
  lyricsBox.innerHTML = '';
  LYRICS_LINES.forEach((line, i) => {
    const span = document.createElement('span');
    span.className = 'lyric-line';
    span.id        = `lyric-${i}`;
    span.textContent = line.text;
    lyricsBox.appendChild(span);
  });
}

// ── Sincronización karaoke ──────────────────────────────
function startLyricsSync() {
  let lastActive = -1;

  lyricsInterval = setInterval(() => {
    const elapsed = audio.currentTime;
    let activeIdx = -1;

    for (let i = LYRICS_LINES.length - 1; i >= 0; i--) {
      if (elapsed >= LYRICS_LINES[i].time) {
        activeIdx = i;
        break;
      }
    }

    if (activeIdx !== lastActive) {
      updateLyricsDisplay(activeIdx);
      lastActive = activeIdx;
    }
  }, 250);
}

function updateLyricsDisplay(activeIdx) {
  const lines = lyricsBox.querySelectorAll('.lyric-line');
  lines.forEach((el, i) => {
    el.classList.remove('active', 'past');
    if (i < activeIdx)       el.classList.add('past');
    else if (i === activeIdx) el.classList.add('active');
  });

  // Auto-scroll para mantener la línea activa visible
  if (activeIdx >= 0) {
    const activeLine = document.getElementById(`lyric-${activeIdx}`);
    if (activeLine) {
      activeLine.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }
}

// ── Botón para ver la carta ─────────────────────────────
function scheduleLetterButton() {
  letterBtnTimer = setTimeout(() => {
    btnContinue.classList.add('show');
  }, SHOW_LETTER_BTN_AT * 1000);
}

btnContinue.addEventListener('click', () => {
  transitionTo('letter');
  revealLetter();
  clearInterval(lyricsInterval);
});

// ── Carta de amor ───────────────────────────────────────
function revealLetter() {
  const paragraphs = document.querySelectorAll('.letter-body p');
  paragraphs.forEach((p, i) => {
    setTimeout(() => p.classList.add('revealed'), 400 + i * 500);
  });
}

// ── Pétalos animados ─────────────────────────────────────
function setupPetals() {
  const container = document.getElementById('petals-container');
  const symbols   = ['🌸', '🌹', '💕', '🌷', '❤️', '✿', '♥'];
  const COUNT     = 18;

  for (let i = 0; i < COUNT; i++) {
    const petal = document.createElement('div');
    petal.className = 'petal';
    petal.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    petal.style.left     = `${Math.random() * 100}%`;
    petal.style.fontSize = `${0.7 + Math.random() * 1.2}rem`;
    petal.style.animationDuration  = `${5 + Math.random() * 8}s`;
    petal.style.animationDelay     = `${Math.random() * 10}s`;
    container.appendChild(petal);
  }
}
