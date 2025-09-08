let userScore = 0;
let CompScore = 0;
let drawScore = 0;
const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const youScore = document.querySelector("#you-score");
const comScore = document.querySelector("#comp-score");
const draw = document.querySelector("#matchDraw");


const genCompChoice = ()=>{
    const option = ["rock", "paper", "scissors"];
    const randomIdx = Math.floor(Math.random()*3);
    return option[randomIdx];
};

const matchDraw = ()=>{
    // console.log("Match was Draw");
    drawScore++;
    msg.innerText = `Match Draw... Play Again.`;
    msg.style.background = "#333333";
    draw.innerText = drawScore;
};

const showWinner = (userWin, userChoice, compChoice)=>{
    if (userWin) {
        userScore++;
        msg.innerText = `You win! ${userChoice} beat ${compChoice}`;
        msg.style.background = "green";
        youScore.innerText = userScore;
        
    } else {
        CompScore++;
        msg.innerText = `You loss. ${compChoice} beat ${userChoice}`;
        msg.style.background = "red";
        comScore.innerText = CompScore;
    }
};

const playGame = (userChoice)=>{
    console.log("user choice : ", userChoice);
    const compChoice = genCompChoice();
    console.log("Computer choice : ", compChoice);
    if (userChoice === compChoice) {
        matchDraw();
    } else {
        let userWin = true;
        if (userChoice === "rock") {
            userWin = compChoice === "paper" ? false : true;
        } else if (userChoice === "paper") {
            userWin = compChoice === "scissors" ? false : true;
        }else{
            userWin = compChoice === "rock"  ? false : true;
        }
        showWinner(userWin, userChoice, compChoice);
    }
};


choices.forEach((choice) => {
    choice.addEventListener('click',()=>{
        console.log(choice);
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    })
    
});
