// let gameSeq = [];
// let userSeq = [];

// let btns = ["yellow", "purple", "red", "blue"];


// let started = false;
// let level = 0;
//  let h3 = document.querySelector("h3");

// document.addEventListener("keypress", function(){
//     if(started==false){
//         console.log("game started");
//         started = true;

//         levelUp();
//     }
    
// });

// //gameFlash
// function gameFlash(btn){
//    btn.classList.add("flash");

//     setTimeout(function(){
//         btn.classList.remove("flash");
//     }, 500);
//     console.log("flashing", btn);
// }

// //userFlash
// function userFlash(btn){
//     btn.classList.add("userFlash");

//     setTimeout(function(){
//         btn.classList.remove("userFlash");
//     }, 500);

//     console.log("flashing", btn);

// }


// //levelUp
// function levelUp(){
//     userSeq = [];
//      level++;
//      h3.innerText = `Level ${level}`;

//      let randIndx = Math.floor(Math.random()*btns.length);
//      let randColor = btns[randIndx];
//      let randBtn = document.querySelector(`.${randColor}`);

//     //  console.log(randIndx);
//     //  console.log(randColor);
//     //  console.log(randBtn);

//     gameSeq.push(randColor);
//     console.log(gameSeq);

//      gameFlash(randBtn);
// }


// function checkAns(idx){
//     // console.log("curr level ", level);
//     let indx = level-1;

//     if(userSeq[indx]===gameSeq[indx]){
//        if(userSeq.length === gameSeq.length){
//         setTimeout(levelUp, 1000)
//         // levelUp();
//        }
//     }else{
//         h3.innerHTML = `Game Over!Your score was <b>${level}</b> <br> Press any key to start again.`;
//        reset();
//     }
// }

// //btnPress
// function pressBtn(){
//     let btn = this;
//     userFlash(btn);

//     userColor = btn.getAttribute("id");
//     userSeq.push(userColor);

//     checkAns(userSeq.length-1);

// }

// let allBtns = document.querySelectorAll(".box1");
// for(let btn of allBtns){
//     btn.addEventListener("click", pressBtn);
// }

// function reset(){
//     started = false;
//     gameSeq = [];
//     userSeq = [];
//     level = 0;
// }


















let gameSeq = [];
let userSeq = [];

let btns = ["yellow", "purple", "red", "blue"];

let started = false;
let level = 0;
let h3 = document.querySelector("h3");


//game start
document.addEventListener("keypress", function () {
    if (!started) {
        started = true;
        levelUp();
    }
});





function gameFlash(btn) {
    if (!btn) return;
    btn.classList.add("flash");
    setTimeout(() => btn.classList.remove("flash"), 500);
}

function userFlash(btn) {
    btn.classList.add("userFlash");
    setTimeout(() => btn.classList.remove("userFlash"), 500);
}






function levelUp() {
    userSeq = [];
    level++;
    h3.innerText = `Level ${level}`;

    let randIndx = Math.floor(Math.random() * btns.length); // FIXED
    let randColor = btns[randIndx];
    let randBtn = document.querySelector(`.${randColor}`);

    gameSeq.push(randColor);
    gameFlash(randBtn);
}

function checkAns(idx) {
    if (userSeq[idx] === gameSeq[idx]) {
        if (userSeq.length === gameSeq.length) {
            setTimeout(levelUp, 1000);
        }
    } else {
        h3.innerHTML = `Game Over! Your score was <b>${level}</b><br>Press any key to start again.`;
        reset();
    }
}

function pressBtn() {
    let btn = this;
    userFlash(btn);

    let userColor = btn.getAttribute("id");
    userSeq.push(userColor);

    checkAns(userSeq.length - 1);
}

let allBtns = document.querySelectorAll(".box1");
for (let btn of allBtns) {
    btn.addEventListener("click", pressBtn);
}

function reset() {
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
}
