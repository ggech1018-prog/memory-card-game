document.addEventListener('DOMContentLoaded', () => {
    const board = document.getElementById('game-board');
    const movesDisplay = document.getElementById('moves');
    const winMessage = document.getElementById('win-message');

    const cardSymbols = ['🍎', '🍎', '🍌', '🍌', '🍇', '🍇', '🍓', '🍓', '🍒', '🍒', '🍍', '🍍'];

    let flippedCards = [];
    let moves = 0;
    let matches = 0;

    function shuffle(array) {
        return array.sort(() => Math.random() - 0.5);
    }

    function createBoard() {
        const shuffledCards = shuffle(cardSymbols);
        shuffledCards.forEach(symbol => {
            const card = document.createElement('div');
            card.classList.add('card');
            card.dataset.symbol = symbol;
            card.textContent = '?';
            card.addEventListener('click', flipCard);
            board.appendChild(card);
        });
    }

    function flipCard() {
        if (flippedCards.length < 2 && !this.classList.contains('flipped')) {
            this.classList.add('flipped');
            this.textContent = this.dataset.symbol;
            flippedCards.push(this);

            if (flippedCards.length === 2) {
                moves++;
                movesDisplay.textContent = moves;
                checkMatch();
            }
        }
    }

    function checkMatch() {
        const [card1, card2] = flippedCards;
        
        if (card1.dataset.symbol === card2.dataset.symbol) {
            matches++;
            flippedCards = [];
            
            if (matches === cardSymbols.length / 2) {
                showWinMessage();
            }
        } else {
            setTimeout(() => {
                card1.classList.remove('flipped');
                card1.textContent = '?';
                card2.classList.remove('flipped');
                card2.textContent = '?';
                flippedCards = [];
            }, 1000);
        }
    }

    function showWinMessage() {
        winMessage.classList.remove('hidden');
    }

    createBoard();
}); 