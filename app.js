let boxex = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#newBtn");
let msgcontainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
let turnO = true; // playerO, playerX

const winpatterns = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
];

boxex.forEach((box) =>{
    box.addEventListener("click",() =>{
        if (turnO){
            box.innerText = "O";
            turnO = false;
        } else {
            box.innerText = "X";
            turnO = true;
        }
        box.disabled = true;
        checkwinner();
    });
});

const disableBoxes = () =>{
    for (let box of boxex){
        box.disabled = true;
    }
};

const enableBoxes = () =>{
    for (let box of boxex){
        box.disabled = false;
        box.innerText = "";
    }
};

const showWinner = (winner) =>{
    msg.innerText = `🎉 Congratulations, Winner is ${winner} 🎉`;
    msgcontainer.classList.remove("hide");
    disableBoxes();
};

const checkwinner = () => {
    for (let pattern of winpatterns){
        let pos1val = boxex[pattern[0]].innerText;
        let pos2val = boxex[pattern[1]].innerText;
        let pos3val = boxex[pattern[2]].innerText;

        if (pos1val !== "" && pos2val !== "" && pos3val !== ""){
            if (pos1val === pos2val && pos2val === pos3val){
                showWinner(pos1val);
            }
        }
    }
};

const resetGame = () => {
    turnO = true;
    enableBoxes();
    msgcontainer.classList.add("hide");
};

newGameBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);
