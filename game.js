let spaceship = document.getElementById('spaceship');
let gameContainer = document.getElementById('gameContainer');
let timerDisplay = document.getElementById('timer');
let scoreDisplay = document.getElementById('score');
let startBtn = document.getElementById('startBtn');
let guideImg = document.getElementById('guideImg');
let guideText = document.getElementById('guideText');
let earth = document.getElementById('earth');
let muteBtn = document.getElementById('muteBtn');
let bgMusic = document.getElementById('bgMusic');
let lives = document.getElementById('lives').children;
let meteorites = [];
let stars = [];
let score = 0;
let remainingLives = 3;
let timer;
let isMuted = false;
let gameStarted = false;
let guideMessages = [
  "Hola soy Mark, no hay tiempo de presentaciones, te guiare para escapar de esta lluvia de meteoritos",
  "Usa el mouse para el movimiento del avion espacial",
  "Dispones de 3 combustibles para llegar a la tierra",
  "Acercate a una estrella para aumentar tu puntaje",
  "¡Aquí vienen esos meteoritos!",
  "No es un buen día, o quizas sea el ultimo",
  "Aveces es mejor no acercarse a un meteorito aunque tenga oro",
  "Esto no se ve todos los días"
];
let guideMessageIndex = 0;
let startTime;
let isColliding = false; // Variable para evitar múltiples colisiones

startBtn.addEventListener('click', startGame);
document.addEventListener('mousemove', moveSpaceship);
document.getElementById('restartBtn').addEventListener('click', restartGame);

function startGame() {
  document.getElementById('startScreen').style.display = 'none';
  gameContainer.style.display = 'block';
  bgMusic.play();
  gameStarted = true;
  startTimer();
  spawnMeteorites(); // Llamamos directamente para iniciar los meteoritos
  spawnStars(); // Llamamos directamente para iniciar las estrellas
  showGuideMessage(guideMessages[guideMessageIndex]);
}

function startTimer() {
  let timeLeft = 120;
  startTime = Date.now();
  timer = setInterval(() => {
    timeLeft--;
    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;
    timerDisplay.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

    if (timeLeft <= 0) {
      clearInterval(timer);
      gameWin();
    }

    if (timeLeft === 60) {
      spawnMeteorites("6");  // Cambiar a meteoritos 6.png
      gameContainer.classList.add('shake');  // Agregar el temblor en el contenedor
    }

    if (timeLeft === 30) {
      spawnMeteorites("7");  // Cambiar a meteoritos 7.png
      gameContainer.classList.add('pulse');  // Hacer que los bordes latan en rojo
    }

  }, 1000);
}

function moveSpaceship(e) {
  if (gameStarted) {
    spaceship.style.left = e.pageX - 25 + 'px';
    spaceship.style.top = e.pageY - 25 + 'px';
  }
}

function spawnStars() {
  setInterval(() => {
    let star = document.createElement('div');
    star.classList.add('stars');
    star.style.left = Math.random() * window.innerWidth + 'px'; // Posición aleatoria en X
    star.style.backgroundImage = "url('star.png')"; // Imagen de la estrella
    star.classList.add('star'); // Clase para animación de brillo
    gameContainer.appendChild(star);

    // Crear un manto invisible para la estrella (para detectar colisiones)
    let collisionArea = document.createElement('div');
    collisionArea.classList.add('collisionArea');
    collisionArea.style.left = star.style.left;
    collisionArea.style.top = star.style.top;
    collisionArea.style.width = '30px';
    collisionArea.style.height = '30px'; // Tamaño de la estrella
    collisionArea.style.backgroundColor = 'transparent'; // Hacer el manto invisible
    collisionArea.style.borderRadius = '50%'; // Asegurar que tenga forma circular
    collisionArea.style.opacity = '0'; // Hacerlo invisible
    gameContainer.appendChild(collisionArea);

    // Establecer un tiempo de permanencia para la estrella
    setTimeout(() => {
      star.remove(); // Eliminar la estrella después de 5 segundos
      collisionArea.remove(); // Eliminar el manto también
    }, 5000);  // Estrella permanece 5 segundos en pantalla

    // Corregir la lógica del clic en la estrella para que sume los puntos
    collisionArea.addEventListener('click', () => {
      score += 100; // Sumar puntaje al tocar la estrella
      scoreDisplay.textContent = `Puntaje: ${score}`;
      showPointEffect(star); // Animación al tocar la estrella
    });

    // Lógica de colisión con el avión
    setInterval(() => {
      checkStarCollision(collisionArea); // Verificar la colisión entre la estrella y el avión
    }, 20);
  }, 2000); // Aparecen cada 2 segundos
}

