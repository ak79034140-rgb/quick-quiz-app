//1.questions ka data array (list of cards)
const quizData = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Tech Modern Language",
            "Hyperlink Text Management List",
            "Home Tool Markup Language"
        ],
        correctAnswer: "Hyper Text Markup Language"
    },
    {
        question: "Which language is primarly used for styling web pages?",
        options: ["Python", "Jquery","CSS","C++"],
        correctAnswer: "CSS"
    },
    {
        question: "Which of the following is not a primitive data type in C?",
        options: ["int","float","string","char"],
        correctAnswer: "string"
    },
    {
        question: "What does iostream header file in C++ stands for?",
        options:[
            "input output stream",
            "in out stream",
            "Invalid output stream",
            "None"
        ],
        correctAnswer: "input output stream"
    },
];

//2. html elements grab karna 
const questionElement = document.getElementById("question");
const optionsContainer = document.querySelector(".options-container");
const nextBtn = document.getElementById("next-btn");
const scoreDisplay = document.getElementById("score");

let currentQuestionIndex = 0;
let score = 0;

//3. Question Screen par Dikhane ka function 
function loadQuestion() {
    //purane buttons screen se saaf karo 
    optionsContainer.innerHTML="";

    const currentQuiz = quizData[currentQuestionIndex];
    questionElement.innerText = currentQuiz.question;

    //Har option ke liye dynamically button create karo
    currentQuiz.options.forEach((optionText) => {
        const button = document.createElement("button");
        button.innerText = optionText;
        button.className ="btn";
        
        //button click hone par answer check karo 
        button.onclick = function() {
            console.log("User clicked : ", optionText);
           // console.log("correct was :", currentQuiz.correctAnswer);

            if( optionText === currentQuiz.correctAnswer) {
                button.classList.add("correct");
                score++;
                scoreDisplay.innerText = `Score: ${score}`;
            } else {
                button.classList.add("wrong");
            }

            //ek baat choose karne par sarre buttons lock kardo 
            const allButtons = document.querySelectorAll(".btn");
            allButtons.forEach((btn) => {
                btn.disabled = true;
                btn.style.cursor = "not-allowed";
            });
        };
        //Button ko screen par card ke andar add karo 
        optionsContainer.appendChild(button);
    });
}

    //4.Next button ka logic 
    nextBtn.onclick = function() {
        currentQuestionIndex++;

        //check karo: kya aur questions bache hain?
        if(currentQuestionIndex < quizData.length) {
            loadQuestion();
        } else {
            //Quiz khatam 
            questionElement.innerText = "Quiz completed!🎉🎉";
            optionsContainer.innerHTML = `<p style= "font-size: 1.1rem;color : #94a3b8;" > Your Final Score: <strong>${score} / ${quizData.length} </strong></p>`;
            nextBtn.style.display = "none";
        }
    };

    //App start 
    loadQuestion();
