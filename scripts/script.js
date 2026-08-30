/*
DESCRIBE:
I want to create a rock-paper-scissors game that runs on the terminal only. The game is played with one human aganst the computer.
The computer picks one at random, the human picks one through a browser prompt. There is a scoreboard that keeps track of the
number of wins each players has.
*/

// playGame();

let humanScore = 0;
let computerScore = 0;

const elemHumanScore = document.getElementById('human-score');
const elemComputerScore = document.getElementById('computer-score');
const selectionButton = document.querySelectorAll('.selection-button');
selectionButton.forEach(
    button => button.addEventListener('click', playRound)
);

elemHumanScore.textContent = humanScore;
elemComputerScore.textContent = computerScore;

// The round BEGINS
function playRound(event) {
    let computerChoice = getComputerChoice();
    let humanChoice = event.target.textContent.toLowerCase();

    let winner = getWinner(humanChoice, computerChoice);
    updateCounter(winner);

    let logDiv = document.getElementById('game-log');
    let gameLog = document.createElement('p');
    gameLog.setAttribute('class', 'game-log');

    if (winner === 'computer_wins') {
        gameLog.textContent = `You lose! ${computerChoice} beats ${humanChoice} :(`;
        logDiv.appendChild(gameLog);
    
    } else if (winner === 'human_wins') {
        gameLog.textContent = `You win! ${humanChoice} beats ${computerChoice}`;
        logDiv.appendChild(gameLog);

    } else if (winner === 'invalid_input') {
        gameLog.textContent = `${humanChoice} is not a valid input.`;
        logDiv.appendChild(gameLog);
        
    } else {
        gameLog.textContent = 'Draw, no harm done.';
        logDiv.appendChild(gameLog);
    }

    logDiv.appendChild(gameLog);
}

// The computer picks one option randomly
function getComputerChoice() {
    let choice = Math.floor(Math.random() * 3);
    switch (choice) {
        case 0: 
            return 'rock';
        case 1:
            return 'paper';
        case 2:
            return 'scissors';
    }
}

// The input gets validated ---- ASSUME A VALID INPUT FOR NOW


// The winner is decided
function getWinner(humanChoice, computerChoice) {
    if (humanChoice === 'rock') {
        if (computerChoice === 'rock') {
            return 'draw';
        } else if (computerChoice === 'paper') {
            return 'computer_wins';
        } else {
            return 'human_wins';
        }
    } else if (humanChoice === 'paper') {
        if (computerChoice === 'rock') {
            return 'human_wins';
        } else if (computerChoice === 'paper') {
            return 'draw';
        } else {
            return 'computer_wins';
        }
    } else if (humanChoice === 'scissors') {
         if (computerChoice === 'rock') {
            return 'computer_wins';
        } else if (computerChoice === 'paper') {
            return 'human_wins';
        } else {
            return 'draw';
        }
    } else {
        return 'invalid_input';
    }
}

// The winner counter is incremented by one
function updateCounter(winner) {
    if (winner === 'human_wins') {
        humanScore++;
        elemHumanScore.textContent = humanScore;
    } else if (winner === 'computer_wins') {
        computerScore++;
        elemComputerScore.textContent = computerScore;
    }
    // return [humanScore, computerScore];
}

// Logic to play 5 rounds before deciding a final winner
function playGame(){
    // let [humanScore, computerScore] = [0,0]
    let humanScore = 0;
    let computerScore = 0;

    for(let round = 1; round<=5; round++) {
        console.log(`${6-round} rounds to go.`)
        updatedScore = playRound(humanScore, computerScore);
        humanScore = updatedScore[0];
        computerScore = updatedScore[1];
        console.log(`Current score: Human ${humanScore} - ${computerScore} Computer`);
    }

    if (humanScore > computerScore) {
        console.log('HUMAN WINS!!!');
    } else if (computerScore > humanScore) {
        console.log('COMPUTER WINS! :(');
    } else {
        console.log('Tied.');
    }
}