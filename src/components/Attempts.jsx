// This displays the number of guesses the player has made
function Attempts({ attempts }) {
    return (
        // Container used to group and style the attempts display
        <div className="attempts-container">
            {/* Displays the current number of attempts */}
            <p>Attempts: {attempts}</p>
        </div>
    );
}
export default Attempts;