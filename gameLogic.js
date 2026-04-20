let userScore = 0;
let botScore = 0;

const characterMap = {
    'penny': 'Penny',
    'leonard': 'Leonard',
    'sheldon': 'Sheldon'
};

const rules = {
    'rock': ['scissors', 'lizard'],
    'paper': ['rock', 'spock'],
    'scissors': ['paper', 'lizard'],
    'lizard': ['spock', 'paper'],
    'spock': ['scissors', 'rock']
};

const names = {
    'rock': 'Rock', 'paper': 'Paper', 'scissors': 'Scissors', 'lizard': 'Lizard', 'spock': 'Spock'
};

const urlParams = new URLSearchParams(window.location.search);
const difficulty = urlParams.get('diff') || 'leonard';
const activeBotName = characterMap[difficulty];

function playGame(userChoice) {
    let botChoice = '';

    if (difficulty === 'penny') {
        const pennyChoices = ['rock', 'paper', 'scissors'];
        botChoice = pennyChoices[Math.floor(Math.random() * pennyChoices.length)];
    } else if (difficulty === 'leonard') {
        const allChoices = ['rock', 'paper', 'scissors', 'lizard', 'spock'];
        botChoice = allChoices[Math.floor(Math.random() * allChoices.length)];
    } else if (difficulty === 'sheldon') {
        const botWinsWith = Object.keys(rules).filter(c => rules[c].includes(userChoice));
        const botLosesWith = rules[userChoice];
        
        if (Math.random() < 0.70) {
            botChoice = botWinsWith[Math.floor(Math.random() * botWinsWith.length)];
        } else {
            botChoice = botLosesWith[Math.floor(Math.random() * botLosesWith.length)];
        }
    }

    const resultDiv = document.getElementById('game-result');
    let status = '';
    let resultClass = '';

    if (userChoice === botChoice) {
        status = 'Draw!';
        resultClass = 'draw';
    } else if (rules[userChoice].includes(botChoice)) {
        userScore++;
        status = 'You won!';
        resultClass = 'win';
    } else {
        botScore++;
        status = `${activeBotName} won!`;
        resultClass = 'lose';
    }

    resultDiv.innerHTML = `
        <div class="${resultClass}" style="font-size: 1.5em; margin-bottom: 5px;">${status}</div>
        <div>
            <span class="red">
                Score: You ${userScore} - ${botScore} ${activeBotName}
            </span>
        </div>
        <div>
            (Selected: ${names[userChoice]} vs ${names[botChoice]})
        </div>
    `;

    document.getElementById('user-score').textContent = userScore;
    document.getElementById('bot-score').textContent = botScore;
}