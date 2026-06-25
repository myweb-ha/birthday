// Réglage du compte à rebours pour 5 minutes à partir de maintenant
const countDownDate = new Date(new Date().getTime() + 0.2 * 60 * 1000).getTime(); // 5 minutes

// Sélection des éléments HTML
const daysElement = document.getElementById("days");
const hoursElement = document.getElementById("hours");
const minutesElement = document.getElementById("minutes");
const secondsElement = document.getElementById("seconds");
const main = document.querySelector("main");
const finalButton = document.getElementById("final-button");
const catButton = document.getElementById("cat-button");

// Cacher le bouton initialement
finalButton.style.display = "none";

// Mise à jour du compte à rebours toutes les secondes
const interval = setInterval(() => {
  const now = new Date().getTime();
  const duration = countDownDate - now;

  if (duration < 0) {
    clearInterval(interval);
    updateDuration(0); // Mettre tous les compteurs à 0
    showFinalButton(); // Affiche le bouton final
    return;
  }

  updateDuration(duration);
}, 1000);

// Fonction pour mettre à jour les éléments du compte à rebours
function updateDuration(duration) {
  const days = Math.floor(duration / (1000 * 60 * 60 * 24));
  const hours = Math.floor((duration % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((duration % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((duration % (1000 * 60)) / 1000);

  // Mise à jour du contenu HTML
  daysElement.innerHTML = days;
  hoursElement.innerHTML = hours;
  minutesElement.innerHTML = minutes;
  secondsElement.innerHTML = seconds;
}

// Fonction pour afficher le bouton final lorsque le compte à rebours est terminé
function showFinalButton() {
  finalButton.style.display = "block"; // Affiche le bouton final
}

// Ajouter un événement au clic sur le bouton
catButton.addEventListener("click", () => {
  main.style.display = "none"; // Cacher le compte à rebours
  finalButton.style.display = "none"; // Cacher le bouton
  // Placez ici la logique pour ce que vous voulez faire ensuite
});

// Créer un élément pour la bordure
const bordureElement = document.createElement("div");
bordureElement.classList.add("bordure");
document.body.appendChild(bordureElement);

// Ajouter un événement au clic sur le bouton
catButton.addEventListener("click", () => {
  main.style.display = "none"; // Cacher le compte à rebours
  finalButton.style.display = "none"; // Cacher le bouton

  // Afficher l'image de bordure avec une transition
  bordureElement.classList.add("show");
});

// Créer un conteneur pour les ballons
const balloonContainer = document.createElement("div");
balloonContainer.id = "balloon-container";
document.body.appendChild(balloonContainer);

// Liste des images de ballons (b1.png à b10.png)
const balloonImages = [
  "./b1.png", "./b2.png", "./b3.png", "./b4.png", 
  "./b5.png", "./b6.png", "./b7.png", "./b8.png", 
  "./b9.png", "./b10.png"
];

// Fonction pour créer et animer les ballons
function createBalloons() {
  const totalBalloons = 50; // Nombre de ballons à utiliser
  const centerX = window.innerWidth / 2; // Centre horizontal de la page
  const centerY = window.innerHeight / 2; // Centre vertical de la page

  // Calculer la position des ballons selon l'équation du cœur de Laporte
  for (let i = 0; i < totalBalloons; i++) {
    const t = (i / totalBalloons) * Math.PI * 2; // Paramètre t variant de 0 à 2π

    // Équation paramétrique du cœur
    const x = 16 * Math.pow(Math.sin(t), 3); // x basé sur sin(t)
    const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t); // y basé sur cos(t)

    // Agrandir et ajuster la taille du cœur
    const adjustedX = x * 20; // Augmenter la taille du cœur (facteur 20)
    const adjustedY = y * 20;

    // Créer un ballon
    const balloon = document.createElement("img");
    balloon.src = balloonImages[i % balloonImages.length]; // Réutiliser les images si nécessaire
    balloon.classList.add("balloon");

    // Positionner les ballons sur la page
    balloon.style.position = "absolute";
    balloon.style.left = `${centerX + adjustedX - 40}px`; // Décaler pour centrer le ballon
    balloon.style.bottom = `${centerY + adjustedY - 40}px`; // Décaler pour centrer le ballon

    // Ajouter le ballon au conteneur
    balloonContainer.appendChild(balloon);

    // Appliquer l'animation pour les faire monter et se regrouper en forme de cœur
    setTimeout(() => {
      balloon.style.transition = `transform 1s ease-in-out, opacity 1s ease-in-out`;
      balloon.style.opacity = "1"; // Rendre le ballon visible
    }, i * 400); // Décaler les animations des ballons un par un
  }

  // Afficher le texte après que les ballons aient terminé leur animation
  setTimeout(() => {
    showText(); // Afficher le texte
  }, totalBalloons * 400); // Attendre que tous les ballons aient terminé leur animation
}

// Fonction pour afficher le texte
function showText() {
  const textElement = document.getElementById("birthday-text");
  textElement.classList.add("visible"); // Ajouter la classe "visible" pour rendre le texte visible
}

// Attendre que le bouton soit cliqué pour lancer l'animation
catButton.addEventListener("click", () => {
  // Masquer le contenu principal et le bouton
  main.style.display = "none"; 
  finalButton.style.display = "none";

  // Créer et animer les ballons après un délai de 1 seconde pour laisser le temps de cacher les éléments
  setTimeout(() => {
    createBalloons(); // Créer et animer les ballons
  }, 10); // Attendre 1 seconde après le clic
});
const backgroundMusic = document.getElementById("background-music");

// Ajoutez cet événement au bouton "catButton"
catButton.addEventListener("click", () => {
  audio.play(); // Jouer la musique lorsque le bouton est cliqué
});

// Fonction pour réinitialiser les éléments
const resetButton = document.getElementById("reset-button");
function showText() {
  const textElement = document.getElementById("birthday-text");
  textElement.classList.add("visible"); // Afficher le texte

  // Afficher le bouton reset après un délai de 2 secondes
  setTimeout(() => {
    resetButton.style.display = "block";
  }, 3000); // Afficher le bouton après 2 secondes
}
function resetAll() {

  const bordureElement = document.querySelector(".bordure.show");
  bordureElement.style.opacity = "0";
  // Cacher le compte à rebours et le texte
  main.style.display = "none"; // Cacher le compte à rebours
  const textElement = document.getElementById("birthday-text");
  textElement.classList.remove("visible"); // Cacher le texte

  // Cacher le bouton de réinitialisation
  resetButton.style.display = "none";

  // Supprimer tous les ballons
  const balloonContainer = document.getElementById("balloon-container");
  if (balloonContainer) {
    balloonContainer.innerHTML = "";
  }
  

  // Arrêter la musique
  const audio = document.getElementById("audio");
  audio.pause();
  audio.currentTime = 0; // Remettre la musique au début

  // Afficher l'enveloppe après la réinitialisation
  const containersElement = document.getElementById("containers");

  // S'assurer que l'enveloppe est visible
  containersElement.style.display = "block"; // Rendre l'élément visible
containersElement.style.opacity = "0";    // Commencer à une opacité de 0
containersElement.style.transition = "opacity 3s ease-in"; // Ajouter une transition pour l'opacité
setTimeout(() => {
  containersElement.style.opacity = "1"; // Changer l'opacité à 1 pour une apparition douce
}, 1500);

$(document).ready(function() {
  $(".containers").mouseenter(function(){
    $(".card").stop().animate({
      top:"-110px"
    },"slow");
  }).mouseleave(function(){
    $(".card").stop().animate({
      top:0
    }, "slow");
  });
  });
}




resetButton.addEventListener("click", resetAll);
// Ajouter un événement de clic sur le bouton de réinitialisation
resetButton.addEventListener("click", () => {

});

