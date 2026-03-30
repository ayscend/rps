let userScore = 0;
let computerScore = 0;
let game_is_on = true;

function getComputerChoice() {
    randomNum = Math.random();
    if (randomNum <= 1 / 3) {
        return "rock";
    } else if (randomNum <= 2 / 3) {
        return "paper";
    } else {
        return "scissors";
    }
}

function getUserChoice() {
    return prompt("Choose rock, paper or scissors by typing: 'Rock', 'Paper', or 'Scissors'").toLowerCase();
}

function playRound() {
    const userChoice = getUserChoice();
    const computerChoice = getComputerChoice();

    if (userChoice === computerChoice) {
        return alert(`It's a tie. Current Score: ${userScore} - ${computerScore}`);
    } else if ((userChoice === 'rock' && computerChoice === 'scissors') || (userChoice === 'paper' && computerChoice === 'rock') || (userChoice === 'scissors' && computerChoice === 'paper')) {
        userScore++;
        return alert(`You win! ${userChoice} beats ${computerChoice}. Current Score: ${userScore} - ${computerScore}`);
    } else {
        computerScore++;
        return alert(`You lose. ${computerChoice} beats ${userChoice}. Current Score: ${userScore} - ${computerScore}`);
    }
}

function playGame() {
    for (let i = 1; i <= 5; i++) {
        playRound();
    }

    if (userScore > computerScore) {
        return alert(`Final Score: ${userScore} - ${computerScore}. You win!`)
    } else {
        return alert(`Final Score: ${userScore} - ${computerScore}. You lose.`)
    }
}

while (game_is_on) {
    let game_start = prompt("Would you like to play Rock, Paper, Scissors? (Y/N)").toLowerCase();
    if (game_start === 'y') {
        userScore = 0;
        computerScore = 0;
        playGame();
    } else {
        alert("Thanks for playing!");
        game_is_on = false;
    }
}