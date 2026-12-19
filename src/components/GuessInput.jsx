// GuessInput component receives the current guess, functions to update it
// and submit it, and a disabled state from its parent component.

function GuessInput({ guess, setGuess, onSubmit, disabled }) { // props
    return (
        <div>
            {/* Input field where the user enters their number guess */}
            <input
                type="number"
                value={guess} // Keeps the input synced with the guess state
                onChange={(event) => setGuess(event.target.value)} // Updates the guess whenever the user types
                placeholder="Enter your guess"
                min="1"
                max="20"
                disabled={disabled} // Prevents input when the game is disabled
            />
            {/* Button that submits the user's guess */}
            <button onClick={onSubmit} disabled={disabled}>
                Enter
            </button>
        </div>
    );
}
// Makes GuessInput available to other components through imports
export default GuessInput;