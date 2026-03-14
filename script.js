const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let bird = {
    x: 80,
    y: 200,
    width: 30,
    height: 30,
    gravity: 0.5,
    lift: -8,
    velocity: 0
};

let pipes = [];
let pipeWidth = 60;
let gap = 150;
let frame = 0;
let score = 0;
let gameOver = false;

function drawBird(){
    ctx.fillStyle = "yellow";
    ctx.fillRect(bird.x, bird.y, bird.width, bird.height);
}

function drawPipes(){
    ctx.fillStyle = "green";

    pipes.forEach(pipe=>{
        ctx.fillRect(pipe.x,0,pipeWidth,pipe.top);
        ctx.fillRect(pipe.x,pipe.bottom,pipeWidth,canvas.height);
    });
}

function update(){
    if(gameOver) return;

    frame++;

    bird.velocity += bird.gravity;
    bird.y += bird.velocity;

    if(frame % 100 === 0){
        let top = Math.random()*300+50;
        pipes.push({
            x: canvas.width,
            top: top,
            bottom: top + gap
        });
    }

    pipes.forEach(pipe=>{
        pipe.x -= 2;

        if(
            bird.x < pipe.x + pipeWidth &&
            bird.x + bird.width > pipe.x &&
            (bird.y < pipe.top || bird.y + bird.height > pipe.bottom)
        ){
            gameOver = true;
            alert("Game Over! Score: " + score);
            location.reload();
        }

        if(pipe.x === bird.x){
            score++;
        }
    });

    if(bird.y + bird.height > canvas.height){
        gameOver = true;
        alert("Game Over! Score: " + score);
        location.reload();
    }
}

function drawScore(){
    ctx.fillStyle="black";
    ctx.font="24px Arial";
    ctx.fillText("Score: " + score, 10, 30);
}

function gameLoop(){
    ctx.clearRect(0,0,canvas.width,canvas.height);

    update();
    drawBird();
    drawPipes();
    drawScore();

    requestAnimationFrame(gameLoop);
}

document.addEventListener("keydown", ()=>{
    bird.velocity = bird.lift;
});

canvas.addEventListener("click", ()=>{
    bird.velocity = bird.lift;
});

gameLoop();