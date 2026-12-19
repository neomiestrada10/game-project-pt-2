// This will display messages like "Too high", "Too low", and "Good job"
function Feedback({message}) { // Receives the message through props
    return <p>{message}</p>;
}

// Makes the component available to App.jsx
export default Feedback;