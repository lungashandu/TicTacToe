const GameBoard = (() => {
    let board = ["","","","","","","","",""];

    const getBoard = () => board;

    const resetBoard = () => {
        board = ["","","","","","","","",""];
    };

    const addMarker = (index, marker) => {
        if (board[index] !== "") {
            return;
        }

        board[index] = marker;
    };

    return {getBoard, resetBoard, addMarker};
})();

const Player = (() => {

    let players = [
        {name: 'Player 1', marker: 'X'},
        {name: 'Player 2', marker: 'O'}
    ];

    const setPlayers = (newPlayers) => {
        players = newPlayers;
    };

    let currentPlayer = players[0];

    const getCurrentPlayer = () => currentPlayer;

    const togglePlayer = () => {
        currentPlayer === players[0] ? currentPlayer = players[1] : currentPlayer = players[0];
    };

    return {setPlayers, getCurrentPlayer, togglePlayer};

})();

const Controller = (() => {
    let gameActive = true;

    const WINNING_SQUARES = [
        [0, 1, 2], [3, 4 , 5], [6, 7, 8],
        [0, 3, 6], [1, 4, 7], [2, 5 , 8],
        [0, 4, 8], [2, 4, 6]
    ];

    const checkForWinner = () => {
        let board = GameBoard.getBoard();
        let currentPlayer = Player.getCurrentPlayer();

        return WINNING_SQUARES.some(combination => {
            return combination.every(index => {
                return board[index] === currentPlayer.marker;
            });
        });
    };

    const checkDraw = () => {
        let board = GameBoard.getBoard();
        return board.every(square => square !== "");
    };

    const handleMove = (index) => {
        if (!gameActive) {
            return;
        }

        let board = GameBoard.getBoard();
        let currentPlayer = Player.getCurrentPlayer();

        GameBoard.addMarker(index, currentPlayer.marker);

        if (checkForWinner()) {
            gameActive = false;
            return;
        }

        if (checkDraw()) {
            gameActive = false;
            return;
        }

        Player.togglePlayer();
        renderBoard();

    };

    const renderBoard = () => {
        let board = GameBoard.getBoard();
        console.log(board);
    };

    const init = () => {
        gameActive = true;
        GameBoard.resetBoard();
    };

    return {
        handleMove, renderBoard, init
    }

})();