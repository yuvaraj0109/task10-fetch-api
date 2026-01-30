const quoteEl = document.getElementById("quote");
const authorEl = document.getElementById("author");
const button = document.getElementById("loadBtn");
const loading = document.getElementById("loading");

// Fetch quote from public API
async function fetchQuote() {
    loading.textContent = "Loading...";
    quoteEl.textContent = "";
    authorEl.textContent = "";

    try {
        const response = await fetch("https://dummyjson.com/quotes/random");

        if (!response.ok) {
            throw new Error("Failed to fetch quote");
        }

        const data = await response.json();

        quoteEl.textContent = `"${data.quote}"`;
        authorEl.textContent = `— ${data.author}`;

    } catch (error) {
        quoteEl.textContent = "Something went wrong. Please try again.";
        console.error(error);
    } finally {
        loading.textContent = "";
    }
}

button.addEventListener("click", fetchQuote);
