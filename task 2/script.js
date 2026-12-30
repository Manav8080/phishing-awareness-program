const questions = [
    {
        question: "What is Phishing?",
        options: [
            "A type of cyber attack",
            "A computer game",
            "A programming language"
        ],
        answer: 0
    },
    {
        question: "What should you do with unknown links?",
        options: [
            "Click immediately",
            "Share with friends",
            "Avoid clicking"
        ],
        answer: 2
    },
    {
        question: "Should you share your OTP?",
        options: [
            "Yes",
            "No",
            "Sometimes"
        ],
        answer: 1
    }
];

let currentQuestion = 0;
let score = 0;

function startQuiz() {
    currentQuestion = 0;
    score = 0;
    showQuestion();
}

function showQuestion() {
    if (currentQuestion >= questions.length) {
        document.getElementById("question").innerText =
            "Quiz Completed!";

        document.getElementById("options").innerHTML = "";

        document.getElementById("result").innerText =
            "Your Score: " + score + "/" + questions.length;

        return;
    }

    let q = questions[currentQuestion];

    document.getElementById("question").innerText =
        q.question;

    let html = "";

    q.options.forEach((option, index) => {
        html += `<button onclick="checkAnswer(${index})">${option}</button>`;
    });

    document.getElementById("options").innerHTML = html;
    document.getElementById("result").innerText = "";
}

function checkAnswer(selected) {
    if (selected === questions[currentQuestion].answer) {
        score++;
        alert("Correct Answer!");
    } else {
        alert("Wrong Answer!");
    }

    currentQuestion++;
    showQuestion();
}