// scripts/rockPaperScissors.js — yours to write.
//
// The markers below name requirements from README.md, so the brief, your
// Issues, the agent and this file all use the same words. Nothing reads them.

// FR005 — Rock Paper Scissors.
// Read the player's move from process.argv, generate a random move for the

const args = process.argv.slice(2);

const playerMove = args[0];

const choices = ["rock", "paper", "scissors"];

if (!choices.includes(playerMove)) {
    console.log("Usage: node scripts/rockPaperScissors.js <rock|paper|scissors>");
    process.exit(1);
}

const computerMove = choices[Math.floor(Math.random() * 3)];  
console.log(`You chose ${playerMove}. Computer chose ${computerMove}.`);


// computer, decide the winner (or a draw) by the rules of the game, and print
// the result to the console.

if (playerMove === computerMove) {
    console.log("It's a draw!");
}
else if ((playerMove === "rock" && computerMove === "scissors") || (playerMove === "paper" && computerMove === "rock")|| (playerMove === "scissors" && computerMove === "paper")){
    console.log("You win!");
}

else {console.log("Computer wins!") }
//
// node scripts/rockPaperScissors.js rock
// # You chose rock. Computer chose scissors. You win!

// FR008 — Reject an invalid or missing move.
// If no move is given, or it isn't one of rock, paper or scissors, print a
// usage message instead of letting the program crash or silently guess.
