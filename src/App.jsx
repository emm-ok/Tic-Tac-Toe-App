import './index.css';
import { useState } from 'react';
import Board from './components/Board';

const App = () => {

  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [currentMove, setCurrentMove] = useState(0);
  const [toggle, setToggle] = useState(false);
  const [playerHistory, setPlayerHistory] = useState([]);

  // store a position object for every history entry: { row: number|null, col: number|null }
  const [position, setPosition] = useState([{ row: null, col: null }]);

  const xIsNext = currentMove % 2 === 0;
  const currentSquares = history[currentMove];
  // const currentRow_Col = position[currentMove];

  // compute row/col from index and store alongside the squares
  const getRowColFromIndex = (index) => {
    if (typeof index !== 'number' || index < 0) return { row: null, col: null };
    const row = Math.floor(index / 3) + 1; // 1..3
    const col = (index % 3) + 1; // 1..3
    return { row, col };
  };

  const handlePlay = (nextSquares, index) => {
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
    const coords = getRowColFromIndex(index);
    const updatedPosition = [...position.slice(0, currentMove + 1), coords];
    const updatedPlayerHistory = [...playerHistory];
    setHistory(nextHistory);
    setPosition(updatedPosition);
    setPlayerHistory([...updatedPlayerHistory, xIsNext ? 'X' : 'O']);
    setCurrentMove(nextHistory.length - 1);
  };

  const handleToggle = () => setToggle(prev => !prev);

  const jumpTo = (nextMove) => {
    setCurrentMove(nextMove);
  }

  // Build the moves list and include coordinates for every entry (use '-' when missing)
  const moves = history.map((squares, move) => {
    const pos = position[move] || { row: null, col: null };
    const r = pos.row ?? '-';
    const c = pos.col ?? '-';

    let description;
    if (move === currentMove) {
      description = move === 0 ? 'You are at start game' : `You are at move #${move}`;
    } else {
      description = move > 0 ? `go to move #${move}` : 'go to game start';
    }

    return (
      <li key={move} className='game-moves' onClick={() => jumpTo(move)}>
        {description} ({r}, {c}) {playerHistory[move - 1]}
      </li>
    );
  });

  // decide which order to show moves: false -> ascending, true -> descending
  const displayedMoves = toggle ? [...moves].reverse() : moves;
  // console.log(moves[currentMove])

  const handleRestart = () => {
    setHistory([Array(9).fill(null)]);
    setCurrentMove(0);
    setPosition([{ row: null, col: null }]);
  }

  return (
    <div className='game-container'>
  <Board squares={currentSquares} xIsNext={xIsNext} onPlay={handlePlay} onRestart={handleRestart} currentMove={currentMove} />
      <div>
        <button onClick={handleToggle}>{toggle ? 'Order: Desc' : 'Order: Asc'}</button>
        <ul>
          {displayedMoves}
        </ul>
      </div>
    </div>
  );
}

export default App