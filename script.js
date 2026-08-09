/* ============================= */
/* BIRTHDAY WEBSITE SCRIPT */
/* ============================= */


/* ============================= */
/* BASIC ELEMENTS */
/* ============================= */

const music =
    document.getElementById("bgMusic");

const welcomeScreen =
    document.querySelector(".welcome-screen");

const quizScreen =
    document.querySelector(".quiz-screen");

const mysteryScreen =
    document.querySelector(".mystery-screen");

const surpriseScreen =
    document.querySelector(".surprise-screen");

const houseGame =
    document.getElementById("houseGame");

const startBtn =
    document.getElementById("startBtn");

const questionText =
    document.getElementById("questionText");

const questionCount =
    document.getElementById("questionCount");

const progressBar =
    document.querySelector(".progress-bar");

const answerButtons =
    document.querySelectorAll(".answer-btn");


/* ============================= */
/* QUESTIONS */
/* ============================= */

const questions = [

    {
        question:"Misty ka Favoirite Kaam? 🍕",
        answers:["Bts dekhna","Nachna","Khana","LAdna"]
    },

    {
        question:"Kon Sabse Zyada Ladta Hai? 🎮",
        answers:["Mummy","Papa","Ajay","Sam Bhai"]
    },

    {
        question:"Ghar me sabse Zyada Busy Kon Rehta Hai? 🎨",
        answers:["Mummy","Papa","Sam Bhai","Ajay"]
    },

    {
        question:"Ghar me sabko sabse zyada Kya krena pasand hai? 😄",
        answers:[
            "Gaming",
            "Sleeping",
            "Studying",
            "Ghar Ganda Karte Hue Ladna"
        ]
    },

    {
        question:"Ghar me sabse bade sapne kon dekhta hai? 🚀",
        answers:["Ajay","Sam Bhai","Misty","Bugga"]
    },

    {
        question:"Papa ko Sabse Zyada kya pasand hai? ❤️",
        answers:["Family Time","Gaming","Travel","Sleeping"]
    },

    {
        question:"Sabse Samajhdaar kon hai? 📚",
        answers:["Misty","Sam Bhai","Ajay","Bugga"]
    },

    {
        question:"Agar Pure parivaar ko kahi ghumne ka mauka mile to kaha jayenge? ✈️",
        answers:["Japan","USA","Dubai","India"]
    },

    {
        question:"Sabse chant kon hai gharme? 🦸",
        answers:["Misty","Bugga","Neelakshi","Shrishti"]
    },

    {
        question:"Ghar me kiski chalti h? 👑",
        answers:["Papa","Mummy","Dono ki","Papa ki hi"]
    },

    {
        question:"Ghar me sabse zyada kiski daant padti hai? 😂",
        answers:["Sam Bhai","Ajay","Misty","Sabki"]
    },

    {
        question:"Ghar me sabse zyada kiski awaaz sunai deti hai? 🔊",
        answers:["Papa","Mummy","Sam Bhai","Ajay"]
    },

    {
        question:"Ghar me sabse zyada phone kaun chalata hai? 📱",
        answers:["Misty","Sam Bhai","Ajay","Mummy"]
    },

    {
        question:"Ghar me sabse zyada der tak kaun sota hai? 😴",
        answers:["Papa","Mummy","Sam Bhai","Misty"]
    },

    {
        question:"Ghar me sabse pehle khana khane kaun baithta hai? 🍽️",
        answers:["Papa","Mummy","Sam Bhai","Ajay"]
    },

    {
        question:"Ghar me sabse zyada shopping kiski hoti hai? 🛍️",
        answers:["Mummy","Papa","Misty","Sam Bhai"]
    },

    {
        question:"Ghar me sabse zyada TV kiski wajah se chalta hai? 📺",
        answers:["Papa","Mummy","Ajay","Misty"]
    },

    {
        question:"Ghar me sabse zyada kisko chidhaya jata hai? 😂",
        answers:["Misty","Ajay","Sam Bhai","Papa"]
    },

    {
        question:"Ghar me sabse zyada khana kiski taraf se banta hai? 👩‍🍳",
        answers:["Mummy","Papa","Misty","Sab milke"]
    },

    {
        question:"Ghar me koi problem ho to sabse pehle kiski yaad aati hai? ❤️",
        answers:["Papa","Mummy","Sam Bhai","Sabki"]
    }

];


/* ============================= */
/* FIRST MYSTERY GAME */
/* ============================= */

const clueButtons =
    document.querySelectorAll(".clue");

const clueCounter =
    document.getElementById("clueCounter");

const clueMessage =
    document.getElementById("clueMessage");

