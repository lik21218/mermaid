const slides = [
  { url: "images/1.jpg", title: "Мечтательница", sub: "История Лии, которая стала невестой" },
  { url: "images/2.jpg", title: " Корабль", sub: "История Лии, которая стала невестой" },
  { url: "images/3.jpg", title: " Встреча", sub: "История Лии, которая стала невестой" },
  { url: "images/4.jpg", title: " Первое спасение в шторм", sub: "История Лии, которая стала невестой" },
  { url: "images/5.jpg", title: "В море", sub: "Kyoto, Japan" },
  { url: "images/6.jpg", title: "Рассвет, она прячется за камнями", sub: "История Лии, которая стала невестой" },
  { url: "images/7.jpg", title: "Пещера Старухи Глубин", sub: "История Лии, которая стала невестой" },
  { url: "images/8.jpg", title: "Пещера Старухи Глубин", sub: "История Лии, которая стала невестой" },
  { url: "images/9.jpg", title: "Лунное зелье", sub: "История Лии, которая стала невестой" },
  { url: "images/10.jpg", title: "Лунное зелье", sub: "История Лии, которая стала невестой" },
  { url: "images/11.jpg", title: " Как хвост стал ногами - главная сцена", sub: "История Лии, которая стала невестой" },
  { url: "images/12.jpg", title: "Первые шаги", sub: "Kyoto, Japan" },
  { url: "images/13.jpg", title: "Учится быть человеком", sub: "История Лии, которая стала невестой" },
  { url: "images/14.jpg", title: "Эдан искал ту девушку с берега", sub: "История Лии, которая стала невестой" },
  { url: "images/15.jpg", title: "Эдан искал ту девушку с берега", sub: "История Лии, которая стала невестой" },
  { url: "images/16.jpg", title: "Учится ходить и танцевать", sub: "История Лии, которая стала невестой" },
  { url: "images/17.jpg", title: "Правда открывается", sub: "История Лии, которая стала невестой" },
  { url: "images/18.jpg", title: "Правда открывается", sub: "История Лии, которая стала невестой" },
  { url: "images/19.jpg", title: " Бал и соперница", sub: "История Лии, которая стала невестой" },
  { url: "images/20.jpg", title: " Предложение  руки  и сердца", sub: "История Лии, которая стала невестой" },
  { url: "images/21.jpg", title: "Второе спасение - уже на ногах", sub: "История Лии, которая стала невестой" },
  { url: "images/22.jpg", title: " Свадьба моря и суши", sub: "История Лии, которая стала невестой" },
  { url: "images/23.jpg", title: "Свадьба двух миров", sub: "История Лии, которая стала невестой" },
];

const N = slides.length;
let current = 0;
let autoTimer = null;
let isAnimating = false;

const track = document.getElementById("track");
const dotsEl = document.getElementById("dots");
const captionsEl = document.getElementById("captions");
const frameLabel = document.getElementById("frameLabel");
const counter = document.getElementById("counter");

// Создаем слайды
const slideEls = slides.map((s, i) => {
  const el = document.createElement("div");
  el.className = "slide";
  el.innerHTML = `<img src="${s.url}" alt="${s.title}" loading="lazy">`;
  el.addEventListener("click", () => {
    if (i !== current) goTo(i);
  });
  track.appendChild(el);
  return el;
});

// Создаем точки
slides.forEach((_, i) => {
  const d = document.createElement("button");
  d.className = "dot";
  d.setAttribute("aria-label", `Go to frame ${i + 1}`);
  d.addEventListener("click", () => goTo(i));
  dotsEl.appendChild(d);
});

// Создаем подписи
for (let k = -1; k <= 1; k++) {
  const c = document.createElement("div");
  c.className = "caption-item";
  c.dataset.offset = k;
  c.innerHTML = `<div class="caption-title"></div><div class="caption-sub"></div>`;
  captionsEl.appendChild(c);
}

