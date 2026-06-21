let userScore = 0;
let compScore = 0 ;

const choices = document.querySelectorAll(".choice") ;
const msg = document.querySelector("#msg") ;
// const msg = document.getElementById("#msgg") ;

const userScorepara = document.querySelector("#user-score") ;
const compScorepara = document.querySelector("#computer-score") ;

const genCompChoice = () =>{
    const options = ["rock","paper","scissors"] ;
    let randIdx  = Math.floor(Math.random()*3) ;
    return options[randIdx] ;
} ;

const drawGame = ()=>{
    msg.innerText = "Game was draw" ;
    msg.style.backgroundColor = "#081b31" ;
}

const showWinner = (userWin,userChoice,compChoice) => {
    if(userWin){
        userScore++ ;
        userScorepara.innerText = userScore ;
        msg.innerText = `you Win! your ${userChoice} beats ${compChoice}` ;

        msg.style.backgroundColor="red" ;
        
    }
    else{
        compScore++ ;
        compScorepara.innerText = compScore ;
         msg.innerText = `you Lose! ${compChoice} beats your ${userChoice}` ;
    }
}

const playGame = (userChoice) =>{
    const compChoice = genCompChoice() ;
    if(userChoice == compChoice){
        drawGame() ;
    }

    else {
        let userWin = true ;
        if(userChoice==="rock"){
            userWin = compChoice === "paper" ? false : true ;
        }
        else if(userChoice==="paper"){
            userWin = compChoice === "scissors" ? false : true ;
        }
        else {
            userWin = compChoice === "rock" ? false : true ;
        }
        showWinner(userWin,userChoice,compChoice) ;
    }

} ;

choices.forEach((choice) =>{
    choice.addEventListener("click",()=>{
        const userchoice = choice.getAttribute("id") ;
        playGame(userchoice) ;
    })
})