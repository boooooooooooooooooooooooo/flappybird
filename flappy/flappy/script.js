const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const startBtn = document.getElementById("startBtn");
const countdownEl = document.getElementById("countdown");

let birdY, birdX, gravity, velocity, jump, pipes, score, gameOver;
let jogoRodando = false;
let animacaoId = null;

function resetarVariaveis () {
    birdY = 200;
    birdX = 50;
    gravity = 0.1;
    velocity = 0;
    jump = - 3.5;
    pipes = [];
    score = 0;
    gameOver = false;
}

function criarCano() {
    const altura = Math.floor(Math.random() * 200) + 100;
    pipes. push({
        x: canvas.width,
        height: altura,
        width: 60,
        gap: 160
    });
}

function colisao(cano) {
    return (
        birdX + 30 > cano.x &&
        birdX < cano.x + cano.width &&
        (birdY < cano.height || birdY > cano.height + cano.gap)
    ) || birdY >= canvas.height || birdY <= 0;
}

function desenhar() {
    if (gameOver) {
    cancelAnimationFrame(animacaoId) ;
    ctx. fillStyle = "black";
    ctx.font = "30px Arial";
    ctx. fillText("Fim de jogo!", 110, 300);
    ctx.fillText("Pontuação: " + score, 120, 350);
    startBtn.style.display = "inline-block";
    return;
}

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    ctx. fillStyle = "yellow";
    ctx.fillRect(birdX, birdY, 30, 30);
    velocity += gravity;
    birdY += velocity;
    
    pipes. forEach((p, i) => {
        p.x -= 2;
    
    ctx.fillStyle = "green";
    ctx.fillRect(p.x, 0, p.width, p.height);
    ctx.fillRect(p.x, p.height + p.gap, p.width, canvas.height);
    
    if (colisao(p)) {
    gameOver = true;
    }
    
    if (p.x + p.width === birdX) score++;
});

    if (pipes. length && pipes[0].x + pipes[0].width < 0) pipes. shift();

    ctx.fillStyle = "black";
    ctx.font = "20px Arial";
    ctx.fillText("Pontuação: " + score, 10, 30);

    animacaoId = requestAnimationFrame(desenhar);
}

document.addEventListener("keydown", (e) => {
    if (e.code === "Space" && jogoRodando && !gameOver) {
    velocity = jump;
    }
});

    startBtn.addEventListener("click", () => {
        startBtn. style.display = "none";
        countdownEl. textContent = "3";
        let contagem = 3;
    
    const intervalo = setInterval(() => {
    contagem --;
    if (contagem > 0) {
        countdownEl. textContent = contagem;
    } else {
        clearInterval(intervalo);
        countdownEl.textContent = "";
        iniciarJogo();
        } 
    }, 1000);
});

    function iniciarJogo() {
    resetarVariaveis();
    jogoRodando = true;
    pipes = [];
    criarCano();
    setInterval (() => {
        if (!gameOver) criarCano();
    }, 2000);
    desenhar ();
}