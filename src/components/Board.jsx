import Square from "./Square";

const Board = ({ squares, xIsNext, onPlay, onRestart, currentMove }) => {
    // const [position, setPosition] = useState([]);
    
    

    const handleClick = (i) => {
        if (calculateWinner(squares) || squares[i]) return;
        const nextSquares = [...squares];
        if (xIsNext) {
            nextSquares[i] = 'X';
        } else {
            nextSquares[i] = 'O';
        }
        // pass the clicked index to onPlay so parent can compute and store row/col
        onPlay(nextSquares, i);
    }

    const winner = calculateWinner(squares);
    
    // Auto-restart on draw
    if (!winner && currentMove === 9) {
        setTimeout(() => {
            onRestart();
        }, 3000);
    }

    const status = winner 
        ? `Winner: ${winner}`
        : currentMove === 9
        ? "Draw: No Winner"
        : `Next Player: ${xIsNext ? 'X' : 'O'}`;


    // const renderSquares = () => {
    //     let squares;
    //     for(let i = 0


    return (
        <div className='board-container'>
            {winner && <button className="restart-btn" onClick={onRestart}>Restart Game</button>}
            <div className="status">{status}</div>
            <div className='board-row'>
                <Square value={squares[0]} onSquareClick={() => handleClick(0)} />
                <Square value={squares[1]} onSquareClick={() => handleClick(1)} />
                <Square value={squares[2]} onSquareClick={() => handleClick(2)} />
            </div>
            <div className='board-row'>
                <Square value={squares[3]} onSquareClick={() => handleClick(3)} />
                <Square value={squares[4]} onSquareClick={() => handleClick(4)} />
                <Square value={squares[5]} onSquareClick={() => handleClick(5)} />
            </div>
            <div className='board-row'>
                <Square value={squares[6]} onSquareClick={() => handleClick(6)} />
                <Square value={squares[7]} onSquareClick={() => handleClick(7)} />
                <Square value={squares[8]} onSquareClick={() => handleClick(8)} />
            </div>
        </div>
    )
}

const calculateWinner = (squares) => {
    const lines = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6],
    ]

    for (let i = 0; i < lines.length; i++) {
        const [a, b, c] = lines[i];
        if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
            return squares[a];
        } 
    }
    return null;
}

export default Board