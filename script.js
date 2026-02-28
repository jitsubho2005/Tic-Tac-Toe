let boxes = document.querySelectorAll(".box") ;
let resetButton = document.querySelector("#reset-button") ;
let msgContainer = document.querySelector(".msg-container") ;
let msg = document.querySelector("#msg") ;
let newGameButton = document.querySelector("#new-button") ;


let turnO = true ;  //playerX , playerO
let count = 0 ;     //to track draw


const winPatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8]
] ;



const disableBoxes = () => {
    for(let box of boxes){
        box.disabled = true ;
    }
} ;


const enableBoxes = () => {
    for(let box of boxes){
        box.disabled = false ;
        box.innerText = "" ;
    }
} ;




const showWinner = (winner) => {
    msg.innerText = `Congratulations , Winner is ${winner}` ;
    msgContainer.classList.remove("hide") ;
    disableBoxes() ;
}




const checkWinner = () => {
    for (let pattern of winPatterns){
        let pos1val = boxes[pattern[0]].innerText ;
        let pos2val = boxes[pattern[1]].innerText ;
        let pos3val = boxes[pattern[2]].innerText ;

        if(pos1val != "" && pos2val != "" && pos3val != ""){
            if(pos1val === pos2val && pos2val === pos3val){
                showWinner(pos1val) ;
                return true ;
            }
        }
    }
} ;

const gameDraw = () => {
    msg.innerText = `Game was a Draw` ;
    msgContainer.classList.remove("hide") ;
    disableBoxes() ;
} ;



boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (turnO) {
            box.innerText = "O" ;
            turnO = false ;
        }
        else{
            box.innerText = "X" ;
            turnO = true ;
        }
        box.disabled = true ;

        count++ ;


        let isWinner = checkWinner() ;

        if(count === 9 && !isWinner){
            gameDraw() ;
        }


    }) ;
}) ;

const restGame = () => {
    turnO = true ;
    count = 0 ;
    enableBoxes() ;
    msgContainer.classList.add("hide") ;
} ;



newGameButton.addEventListener("click", restGame) ;
resetButton.addEventListener("click", restGame) ;


































































































































































































































































































// document.addEventListener("DOMContentLoaded", () => {
//     const boxes = document.querySelectorAll(".box");
//     const resetButton = document.getElementById("reset-button");
//     const msgContainer = document.getElementById("msg-container");
//     const msg = document.getElementById("msg");
//     const newGameButton = document.getElementById("new-game-button");

//     let turnO = true;  // true for "O", false for "X"
//     let count = 0;  // Move count to check for a draw

//     const winPatterns = [
//         [0, 1, 2],
//         [3, 4, 5],
//         [6, 7, 8],
//         [0, 3, 6],
//         [1, 4, 7],
//         [2, 5, 8],
//         [0, 4, 8],
//         [2, 4, 6]
//     ];

//     function disableBoxes() {
//         boxes.forEach(box => box.style.pointerEvents = "none");
//     }

//     function enableBoxes() {
//         boxes.forEach(box => {
//             box.innerText = "";
//             box.style.pointerEvents = "auto";
//         });
//     }

//     function showWinner(winner) {
//         msg.innerText = `Congratulations, ${winner} wins!`;
//         msgContainer.classList.remove("hide");
//         disableBoxes();
//     }

//     function gameDraw() {
//         msg.innerText = "It's a draw!";
//         msgContainer.classList.remove("hide");
//         disableBoxes();
//     }

//     function checkWinner() {
//         for (let pattern of winPatterns) {
//             const [a, b, c] = pattern;
//             const boxA = boxes[a].innerText;
//             const boxB = boxes[b].innerText;
//             const boxC = boxes[c].innerText;

//             if (boxA && boxA === boxB && boxB === boxC) {
//                 showWinner(boxA);
//                 return true;
//             }
//         }
//         return false;
//     }

//     boxes.forEach((box, index) => {
//         box.addEventListener("click", () => {
//             if (box.innerText === "") {
//                 box.innerText = turnO ? "O" : "X";
//                 turnO = !turnO;
//                 count++;

//                 if (checkWinner()) return;

//                 if (count === 9) {
//                     gameDraw();
//                 }
//             }
//         });
//     });

//     function resetGame() {
//         turnO = true;
//         count = 0;
//         enableBoxes();
//         msgContainer.classList.add("hide");
//     }

//     resetButton.addEventListener("click", resetGame);
//     newGameButton.addEventListener("click", resetGame);
// });
