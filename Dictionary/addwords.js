const form = document.getElementById("Wörterbuch")
const message = document.getElementById("message")
const API_URL = "https://andu-lexicon-api.andrei-penisoara.workers.dev/words"; // connect API Worker

async function loadWords() {
    const response = await fetch(API_URL);

    const words = await response.json();

    console.log(words);
}

loadWords();


form.addEventListener("submit", async function(event) { // create a functon on event
    event.preventDefault(); // stop the browser from reloading so js can perform its function

    console.log("Form submitted!");

        const word = document.getElementById("word").value;
        console.log(word)
        const meaning = document.getElementById("meaning").value;
        console.log(meaning)
        const example = document.getElementById("example").value;
        console.log(example)

        const entry = {   //create an object
            word: word,
            meaning: meaning,
            example: example,
        };

        console.log(entry)
        
        try {
            const response = await fetch(API_URL, {
                 method: "POST",                    // use post method
                 headers: {                         // tell worker json is being sent
                    "Content-Type": "application/json"      
                },
                body: JSON.stringify(entry)         // body --> data being sent | stringify --> convert data in json
            });

            if (!response.ok) {
                console.log("Error:", response.status);
                message.textContent = "Der Worker hat leider ein Error: " + response.status 
                return;
            }

                console.log("Wort gespeichert!");
                message.textContent = "Das Wort wurde erfolgreich im Database gespeichert!"
                form.reset(); //reset input at form
        }   catch (error) {
                console.error("Could not connect to the Worker:", error);
                message.textContent = "Verbindung zum Worker war leider erfolglos..."
            }
});

