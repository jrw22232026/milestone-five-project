
function ReactCoinToss([ currentSide, selectedCall, onToss ]) {
    return (
        <div className="coin-toss">
        <p>Your call: {selectedCall}</p>
        <p>Result: {currentSide ?? 'Not flipped yet'}</p>'
        <button type="button" onClick={onFlip}>
            Toss Coin 
            </button>
         </div>
    )
}

export default ReactCoinToss; 

