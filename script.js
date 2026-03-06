// Initialize the counter variable
let count = 0;

// Select the value span and the button container
const value = document.querySelector("#value");
const btnContainer = document.querySelector(".button-container");

// Use .addEventListener() on the container (Event Delegation)
// Use an arrow function as the argument
btnContainer.addEventListener("click", (e) => {
    
    // Listen for clicks only on button elements with the class "btn"
    if (e.target.classList.contains("btn") || e.target.parentElement.classList.contains("btn")) {
        
        // Ensure we are targeting the button even if the icon inside is clicked
        const targetBtn = e.target.classList.contains("btn") ? e.target : e.target.parentElement;
        const id = targetBtn.id;

        // Use an if/else if/else chain to determine which button was clicked
        if (id === "decrease") {
            count--;
        } else if (id === "increase") {
            count++;
        } else {
            count = 0;
        }

        // Use .innerText to update the counter value on screen
        value.innerText = count;

        // Use an if/else if/else chain to apply the correct colour
        if (count > 0) {
            value.style.color = "green";
        } else if (count < 0) {
            value.style.color = "red";
        } else {
            value.style.color = "#222";
        }
    }
});