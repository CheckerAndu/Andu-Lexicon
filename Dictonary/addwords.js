const form = document.getElementById("Wörterbuch")
const API_URL = "https://andu-lexicon-api.andrei-penisoara.workers.dev/words"; // connect API Worker

async function loadWords() {
    const response = await fetch(API_URL);

    const words = await response.json();

    console.log(words);
}

loadWords();

async function loadDictionary() { // async let's await be used in function | "await" --> wait for an operation to finish before continuing 
    const response = await fetch("./words.json"); // "./ --> in the same folder" | "fetch" reads json file
    const dictionary = await response.json(); // response.json() converts the JSON into a JavaScript array.
                                                
    console.log(dictionary)
    return dictionary;
}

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

        const saved = localStorage.getItem("dictionary");

        const exists = dictionary.some(word => word.word.toLowerCase().trim() === entry.word.toLowerCase().trim()); //bolean to check if words are duplicate |"toLowerCase" --> sets word to lower case | "trim" --> clears spaces

        if (exists === true) {                                             // cancel procedure if exsits is true
            console.log("This word already exists, cancelling the input")
            return;
        }

        const dictionary = saved // check if dictionary already opened from localstorage to not overwrite words
            ? JSON.parse(saved)
            : await loadDictionary();
            
        dictionary.push(entry);

        localStorage.setItem("dictionary", JSON.stringify(dictionary));
    });

