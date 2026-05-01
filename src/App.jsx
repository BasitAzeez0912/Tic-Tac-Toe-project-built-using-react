import { useState } from 'react';
import Player from "./components/player";
import GameBoard from "./components/game_board";
import Log from "./components/log.jsx";
import { winningCombination } from './components/winning_combination.js';
import GameOver from './components/game_over.jsx';

const PLAYERS = {
  X: "Player 1",
  O: "Player 2",
};

const INITIAL_GAME_BOARD = [
    [null,null,null],
    [null,null,null],
    [null,null,null],
];

function deriveActivePlayer (gameTurns) {
   let currentPlayer = "X"
    if (gameTurns.length > 0 && gameTurns[0].player === "X") {
      currentPlayer = "O"
    }
    return currentPlayer;
}

function deriveGameBoard (gameTurns) {
    let gameBoard = [...INITIAL_GAME_BOARD.map(array => [...array])];

    for (const turn of gameTurns) {
        const { square, player } = turn;
        const { row, col } = square;
        
        gameBoard[row][col] = player;
    }
    return gameBoard;
  }

function deriveWinner (gameBoard, players) {
   let winner;

    for(const winningCombo of winningCombination) {
      const firstWinningCombo = gameBoard[winningCombo[0].row][winningCombo[0].col];
      const secondWinningCombo = gameBoard[winningCombo[1].row][winningCombo[1].col];
      const thirdWinningCombo = gameBoard[winningCombo[2].row][winningCombo[2].col];

      if (firstWinningCombo && 
        firstWinningCombo === secondWinningCombo &&
         firstWinningCombo === thirdWinningCombo){
          winner = players[firstWinningCombo];
         }
    }
    return winner;
  }

 
function App() {
  const [players, setUpdatedPlayerName] = useState(PLAYERS);
  const [gameTurns, setGameTurns] = useState([]);

  const activePlayer = deriveActivePlayer(gameTurns);
  const gameBoard = deriveGameBoard(gameTurns);
  const winner = deriveWinner(gameBoard, players);
  const hasDraw = gameTurns.length === 9 && !winner;

    function handleResetGame () {
      setGameTurns([]);
    }

  function handleSelectChange (rowIndex, colIndex){
    setGameTurns((prevTurn) => {
     const currentPlayer = deriveActivePlayer(prevTurn);

      const updatedTurn = [{square: {row: rowIndex, col: colIndex}, player: currentPlayer},
         ...prevTurn,];
      return updatedTurn;
    });
  }

  function handleUpdatedPlayerName (symbol, newName){
    setUpdatedPlayerName(prevPlayer => {
      return {
      ...prevPlayer,
      [symbol]: newName
      };
    });
  }

  return (
    <main>
    <div id="game-container">
      <ol id = "players" className='highlight-player'>
        <Player 
        initialName={PLAYERS.X}
        symbol="X" 
        isActive={activePlayer==="X"}
        onNameChange = {handleUpdatedPlayerName}
        />
        <Player 
        initialName={PLAYERS.O}
        symbol="O" 
        isActive={activePlayer==="O"}
        onNameChange = {handleUpdatedPlayerName}
        />
      </ol>
      {(winner || hasDraw) && <GameOver winner={winner} onReset={handleResetGame}/>}
      <GameBoard onSelectSquare={handleSelectChange}
      board = {gameBoard}
      />
      
    </div>
      <Log turns={gameTurns}/>
    </main>
  )
}

export default App
