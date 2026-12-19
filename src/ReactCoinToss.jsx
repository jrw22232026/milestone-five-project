
/* I need to add the child components that I'm passing through the parent code, so I will write my  "Game Setup" and "React Toin Coss" 
functions here. I need one to facilitate the end user-initiated actions, and the other to run the computer-generated actions/response. Because I'm using React instead of DOM, my code will have html-like syntax. I will also need to ensure that I export these child components to the parent component react file (App.jsx) */

export function GameSetup({ selectedCall, onSelectCall }) {
    return (
        <section className="card">
            <h2>Game Setup</h2>
               <fieldset>
                <legend>Choose Heads or Tails</legend>
                <div className="row">
                    <label>
                        <input
                        type="radio"
                        name="coin-call"
                        value="Heads"
                        checked={selectedCall === 'Heads'}
                        onChange={() => onSelectCall('Heads')}
                            />
                            Heads
                    </label>

                    <label>
                        <input 
                          type="radio"
                          name="coin-call"
                          value="Tails"
                          checked={selectedCall === 'Tails'}
                         onChange={() => onSelectCall('Tails')}
                          />
                          Tails
                    </label>
                </div>
               </fieldset>
        </section>
    );
}

export function ReactCoinToss({
   selectedCall,
   currentSide,
   lastOutcome,
   wins, 
   losses,
   totalFlips,
   onToss,
   onReset,
}) {
    return (
    <section className="card center">
      <h2>Toss Area</h2>

<div className="coin" aria-hidden="true">
    {currentSide ? currentSide[0] : '?'}
    </div>
<div aria-live="polite">
    <p>Your call: {selectedCall}</p>
    <p>Result: {currentSide ? currentSide : 'Unflipped'}</p>
    {lastOutcome === 'win' && <p className="win">Congrats - You won!</p>}
    {lastOutcome === 'loss' && <p className="loss">Sorry, you didn't win this time.</p>}
    </div>

<div className="stats">
    <p>Wins: <strong>{wins}</strong></p>
    <p>Losses: <strong>{losses}</strong></p>
    <p>Total Flips: <strong>{totalFlips}</strong></p>
    </div>

      <div className="row">
        <button type="button" onClick={onToss}>
            Toss Coin
        </button>
      <button type="button" onClick={onReset}>
        Reset Game
      </button>
      </div>
    </section>
    );
}

