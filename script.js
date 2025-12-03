// Get DOM elements
const textInput = document.getElementById("text");
const delayInput = document.getElementById("delay");
const btn = document.getElementById("btn");
const outputDiv = document.getElementById("output");

// Utility function to create a delay using a Promise
function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Async function to display message after specified delay
async function showMessage() {
  const message = textInput.value;
  const delay = parseInt(delayInput.value);

  // Validate inputs
  if (!message) {
    alert("Please enter a message.");
    return;
  }

  if (isNaN(delay) || delay < 0) {
    alert("Please enter a valid delay in milliseconds.");
    return;
  }

  // Clear previous output
  outputDiv.textContent = "";

  // Wait for the specified delay
  await wait(delay);

  // Display the message
  outputDiv.textContent = message;
}

// Attach event listener to button
btn.addEventListener("click", showMessage);