const mysteryFinish =
    document.getElementById("mysteryFinish");

const mysteryText =
    document.getElementById("mysteryText");

let foundClues = 0;


const clueMessages = {

    1:
    "🛋️ Sofa ke paas ek note mila... Papa ke bina ghar ki masti incomplete hai! ❤️",

    2:
    "📺 TV ke paas ek clue mila... Family ke saath time bitana bahut pasand hai! 😄",

    3:
    "🍽️ Kitchen mein clue mila... Family ke saath khana = best memories! ❤️",

    4:
    "🎁 FINAL CLUE! Gift box mil gaya... Saare clues yaad rakhna! 🎉"

};


/* CLUE BUTTONS */

clueButtons.forEach(button => {

    button.addEventListener("click", () => {

        const clueNumber =
            button.dataset.clue;

        if (button.classList.contains("found")) {
            return;
        }

        button.classList.add("found");

        button.style.opacity = "0.4";

        button.style.pointerEvents = "none";

        foundClues++;

        if (clueCounter) {

            clueCounter.textContent =
                `Clues: ${foundClues}/4`;

        }

        if (clueMessage) {

            clueMessage.textContent =
                clueMessages[clueNumber];

        }

        if (foundClues === 4) {

            if (mysteryText) {

                mysteryText.textContent =
                    "🎉 Saare clues mil gaye! Ab Q11 se pehle next challenge unlock ho gaya!";

            }

            if (mysteryFinish) {

                mysteryFinish.classList.remove("hidden");

            }

        }

    });

});


/* ============================= */
/* QUIZ */
/* ============================= */

let currentQuestion = 0;


/* ============================= */
/* START BUTTON */
/* ============================= */

if (startBtn) {

    startBtn.addEventListener("click", () => {

        if (music) {

            music.play().catch(() => {});

        }

        if (welcomeScreen) {

            welcomeScreen.classList.add("hidden");

        }

        if (quizScreen) {

            quizScreen.classList.remove("hidden");

        }

        currentQuestion = 0;

        loadQuestion();

    });

}


/* ============================= */
/* LOAD QUESTION */
/* ============================= */

function loadQuestion() {

    const q =
        questions[currentQuestion];

    if (!q) {
        return;
    }


    if (questionText) {

        questionText.textContent =
            q.question;

    }


    if (questionCount) {

        questionCount.textContent =
            `Question ${currentQuestion + 1} of ${questions.length}`;

    }


    if (progressBar) {

        progressBar.style.width =
            ((currentQuestion + 1) /
            questions.length * 100) + "%";

    }


    answerButtons.forEach((btn, index) => {

        const answer =
            q.answers[index];

        btn.textContent =
            answer || "";

        btn.style.display =
            answer ? "block" : "none";


        btn.onclick = () => {

            currentQuestion++;


            /* ============================= */
            /* Q10 COMPLETE */
            /* ============================= */

            if (currentQuestion === 10) {

                if (quizScreen) {

                    quizScreen.classList.add("hidden");

                }

                if (mysteryScreen) {

                    mysteryScreen.classList.remove("hidden");

                }

                return;

            }


            /* ============================= */
            /* Q11 - Q20 */
            /* ============================= */

            if (currentQuestion < questions.length) {

                loadQuestion();

                return;

            }


            /* ============================= */
            /* Q20 COMPLETE */
            /* FINAL GAME */
            /* ============================= */

            if (quizScreen) {

                quizScreen.classList.add("hidden");

            }

            startMemoryHeist();

        };

    });

}


/* ============================= */
/* FIRST MYSTERY → Q11 */
/* ============================= */

if (mysteryFinish) {

    mysteryFinish.addEventListener("click", () => {

        if (mysteryScreen) {

            mysteryScreen.classList.add("hidden");

        }

        if (quizScreen) {

            quizScreen.classList.remove("hidden");

        }

        currentQuestion = 10;

        loadQuestion();

    });

}


/* ================================================= */
/* FINAL MEMORY HEIST */
/* ================================================= */


/* ============================= */
/* ELEMENTS */
/* ============================= */

const heistProgress =
    document.getElementById("heistProgress");

const gameMessage =
    document.getElementById("gameMessage");

const player =
    document.getElementById("player");

const searchSpots =
    document.querySelectorAll(".search-spot");

const heistPuzzle =
    document.getElementById("heistPuzzle");

const puzzleQuestion =
    document.getElementById("puzzleQuestion");

const codeDisplay =
    document.getElementById("codeDisplay");

const codeLock =
    document.getElementById("codeLock");

const enteredCode =
    document.getElementById("enteredCode");

