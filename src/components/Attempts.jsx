// This displays the number of guesses the player has made and how many is left
function Attempts({ attempts, maxAttempts }) {
    return (
        // Container used to group and style the attempts display
        <div className="attempts-container">
            {/* Displays the current number of attempts and how many remaining*/}
            <p>Attempts: {attempts} / {maxAttempts}</p>
            <p>Number of guesses remaining: {maxAttempts - attempts}</p>
        </div>
    );
}
export default Attempts;