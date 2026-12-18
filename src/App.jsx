// This is the parent component that will store the secret number using useState
// Keep track of player's guess
// Count the attempts
// Display feedback
// Handle submitting a guess and restarting the game
//Pass information to GuessInput, Feedback, and Attempts through props

import { useState } from "react";
import GuessInput from "./components/GuessInput";
import Feedback from "./components/Feedback";
import Attempts from "./components/Attempts";
import "./App.css";

function App() {
    // Generate a random secret number between 1 and 20.
    const [secretNumber, setSecretNumber] = useState(
        Math.floor(Math.random() * 20) + 1
    );

    // Store the player's current guess.
    const [guess, setGuess] = useState("");

    // Track how many valid guesses the player has made.
    const [attempts, setAttempts] = useState(0);

    // Store the message displayed to the player.
    const [message, setMessage] = useState(
        "What do you think the number is?"
    );

    // Track whether the player has guessed correctly.
    const [gameOver, setGameOver] = useState(false);

    // Check the player's guess.
    function checkGuess() {
        const numberGuess = Number(guess);

        // Make sure the player enters a number between 1 and 20.
        if (guess === "" || numberGuess < 1 || numberGuess > 20) {
            setMessage("Please enter a number between 1 and 20.");
            return;
        }

        // Increase the attempt counter.
        setAttempts((previousAttempts) => previousAttempts + 1);

        // Check whether the guess is correct, too high, or too low.
        if (numberGuess === secretNumber) {
            setMessage("That was the number in my head. Good job!");
            setGameOver(true);
        } else if (numberGuess > secretNumber) {
            setMessage("Too high! Try again.");
        } else {
            setMessage("Too low! Try again.");
        }

        // Clear the input after each valid guess.
        setGuess("");
    }

    // Start a new game and reset the player's progress.
    function restartGame() {
        setSecretNumber(Math.floor(Math.random() * 20) + 1);
        setGuess("");
        setAttempts(0);
        setMessage("What do you think the number is?");
        setGameOver(false);
    }

    return (
        <div className="container">
            <h1>Welcome to Guess My Number!</h1>

            <p>I'm thinking of a number between 1 and 20.</p>

            {/* Pass the guess and functions to the child component. */}
            <GuessInput
                guess={guess}
                setGuess={setGuess}
                onSubmit={checkGuess}
                disabled={gameOver}
            />

            {/* Pass the feedback message to the child component. */}
            <Feedback message={message} />

            {/* Pass the attempt count to the child component. */}
            <Attempts attempts={attempts} />

            <button onClick={restartGame}>Play Again</button>
        </div>
    );
}

export default App;
