// This displays the number of guesses the player has remaining
function Attempts({ maxAttempts, attempts }) {
    return (
        // Container used to group and style the attempts display
        <div className="attempts-container">
            {/* Display how many guesses are remaining*/}
            <p>Number of guesses remaining: {maxAttempts - attempts}</p>
        </div>
    );
}
export default Attempts;