function layout(idx) {
  const SPREAD = 220; // Увеличьте расстояние для лучшего вида
  
  slideEls.forEach((el, i) => {
    let rel = i - idx;
    
    // Цикличность: чтобы слайды зацикливались
    if (rel > N / 2) rel -= N;
    if (rel < -N / 2) rel += N;

    // Скрываем все, кроме 5 центральных
    if (Math.abs(rel) > 2) {
      el.style.display = 'none';
      return;
    }

    el.style.display = 'block';
    el.style.zIndex = 10 - Math.abs(rel);
    
    // Вычисляем трансформации для 3D эффекта
    const z = -Math.abs(rel) * 150;
    const x = rel * SPREAD;
    const rotateY = rel * -30;
    const scale = 1 - Math.abs(rel) * 0.15;
    const opacity = 1 - Math.abs(rel) * 0.3;

    el.style.transform = `translate(-50%, -50%) translateX(${x}px) translateZ(${z}px) rotateY(${rotateY}deg) scale(${scale})`;
    el.style.opacity = opacity;
    el.style.pointerEvents = rel === 0 ? 'auto' : 'none';
  });

  // Подписи (обновляем только центральную)
  const capEls = captionsEl.querySelectorAll('.caption-item');
  capEls.forEach(c => {
    // В вашем HTML сейчас всего 3 элемента .caption-item, 
    // давайте выведем данные текущего активного слайда
    c.querySelector('.caption-title').textContent = slides[idx].title;
    c.querySelector('.caption-sub').textContent = slides[idx].sub;
    c.classList.add('visible');
  });

  // Обновление счетчиков
  const num = String(idx + 1).padStart(2, '0');
  frameLabel.textContent = `FRAME ${num}`;
  counter.textContent = `${num} / ${String(N).padStart(2, '0')}`;

  dotsEl.querySelectorAll('.dot').forEach((d, i) => {
    d.classList.toggle('active', i === idx);
  });
}

function goTo(idx) {
  if (isAnimating) return;
  if (idx === current) return;
  
  isAnimating = true;
  current = idx;
  
  // Корректируем current, чтобы он был в пределах 0..N-1
  if (current < 0) current = N - 1;
  if (current >= N) current = 0;
  
  layout(current);
  
  setTimeout(() => {
    isAnimating = false;
  }, 560);
  
  resetAuto();
}

function next() {
  goTo(current + 1);
}

function prev() {
  goTo(current - 1);
}

// Обработчики кнопок
document.getElementById('next').addEventListener('click', next);
document.getElementById('prev').addEventListener('click', prev);

// Клавиатура
document.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') next();
  if (e.key === 'ArrowLeft') prev();
});

// Автопрокрутка
function startAuto() {
  if (autoTimer) clearInterval(autoTimer);
  autoTimer = setInterval(next, 3500);
}

function resetAuto() {
  clearInterval(autoTimer);
  startAuto();
}

// Инициализация
layout(0);
startAuto();

// 1. Создаем объект аудио
const audio = new Audio('images/02.mp3');
audio.loop = true;

// 2. Функция для запуска звука
// 1. Сначала определяем все переменные, которые могут быть null
document.addEventListener('DOMContentLoaded', () => {
    
    // Аудио логика
    const audio = new Audio('images/02.mp3');
    audio.loop = true;
    const musicToggle = document.getElementById('musicToggle');
    let isMusicPlaying = false;

    if (musicToggle) {
        musicToggle.addEventListener('click', () => {
            if (isMusicPlaying) {
                audio.pause();
                musicToggle.textContent = "Music: OFF";
            } else {
                audio.play().catch(e => console.log("Ошибка:", e));
                musicToggle.textContent = "Music: ON";
            }
            isMusicPlaying = !isMusicPlaying;
        });
    }

    // 2. ВАШ ВЕСЬ ОСТАЛЬНОЙ КОД (создание слайдов, layout и т.д.)
    // ... здесь ваш код инициализации слайдера ...
    
    layout(0);
    startAuto();
});