function checkStarCollision(collisionArea) {
  let spaceshipRect = spaceship.getBoundingClientRect();
  let collisionRect = collisionArea.getBoundingClientRect();

  if (!isColliding &&
    spaceshipRect.left < collisionRect.right &&
    spaceshipRect.right > collisionRect.left &&
    spaceshipRect.top < collisionRect.bottom &&
    spaceshipRect.bottom > collisionRect.top) {

    isColliding = true;

    // Cuando toca la estrella, sumar puntos y animar
    score += 100;
    scoreDisplay.textContent = `Puntaje: ${score}`;
    showPointEffect(collisionArea); // Animación de +100

    setTimeout(() => {
      isColliding = false;
    }, 500);
  }
}

function showPointEffect(collisionArea) {
  let plus100 = document.createElement('div');
  plus100.classList.add('plus100');
  plus100.textContent = "+100";
  plus100.style.left = `${collisionArea.offsetLeft}px`;
  plus100.style.top = `${collisionArea.offsetTop}px`;
  gameContainer.appendChild(plus100);

  setTimeout(() => {
    plus100.remove();
  }, 1000);
}

function spawnMeteorites(type = "4") {
  let meteorCount = 5; // Aumentamos la cantidad de meteoritos a 5

  setInterval(() => {
    if (meteorCount <= 0) return;

    let meteor = document.createElement('div');
    let collisionArea = document.createElement('div');  // Nueva área de colisión
    let meteorType = Math.random() < 0.5 ? "4" : "5"; // Aleatorio entre 4.png y 5.png

    if (type === "6") {
      meteor.style.backgroundImage = "url('6.png')";
    } else if (type === "7") {
      meteor.style.backgroundImage = "url('7.png')";
    } else {
      meteor.style.backgroundImage = `url('${meteorType}.png')`; // Aleatorio entre 4 y 5
    }

    meteor.classList.add('meteor');
    meteor.style.left = Math.random() * window.innerWidth + 'px'; // Posición aleatoria en X
    meteor.style.animation = 'fall 5s linear infinite';

    collisionArea.classList.add('collisionArea');
    collisionArea.style.top = meteor.style.top;
    collisionArea.style.left = meteor.style.left;
    collisionArea.style.animation = 'fall 5s linear infinite';

    gameContainer.appendChild(meteor);
    gameContainer.appendChild(collisionArea);

    setInterval(() => {
      checkCollision(collisionArea);
    }, 20);

    meteorCount--;
  }, 2000); // Aumentar la cantidad de meteoritos
}

function checkCollision(collisionArea) {
  let spaceshipRect = spaceship.getBoundingClientRect();
  let collisionRect = collisionArea.getBoundingClientRect();

  if (!isColliding &&
    spaceshipRect.left < collisionRect.right &&
    spaceshipRect.right > collisionRect.left &&
    spaceshipRect.top < collisionRect.bottom &&
    spaceshipRect.bottom > collisionRect.top) {

    isColliding = true;

    spaceship.classList.add('shake');

    let xMark = document.createElement('div');
    xMark.classList.add('xMark');
    xMark.style.left = spaceship.offsetLeft + 'px';
    xMark.style.top = spaceship.offsetTop + 'px';
    gameContainer.appendChild(xMark);

    setTimeout(() => {
      xMark.style.left = lives[remainingLives].offsetLeft + 10 + 'px';
      xMark.style.top = lives[remainingLives].offsetTop + 10 + 'px';
      setTimeout(() => {
        xMark.remove();
        lives[remainingLives].style.opacity = '0.5';
      }, 500);
    }, 100);

    remainingLives--;

    if (remainingLives <= 0) {
      gameOver();
    }

    setTimeout(() => {
      isColliding = false;
      spaceship.classList.remove('shake');
    }, 500);
  }
}

function gameOver() {
  alert('¡Game Over!');
  location.reload();
}

function showGuideMessage(message) {
  guideImg.style.display = 'block';
  guideImg.src = (guideMessageIndex % 2 === 0) ? '1.png' : '2.png';
  guideText.textContent = message;

  setTimeout(() => {
    guideImg.style.display = 'none';
    guideText.textContent = '';
    guideMessageIndex++;
    if (guideMessageIndex < guideMessages.length) {
      setTimeout(() => {
        showGuideMessage(guideMessages[guideMessageIndex]);
      }, 3000);
    }
  }, 6000);
}

function gameWin() {
  earth.style.display = 'block';
  setTimeout(() => {
    document.getElementById('completionScreen').style.display = 'flex';
  }, 3000);
}

function restartGame() {
  location.reload();
}

function toggleMute() {
  if (isMuted) {
    bgMusic.play();
    muteBtn.textContent = 'Mute';
  } else {
    bgMusic.pause();
    muteBtn.textContent = 'Unmute';
  }
  isMuted = !isMuted;
}