const unlockVault =
    document.getElementById("unlockVault");

const finalDoor =
    document.getElementById("finalDoor");

const enterSecretRoom =
    document.getElementById("enterSecretRoom");

const exitDoor =
    document.getElementById("exitDoor");

const moveButtons =
    document.querySelectorAll(".move-btn");

const puzzleButtons =
    document.querySelectorAll(".puzzle-options button");

const numberButtons =
    document.querySelectorAll(".number-pad button");


/* ============================= */
/* VARIABLES */
/* ============================= */

let heistStarted = false;

let collectedClues = [];

let secretCode = [];

let enteredNumbers = "";

let playerX = 50;

let playerY = 50;

let currentLocation = null;


/* ============================= */
/* MEMORY CLUES */
/* ============================= */

const memoryClues = {

    sofa: {

        digit: "7",

        text:
        "🛋️ Sofa ka clue yaad aa gaya! Tumhe ek secret digit mila: 7"

    },

    tv: {

        digit: "3",

        text:
        "📺 TV ka clue yaad aa gaya! Tumhe ek secret digit mila: 3"

    },

    table: {

        digit: "5",

        text:
        "🍽️ Dining table ka clue yaad aa gaya! Tumhe ek secret digit mila: 5"

    },

    gift: {

        digit: "9",

        text:
        "🎁 Gift ka clue yaad aa gaya! Tumhe ek secret digit mila: 9"

    }

};


/* ============================= */
/* START MEMORY HEIST */
/* ============================= */
function startMemoryHeist() {

    console.log("MEMORY HEIST STARTED");

    if (!houseGame) {
        console.error("houseGame element nahi mila!");
        return;
    }

    quizScreen.classList.add("hidden");

    houseGame.classList.remove("hidden");

    heistStarted = true;

    collectedClues = [];
    secretCode = [];
    enteredNumbers = "";

    playerX = 50;
    playerY = 50;

    updatePlayer();
    updateHeistUI();

    gameMessage.textContent =
        "🏠 Final Challenge! Ghar explore karo aur pehle game ke 4 clues yaad karo.";


}


/* ============================= */
/* PLAYER */
/* ============================= */

function updatePlayer() {

    if (!player) {
        return;
    }

    player.style.left =
        playerX + "%";

    player.style.top =
        playerY + "%";

}


function movePlayer(direction) {

    if (!heistStarted) {
        return;
    }

    const speed = 4;


    if (direction === "up") {

        playerY -= speed;

    }

    if (direction === "down") {

        playerY += speed;

    }

    if (direction === "left") {

        playerX -= speed;

    }

    if (direction === "right") {

        playerX += speed;

    }


    playerX =
        Math.max(
            5,
            Math.min(95, playerX)
        );


    playerY =
        Math.max(
            8,
            Math.min(92, playerY)
        );


    updatePlayer();

}


/* ============================= */
/* KEYBOARD MOVEMENT */
/* ============================= */

document.addEventListener("keydown", event => {

    if (!heistStarted) {
        return;
    }


    const key =
        event.key.toLowerCase();


    if (
        event.key === "ArrowUp" ||
        key === "w"
    ) {

        movePlayer("up");

    }


    if (
        event.key === "ArrowDown" ||
        key === "s"
    ) {

        movePlayer("down");

    }


    if (
        event.key === "ArrowLeft" ||
        key === "a"
    ) {

        movePlayer("left");

    }


    if (
        event.key === "ArrowRight" ||
        key === "d"
    ) {

        movePlayer("right");

    }

});


/* ============================= */
/* MOBILE MOVEMENT */
/* ============================= */

moveButtons.forEach(button => {

    button.addEventListener("click", () => {

        movePlayer(
            button.dataset.move
        );

    });

});


/* ============================= */
/* SEARCH SPOTS */
/* ============================= */

searchSpots.forEach(spot => {

    spot.addEventListener("click", () => {

        if (!heistStarted) {
            return;
        }


        const location =
            spot.dataset.location;


        investigateLocation(location);

    });

});


/* ============================= */
/* INVESTIGATE */
/* ============================= */

function investigateLocation(location) {

    if (!memoryClues[location]) {

        return;

    }


    if (collectedClues.includes(location)) {

        if (gameMessage) {

            gameMessage.textContent =
                "🔎 Ye clue tum already collect kar chuke ho.";

        }

        return;

    }


    currentLocation =
        location;


    if (puzzleQuestion) {

        puzzleQuestion.textContent =
            `🧠 Yaad hai? Pehle game mein clue ${location} ke paas mila tha? Sahi location choose karo.`;

    }


    if (heistPuzzle) {

        heistPuzzle.classList.remove("hidden");

    }

}


