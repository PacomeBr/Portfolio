const script = document.currentScript;

const url = new URL(script.src);

const id = url.searchParams.get("id");


slides = [];
if(id === "1"){
  slides = [
  ["img/Chatbot/img1.png", "Interaction avec le chatbot"],
  ["img/Chatbot/img2.png", "Deuxième capture d’écran"],
  ["img/Chatbot/img3.png", "Troisième capture d’écran"],
];
}
else if(id === "2"){
  slides = [
  ["img/Eurekapp/img1.png", "Tableau de bord"],
  ["img/Eurekapp/img2.png", "Créer un concours"],
  ["img/Eurekapp/img3.png", "Page résumé du concours"],
  ["img/Eurekapp/img4.png", "Ajouter un candidat"],
  ["img/Eurekapp/img5.png", "Fiche résumé Eurekapp"],
];
}
else if(id === "4"){
  slides = [
  ["img/Poste-Linux/img1.png", "Poste sous débiant 13"],
  ["img/Poste-Linux/img2.png", "Installation(1)"],
  ["img/Poste-Linux/img3.png", "Fin du jeu(2)"],
];}
else if(id === "5"){
  slides = [
  ["img/Alien-Bit/img1.png", "Gameplay du jeu"],
  ["img/Alien-Bit/img2.png", "Menu principal du jeu"],
  ["img/Alien-Bit/img3.png", "Fin du jeu"],
];}
else if(id === "6"){
  slides = [
  ["img/Steganographie/img1.jpg", "Présentation stéganographie"],
  ["img/Steganographie/img2.jpg", "Image 1"],
  ["img/Steganographie/img3.jpg", "Image 2"],
  ["img/Steganographie/img4.png", "Image encodée"],
  ["img/Steganographie/img5.png", "Image décodée"],
];
}

const $ = id => document.getElementById(id);
const track = $("track");
const dots = $("dots");
let i = 0;

// Construit les images et les points à partir du tableau
track.innerHTML = slides
  .map(([src, text]) => `<div class="slide"><img src="${src}" alt="${text}"></div>`)
  .join("");

dots.innerHTML = slides
  .map((_, n) => `<button aria-label="Aller à l’image ${n + 1}"></button>`)
  .join("");

[...dots.children].forEach((d, n) => (d.onclick = () => go()));

// Affiche l'image n (revient au début / à la fin si on dépasse)
function go(n) {
  i = (n + slides.length) % slides.length;
  track.style.transform = `translateX(${-100 * i}%)`;
  $("caption").textContent = slides[i][1];
  $("count").textContent = `${i + 1} / ${slides.length}`;
  [...dots.children].forEach((d, k) => d.classList.toggle("on", k === i));
}

$("prev").onclick = () => go(i - 1);
$("next").onclick = () => go(i + 1);

// Clavier : ← et →n
$("slider").addEventListener("keydown", e => {
  if (e.key === "ArrowLeft") go(i - 1);
  if (e.key === "ArrowRight") go(i + 1);
});

// Tactile : balayage gauche / droite
let startX = null;
$("slider").addEventListener("touchstart", e => (startX = e.touches[0].clientX), { passive: true });
$("slider").addEventListener("touchend", e => {
  if (startX === null) return;
  const dx = e.changedTouches[0].clientX - startX;
  if (Math.abs(dx) > 40) go(i + (dx < 0 ? 1 : -1));
  startX = null;
});

go(0);