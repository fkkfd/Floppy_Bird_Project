const bird = document.getElemtnById('bird');

let birdTop = 250;
let birdLeft = 50;
let gravity = 2;
let gameSpeed = 2;
let isGameOver = false;

// Initiatize the game
function intializeGame(){
    birdTop = 250;
    isGameOver = false;
    bird.style.top = birdTop + "px";
    document.addEventListener("Keydown", jump);
}

// Bird jump
function jump(){
    if(!isGameOver){
        birdTop -= 50;
    }
}

// Applying gravity
function applyGravity(){
    if(!isGameOver){
        birdTop += gravity;
        bird.style.top = birdTop + "px";
    }
}

// move pipes
function movePipes(){
    const pipes = document.querySelectorAll('.pipe');

    pipes.forEach(pipe=>{
        let pipeLeft = parseInt(pipe.style.left);
        if(pipeLeft > -60){

            pipe.style.left = (pipeLeft- gameSpeed) + "px";
        }
        else{
            pipe.style.left = "400px";
        }
    })
}

// Collision detection
function detectCollision(){
    const pipes = document.querySelectorAll('.pipe');

    pipes.forEach(pipe => {
        let pipeLeft = parseInt(pipe.style.left);
        if(birdLeft + 40 > pipeLeft && 
            birdLeft < pipeLeft + 60 &&
            birdTop + 40 > parseInt(pipe.style.top) &&
            birdTop < parseInt(pipe.style.top) + parseInt(pipe.style.height)
        ) {
            gameOver();

        }
    });
    if(birdTop <= 0 || birdTop >= 560){
        gameOver();
    }
}

// game over
function gameOver(){
    isGameOver = true;
    alert("Game Over");
    initializeGame();
    resetPipes();
    gameLoop();
}

// reset pipes
function resetPipes(){
    const pipes = document.querySelectorAll('.pipe');
    pipes.forEach(pipe => {
        pipe.style.left = "400px";
    })
}

// game loop
function gameLoop(){
    if(!isGameOver){
        applyGravity();
        movePipes();
        detectCollision();
        requestAnimationFrame(gameLoop);
    }
}

document.addEventListener("DOMContentLoaded", function(){
    initializeGame();
    gameLoop();
});