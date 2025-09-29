const words = ["example", "java", "coding", "script", "flower", "mobile", "web", "design", "function"];
const maxTry = 5; 

let currentWord = "";
let currentTries = 0;
let mistake = "";
let correctGuesses = 0;

//ALL ELEMENTS
const tryAmount = document.querySelector(".try-amount");
const mistakeAnswer = document.querySelector(".mistake-answer");
const answerContainer = document.getElementById("answer-container");
const tryCircles = document.querySelectorAll(".try-circle");


//FUNCTIONS
function generateRandomWord(){
    let randomIndex = Math.floor(Math.random() * words.length);
    console.log(words[randomIndex]);

    currentWord = words[randomIndex];
    const scrambledWord = scrambleWord(words[randomIndex]);
    const wordContainer = document.getElementById("word-container");
    wordContainer.textContent = scrambledWord;

    createInputFields();
}

function scrambleWord(word){
    const characters = word.split('');
    characters.sort(() => Math.random() - 0.5);

    return characters.join('');
}

function createInputFields(){
    answerContainer.innerHTML = "";

    for (let i = 0; i < currentWord.length; i++){
        const newInput = document.createElement("input");
        newInput.setAttribute("type", "text");
        newInput.setAttribute("maxlength", "1");
        newInput.classList.add("box");
        newInput.dataset.index = i;    

        //Handle character input
        newInput.addEventListener("input", handleInput);
        //Handle navigation
        newInput.addEventListener("keydown", handleNavigation);    

        answerContainer.appendChild(newInput);
    }
}


function handleNavigation(event){
    const currentIndex = parseInt(event.target.dataset.index, 10);

    //Moving to the next input box
    if (event.key=="Enter"){
        event.preventDefault();
        const nextIndex = currentIndex + 1;
        const nextInput = document.querySelector(`.box[data-index='${nextIndex}']`);

        if (nextInput) nextInput.focus();
        if (currentIndex === currentWord.length - 1){
            alert("🎉Congratulations! You guessed the word correctly!🎉");
            resetGame();
        }

    }
}

function handleInput(event){
    const inputChar = event.target.value;

    if (!/^[a-zA-Z]$/.test(inputChar) && inputChar !== "Backspace"){
        event.preventDefault();
        return;
    }
    else{
        console.log(currentWord[event.target.dataset.index])
        console.log(event.target.dataset.index)
        if (inputChar != currentWord[event.target.dataset.index]){

            //Add mistake and prevent the alphabet input
            mistake += inputChar + ", ";
            mistakeAnswer.textContent = mistake;
            currentTries++;
            tryAmount.textContent = currentTries;

            event.preventDefault();
            event.target.value = "";

            //Activate the try circle
            tryCircles[currentTries - 1].classList.add("active");
    
            if (currentTries >= maxTry){
                alert("Game Over! The correct word is: " + currentWord);
                resetGame();
        }
        else{
            if (inputChar === "Enter"){
                // event.preventDefault();
                correctGuesses++;
                console.log(correctGuesses)
                const currentIndex = parseInt(event.target.dataset.index, 10);
                const nextIndex = currentIndex + 1;
                const nextInput = document.querySelector(`input[data-index='${nextIndex}']`);
                
                if(nextInput){
                    nextInput.focus();
                }
            }
        }
    }

        document.querySelector(".mistake-answer").textContent = mistake;
    }
}


function resetGame(){
    currentTries = 0;
    mistake = "";
    currentWord = "";
    generateRandomWord();
    
    tryCircles.forEach(circle => {
        circle.classList.remove("active");
    });
    tryAmount.textContent = currentTries;
    mistakeAnswer.textContent = "";
}

document
    .getElementById("randomButton")
    .addEventListener("click", generateRandomWord);
document.getElementById("resetButton").addEventListener("click", resetGame);


generateRandomWord();