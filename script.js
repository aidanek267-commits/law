
const questions = [
    {
        q: "1. What is a solicitor?",
        options: ["A legal adviser", "A police officer", "A judge", "A juror"],
        answer: 0
    },
    {
        q: "2. What is the main role of a barrister?",
        options: ["To investigate crimes", "To represent clients in court", "To register births", "To manage prisons"],
        answer: 1
    },
    {
        q: "3. Who makes decisions in court?",
        options: ["Solicitors", "Coroners", "Judges", "Clerks"],
        answer: 2
    },
    {
        q: "4. What do coroners investigate?",
        options: ["Property disputes", "Causes of death", "Business contracts", "Traffic rules"],
        answer: 1
    },
    {
        q: "5. Who helps with the administration of a court?",
        options: ["Clerks of the Court", "Barristers", "Jurors", "Police officers"],
        answer: 0
    },
    {
        q: "6. What is a jury?",
        options: ["A group of judges", "A group of ordinary people who decide facts in a trial", "A group of solicitors", "A group of police officers"],
        answer: 1
    },
    {
        q: "7. Which legal professional gives legal advice to clients?",
        options: ["Coroner", "Judge", "Solicitor", "Juror"],
        answer: 2
    },
    {
        q: "8. Which legal professional mainly represents clients in higher courts?",
        options: ["Barrister", "Clerk", "Coroner", "Juror"],
        answer: 0
    },
    {
        q: "9. What is the main responsibility of a judge?",
        options: ["To write laws", "To decide cases and apply the law", "To investigate every death", "To elect Members of Parliament"],
        answer: 1
    },
    {
        q: "10. Is a jury a legal profession?",
        options: ["Yes, always", "No, it is a civic duty", "Yes, it is a type of judge", "No, it is a police department"],
        answer: 1
    },
    {
        q: "11. What is the difference between solicitors and barristers?",
        options: ["They have exactly the same duties", "Solicitors advise clients, while barristers mainly represent them in court", "Barristers investigate deaths", "Solicitors work only as judges"],
        answer: 1
    },
    {
        q: "12. Who investigates the circumstances of an unexplained death?",
        options: ["A solicitor", "A juror", "A coroner", "A clerk"],
        answer: 2
    },
    {
        q: "13. Which profession is responsible for court administration?",
        options: ["Clerk of the Court", "Barrister", "Coroner", "Jury"],
        answer: 0
    },
    {
        q: "14. Where do barristers mainly represent their clients?",
        options: ["In hospitals", "In courts", "In schools", "In banks"],
        answer: 1
    },
    {
        q: "15. What is the legal profession concerned with?",
        options: ["Cooking and business", "Medicine and science", "Law, justice and legal services", "Sports and entertainment"],
        answer: 2
    }
    ];
    
    let currentQuestion = 0;
    let score = 0;
    let player = "";
    let answered = false;
    let results = [];
    
    function showLeaderboard(elementId) {
        const element = document.getElementById(elementId);
    
        if (results.length === 0) {
            element.innerHTML =
                "<p class='notice'>No results yet. Be the first participant!</p>";
            return;
        }
    
        let sorted = [...results].sort((a, b) => b.score - a.score);
    
        let html = `
            <table>
                <tr>
                    <th>№</th>
                    <th>Name</th>
                    <th>Correct answers</th>
                    <th>Points</th>
                </tr>
        `;
    
        sorted.forEach((item, index) => {
            html += `
                <tr>
                    <td>${index + 1}</td>
                    <td>${escapeHTML(item.name)}</td>
                    <td>${item.score}/15</td>
                    <td>${item.score}</td>
                </tr>
            `;
        });
    
        html += "</table>";
        element.innerHTML = html;
    }
    
    function escapeHTML(value) {
        return String(value).replace(/[&<>"']/g, function(char) {
            return {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            }[char];
        });
    }
    
    function startQuiz() {
        const nameInput = document.getElementById("playerName");
        player = nameInput.value.trim();
    
        if (player === "") {
            alert("Please enter your name!");
            nameInput.focus();
            return;
        }
    
        currentQuestion = 0;
        score = 0;
    
        document.getElementById("startScreen").classList.add("hidden");
        document.getElementById("resultScreen").classList.add("hidden");
        document.getElementById("quizScreen").classList.remove("hidden");
    
        document.getElementById("currentPlayer").innerHTML =
            "Participant: <b>" + escapeHTML(player) + "</b>";
    
        showQuestion();
    }
    
    function showQuestion() {
        answered = false;
    
        const q = questions[currentQuestion];
    
        document.getElementById("questionNumber").innerText =
            "Question " + (currentQuestion + 1) + " / " + questions.length;
    
        document.getElementById("question").innerText = q.q;
    
        document.getElementById("progressBar").style.width =
            ((currentQuestion / questions.length) * 100) + "%";
    
        document.getElementById("feedback").innerText = "";
        document.getElementById("nextButton").disabled = true;
    
        const optionsDiv = document.getElementById("options");
        optionsDiv.innerHTML = "";
    
        q.options.forEach((option, index) => {
            const button = document.createElement("button");
    
            button.className = "option";
            button.innerText = option;
    
            button.onclick = function() {
                checkAnswer(index, button);
            };
    
            optionsDiv.appendChild(button);
        });
    }
    
    function checkAnswer(selected, selectedButton) {
        if (answered) return;
    
        answered = true;
    
        const q = questions[currentQuestion];
        const allOptions = document.querySelectorAll(".option");
    
        allOptions.forEach(button => button.disabled = true);
    
        if (selected === q.answer) {
            score++;
            selectedButton.classList.add("correct");
    
            document.getElementById("feedback").innerText =
                "✓ Correct answer!";
    
            document.getElementById("feedback").style.color = "#55e59a";
        } else {
            selectedButton.classList.add("wrong");
            allOptions[q.answer].classList.add("correct");
    
            document.getElementById("feedback").innerText =
                "✗ Incorrect! The correct answer is: " + q.options[q.answer];
    
            document.getElementById("feedback").style.color = "#ff7777";
        }
    
        document.getElementById("nextButton").disabled = false;
    
        if (currentQuestion === questions.length - 1) {
            document.getElementById("nextButton").innerText = "SEE RESULTS";
        }
    }
    
    function nextQuestion() {
        if (!answered) return;
    
        currentQuestion++;
    
        if (currentQuestion < questions.length) {
            document.getElementById("nextButton").innerText = "NEXT QUESTION";
            showQuestion();
        } else {
            finishQuiz();
        }
    }
    
    function finishQuiz() {
        document.getElementById("quizScreen").classList.add("hidden");
        document.getElementById("resultScreen").classList.remove("hidden");
    
        results.push({
            name: player,
            score: score
        });
    
        document.getElementById("finalScore").innerText =
            player + " — " + score + " / 15 points";
    
        let message = "";
    
        if (score >= 13) {
            message = "Excellent! You have excellent knowledge!";
        } else if (score >= 10) {
            message = "Very good! Keep it up!";
        } else if (score >= 7) {
            message = "Good! You can improve your knowledge!";
        } else {
            message = "Keep learning and try your best!";
        }
    
        document.getElementById("resultMessage").innerText = message;
    
        showLeaderboard("resultLeaderboard");
    }
    
    function nextPlayer() {
        document.getElementById("resultScreen").classList.add("hidden");
        document.getElementById("startScreen").classList.remove("hidden");
    
        document.getElementById("playerName").value = "";
        document.getElementById("playerName").focus();
    
        showLeaderboard("startLeaderboard");
    }
    
    showLeaderboard("startLeaderboard");
    