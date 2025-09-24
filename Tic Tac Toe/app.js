let allBox = document.querySelectorAll(".box");
let reset = document.querySelector(".reset");
let winner = document.querySelector(".winner");
let newGame = document.querySelector(".newGame");
let playerO = document.querySelector(".player1");
let playerX = document.querySelector(".player2");

let turnO = true;

let winPattern = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8]
];

//boxs turn, O or X
allBox.forEach((box) => {
    box.addEventListener("click", () =>{
       if(turnO){
        box.innerText ="O";
        turnO = false
       }
       else{
        box.innerText ="X";
        turnO = true
       }
       box.disabled = true;
       chackPattern()
    })
    
})







// for win

let xPoints = 0;
let oPoints = 0;

const showwin = (player) => {
  winner.innerText = `Player ${player} Win`;

  if (player === "X") {
    xPoints++;
    playerX.innerText = `Player X: ${xPoints}`;
  } else if (player === "O") {
    oPoints++;
    playerO.innerText = `Player O: ${oPoints}`;
  }

  disableBox();
};



// for disable Box
const disableBox = () =>{
    for(box of allBox){
          box.disabled = true
    }
}


// chack pattern
const chackPattern = () => {
    let winnerFound = false;
    for(pattern of winPattern){
        let poss1 = allBox[pattern[0]].innerText;
        let poss2 = allBox[pattern[1]].innerText;
        let poss3 = allBox[pattern[2]].innerText;
        if(poss1 !== "" && poss2 !== "" && poss3 !== ""){
            if(poss1 === poss2 && poss2 === poss3){
                showwin(poss1);  
                winnerFound = true;
                return;    
            }          
        }
    }

// for drow
if (!winnerFound) {
        let filled = [...allBox].every(box => box.innerText !== "");
        if (filled) {
            winner.innerText = "Draw Game!";
            disableBox(); 
        }
    }
}




// for reset
reset.addEventListener("click", () => {
    allBox.forEach((box) => {
          box.innerText = "";
          box.disabled = false ;
    })
    
    
})

// for new game 
newGame.addEventListener("click", () => {
    allBox.forEach((box) => {
          box.innerText = "";
          box.disabled = false ;
    })
    winner.innerText = "";

    xPoints = 0;
    oPoints = 0;
    playerX.innerText =`Player X: ${xPoints}`;
    playerO.innerText = `Player O: ${oPoints}`;
})