/* ============================= */
/* MEMORY ANSWERS */
/* ============================= */

puzzleButtons.forEach(button => {

    button.addEventListener("click", () => {

        if (!currentLocation) {
            return;
        }


        const answer =
            button.dataset.answer;


        /* ============================= */
        /* CORRECT */
/* ============================= */

        if (answer === currentLocation) {

            const clue =
                memoryClues[currentLocation];


            collectedClues.push(
                currentLocation
            );


            secretCode.push(
                clue.digit
            );


            if (heistPuzzle) {

                heistPuzzle.classList.add("hidden");

            }


            if (gameMessage) {

                gameMessage.textContent =
                    clue.text;

            }


            currentLocation = null;


            updateHeistUI();


            /* ============================= */
            /* ALL 4 CLUES */
/* ============================= */

            if (collectedClues.length === 4) {

                setTimeout(() => {

                    if (gameMessage) {

                        gameMessage.textContent =
                            "🎉 Saare clues mil gaye! Ab 4-digit secret code se vault unlock karo!";

                    }


                    if (codeLock) {

                        codeLock.classList.remove("hidden");

                    }

                }, 700);

            }

        }


        /* ============================= */
        /* WRONG */
/* ============================= */

        else {

            if (gameMessage) {

                gameMessage.textContent =
                    "❌ Galat memory! Pehle game ko yaad karo aur dobara try karo.";

            }

        }

    });

});


/* ============================= */
/* UPDATE HEIST UI */
/* ============================= */

function updateHeistUI() {

    if (heistProgress) {

        heistProgress.textContent =
            `🔑 ${collectedClues.length}/4`;

    }


    if (!codeDisplay) {
        return;
    }


    if (secretCode.length === 0) {

        codeDisplay.textContent =
            "_ _ _ _";

        return;

    }


    codeDisplay.textContent =
    secretCode.join(" ");

}


/* ============================= */
/* NUMBER PAD */
/* ============================= */

numberButtons.forEach(button => {

    button.addEventListener("click", () => {

        if (!heistStarted) {
            return;
        }


        if (enteredNumbers.length >= 4) {
            return;
        }


        const number =
            button.dataset.number;


        if (
            number === undefined ||
            number === ""
        ) {

            return;

        }


        enteredNumbers +=
            number;


        updateEnteredCode();

    });

});


/* ============================= */
/* DISPLAY ENTERED CODE */
/* ============================= */

function updateEnteredCode() {

    if (!enteredCode) {
        return;
    }


    let display = "";


    for (let i = 0; i < 4; i++) {

        if (enteredNumbers[i]) {

            display +=
                enteredNumbers[i] + " ";

        } else {

            display +=
                "_ ";

        }

    }


    enteredCode.textContent =
        display.trim();

}


/* ============================= */
/* UNLOCK VAULT */
/* ============================= */

if (unlockVault) {

    unlockVault.addEventListener("click", () => {

        const correctCode =
            secretCode.join("");


        if (
            enteredNumbers.length === 4 &&
            enteredNumbers === correctCode
        ) {

            if (codeLock) {

                codeLock.classList.add("hidden");

            }


            if (finalDoor) {

                finalDoor.classList.remove("hidden");

            }


            if (gameMessage) {

                gameMessage.textContent =
                    "🔓 Correct! Secret Vault unlocked!";

            }


            heistStarted = false;

        }


        else {

            enteredNumbers = "";

            updateEnteredCode();


            if (gameMessage) {

                gameMessage.textContent =
                    "❌ Wrong code! Clues ko dobara yaad karo.";

            }

        }

    });

}


/* ============================= */
/* EXIT DOOR */
/* ============================= */

if (exitDoor) {

    exitDoor.addEventListener("click", () => {

        if (collectedClues.length < 4) {

            if (gameMessage) {

                gameMessage.textContent =
                    "🔒 Door locked! Pehle 4 memory clues collect karo.";

            }

            return;

        }


        if (codeLock) {

            codeLock.classList.remove("hidden");

        }

    });

}


/* ============================= */
/* FINAL SURPRISE */
/* ============================= */

if (enterSecretRoom) {

    enterSecretRoom.addEventListener("click", () => {

        if (finalDoor) {

            finalDoor.classList.add("hidden");

        }


        if (houseGame) {

            houseGame.classList.add("hidden");

        }


        if (surpriseScreen) {

            surpriseScreen.classList.remove("hidden");

        }

    });

}


/* ============================= */
/* DEBUG MESSAGE */
/* ============================= */

console.log(
    "🎂 Birthday website JS loaded successfully!"
);