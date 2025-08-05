import { nanoid } from 'nanoid'
import { useState,useRef ,useEffect } from 'react'
import Die from './components/Die'
import ReactConfetti from 'react-confetti';
export default function App() {
  
const[dice,setDice]=useState(() => generateAllNewDice());
const [seconds, setSeconds] = useState(0); // Timer state
const [hasStarted,setHasStarted]=useState(false);
const [isRunning, setIsRunning] = useState(false); // Timer running state
const buttonRef = useRef(null);

const gameWon =(dice.every(die => die.isheld) 
&& dice.every(die => die.value === dice[0].value))

 useEffect(() => {
        if (gameWon) {
            buttonRef.current.focus()
            setIsRunning(false); 
        }
    }, [gameWon])

  useEffect(() => {
    let interval = null;
        if (isRunning) {
            interval = setInterval(() => {
                setSeconds(prevSeconds => prevSeconds + 1);
            }, 1000);
        } else if (!isRunning && seconds !== 0) {
            clearInterval(interval);
        }
        return () => clearInterval(interval);
    }, [isRunning,seconds]);

  function generateAllNewDice(){
    return new Array(10)
            .fill(0)
            .map(() =>({
              value:Math.ceil(Math.random() * 6),
              isheld: false,
              id: nanoid()
            }));
    }
  function rollDice() {
      if (!gameWon){
        if (!hasStarted) {
            setHasStarted(true);
            setIsRunning(true); // Start the timer on first roll
        }
      setDice(oldDie=>oldDie.map(die =>
        die.isheld? die: {...die,value :Math.ceil(Math.random()*6)}
      ))
    }else{
      setDice(generateAllNewDice())
      setSeconds(0); // Reset timer when starting a new game
      setIsRunning(false);
      setHasStarted(false);
    }
  }
    function hold(id){
      setDice(oldDie => oldDie.map(die =>
        die.id === id ? {...die ,isheld:!die.isheld} :die
      ))
    }
    
    const diceElements = dice.map(dieobj => <Die 
      key={dieobj.id} 
      value={dieobj.value} 
      isheld={dieobj.isheld}
      hold={()=>hold(dieobj.id)}
      />)

  return (
   <main>
    {gameWon && <ReactConfetti />}
    <div aria-live="polite" className="sr-only">
      {gameWon && <p>Congratulations! You won! completed in {seconds}seconds! Press "New Game" to start again.</p>}
    </div>
     <h1 className="title">Tenzies</h1>
            <p className="instructions">Roll until all dice are the same. Click each die to freeze it at its current value between rolls.</p>
    <div className="die-container">
    {diceElements}
    </div>
    <div className='timer'>
      <p>Elapsed Time: {seconds} seconds</p> {/* Display the timer */}
    </div>
    <div className='roll'>
    <button ref={buttonRef} onClick={rollDice}>{gameWon ? "New Game": "Roll"}</button>
    </div>
   </main>
  )
}


